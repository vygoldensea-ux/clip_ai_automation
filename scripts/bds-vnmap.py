#!/usr/bin/env python3
"""
bds-vnmap.py — dựng dữ liệu BẢN ĐỒ VECTOR Việt Nam cho mở đầu zoom (hookMap) → src/bds/maps/vn-map.ts
Vector nên zoom sâu tới cấp phường vẫn sắc nét (không vỡ hạt như ảnh bản đồ).

  python3 scripts/bds-vnmap.py                       # vùng chi tiết mặc định: TP.HCM mới + Vũng Tàu + lân cận
  python3 scripts/bds-vnmap.py --detail "Đà Nẵng,Quảng Nam"   # thêm tỉnh cần zoom sâu (tên như geoBoundaries ADM1)

Nguồn dữ liệu (tự tải về ~/.cache/bds-geo):
  - geoBoundaries VNM ADM1 (63 tỉnh cũ, CÓ quần đảo Hoàng Sa · Trường Sa) — Public Domain
  - geoBoundaries VNM ADM2 (quận/huyện, đường bờ biển chi tiết) — OCHA ROAP, Government of Viet Nam, CC BY 3.0 IGO
  - Natural Earth 10m admin-0 (nước láng giềng) — Public Domain
Toạ độ: Web Mercator, đơn vị ~km (x = R·lon, y = −R·ln tan(π/4 + lat/2), R = 6371).
"""
import argparse
import json
import math
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = Path.home() / '.cache' / 'bds-geo'
GB = 'https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/main/releaseData/gbOpen/VNM'
SRC = {
    'adm1': f'{GB}/ADM1/geoBoundaries-VNM-ADM1.geojson',
    'adm0': f'{GB}/ADM0/geoBoundaries-VNM-ADM0.geojson',
    'adm2': f'{GB}/ADM2/geoBoundaries-VNM-ADM2.geojson',
    'ne10': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson',
}
R = 6371.0
# TP.HCM sau sáp nhập 07/2025 = TP.HCM + Bình Dương + Bà Rịa – Vũng Tàu (gồm Côn Đảo)
HCMC_NEW = ['Ho Chi Minh', 'Bình Dương', 'Bà Rịa–Vũng Tàu', 'Côn Đảo']
DETAIL_DEFAULT = HCMC_NEW + ['Đồng Nai', 'Long An', 'Tiền Giang', 'Bến Tre']
NEIGHBORS = {'Laos': 'LÀO', 'Cambodia': 'CAMPUCHIA', 'Thailand': 'THÁI LAN', 'China': 'TRUNG QUỐC', 'Myanmar': 'MYANMAR',
             'Malaysia': 'MALAYSIA', 'Philippines': 'PHILIPPINES', 'Indonesia': 'INDONESIA', 'Brunei': 'BRUNEI', 'Taiwan': ''}


def fetch(key: str) -> dict:
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / Path(SRC[key]).name
    if not f.exists():
        print(f'Tải {SRC[key]} …')
        urllib.request.urlretrieve(SRC[key], f)
    return json.loads(f.read_text())


def proj(lon: float, lat: float) -> tuple[float, float]:
    return R * math.radians(lon), -R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))


def rdp(pts: list, eps: float) -> list:
    """Douglas–Peucker (lặp, không đệ quy)."""
    if len(pts) < 4:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        (x1, y1), (x2, y2) = pts[a], pts[b]
        dx, dy = x2 - x1, y2 - y1
        n = math.hypot(dx, dy)
        best, idx = 0.0, -1
        for i in range(a + 1, b):
            if n < 1e-9:  # vòng khép kín: đầu = cuối → đo khoảng cách tới điểm
                d = math.hypot(pts[i][0] - x1, pts[i][1] - y1)
            else:
                d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / n
            if d > best:
                best, idx = d, i
        if best > eps and idx > 0:
            keep[idx] = True
            stack += [(a, idx), (idx, b)]
    return [p for p, k in zip(pts, keep) if k]


def polys(geom: dict) -> list:
    return geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]


def to_path(geom: dict, eps: float, dec: int, bbox=None) -> str:
    out = []
    for poly in polys(geom):
        for ring in poly:
            if bbox and not any(bbox[0] <= p[0] <= bbox[2] and bbox[1] <= p[1] <= bbox[3] for p in ring):
                continue
            pts = rdp([proj(p[0], p[1]) for p in ring], eps)
            if len(pts) < 3:
                continue
            out.append('M' + 'L'.join(f'{x:.{dec}f} {y:.{dec}f}' for x, y in pts) + 'Z')
    return ''.join(out)


def inside(pt, geom) -> bool:
    x, y = pt
    for poly in polys(geom):
        ring = poly[0]
        c = False
        j = len(ring) - 1
        for i in range(len(ring)):
            xi, yi = ring[i][0], ring[i][1]
            xj, yj = ring[j][0], ring[j][1]
            if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi:
                c = not c
            j = i
        if c:
            return True
    return False


def centroid(geom: dict) -> tuple[float, float]:
    ring = max((p[0] for p in polys(geom)), key=len)
    return sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--detail', default='', help='thêm tỉnh (tên ADM1) cần đường bờ chi tiết, cách nhau dấu phẩy')
    ap.add_argument('--out', default=str(ROOT / 'src' / 'bds' / 'maps' / 'vn-map.ts'))
    a = ap.parse_args()
    detail = DETAIL_DEFAULT + [s.strip() for s in a.detail.split(',') if s.strip()]

    adm0, adm1, adm2, ne = fetch('adm0'), fetch('adm1'), fetch('adm2'), fetch('ne10')
    # viền vàng đất liền (ADM0) + các đảo xa bờ (Hoàng Sa trong Đà Nẵng, Trường Sa trong Khánh Hòa — từ ADM1)
    outline = to_path(adm0['features'][0]['geometry'], 0.3, 2)
    islands = []
    for f in adm1['features']:
        for poly in polys(f['geometry']):
            if any(p[0] > 110.5 for p in poly[0]):
                islands.append(to_path({'type': 'Polygon', 'coordinates': poly}, 0.02, 3))
    prov = {f['properties']['shapeName'].strip(): f['geometry'] for f in adm1['features']}
    missing = [d for d in detail if d not in prov]
    if missing:
        raise SystemExit(f'Không có tỉnh: {missing}. Tên hợp lệ: {sorted(prov)}')

    provinces = []
    for name, g in prov.items():
        if name in detail:
            continue  # tỉnh chi tiết vẽ bằng quận/huyện bên dưới
        provinces.append({'name': name, 'd': to_path(g, 0.25, 2), 'hcm': name in HCMC_NEW})
    districts = []
    for f in adm2['features']:
        c = centroid(f['geometry'])
        home = next((n for n in detail if inside(c, prov[n])), None)
        if home:
            districts.append({'name': f['properties']['shapeName'], 'd': to_path(f['geometry'], 0.012, 3), 'hcm': home in HCMC_NEW})
    neighbors = []
    for f in ne['features']:
        en = f['properties'].get('ADMIN') or f['properties'].get('NAME')
        if en in NEIGHBORS:
            neighbors.append({'name': NEIGHBORS[en], 'd': to_path(f['geometry'], 0.8, 1, bbox=(90, -2, 126, 30))})

    data = {'provinces': provinces, 'districts': districts, 'neighbors': neighbors, 'outline': outline, 'islands': ''.join(islands)}
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        '/* eslint-disable */\n'
        '// TỰ SINH bởi scripts/bds-vnmap.py — không sửa tay.\n'
        '// Nguồn: geoBoundaries VNM ADM1 (Public Domain, có Hoàng Sa · Trường Sa), geoBoundaries VNM ADM2\n'
        '// (OCHA ROAP, Government of Viet Nam · CC BY 3.0 IGO), Natural Earth (Public Domain). Toạ độ Web Mercator ~km.\n'
        'export type MapShape = {name: string; d: string; hcm?: boolean};\n'
        f'export const VN_MAP: {{provinces: MapShape[]; districts: MapShape[]; neighbors: MapShape[]; outline: string; islands: string}} = {json.dumps(data, ensure_ascii=False)};\n'
    )
    kb = out.stat().st_size / 1024
    print(f'Xong: {out.relative_to(ROOT)} ({kb:.0f} KB) · {len(provinces)} tỉnh, {len(districts)} quận/huyện chi tiết, {len(neighbors)} nước láng giềng')


if __name__ == '__main__':
    main()
