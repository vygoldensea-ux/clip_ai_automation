/**
 * Danh sách tập thật của kênh Vũ Trụ BĐS.
 * Ra tập mới: tạo file trong thư mục này (copy từ demo.ts), rồi thêm vào mảng dưới đây.
 * Render: npx remotion render src/index.ts Bds-epXXX outputs/bds/epXXX.mp4 --codec h264 --pixel-format yuv420p
 */
import type {Episode} from '../types';
import {SEASON1} from './s1-nha-cua-sao';
import {SEASON_PT} from './s2-phan-tich';
import {SEASON_TN} from './s3-tin-nong';

export const EPISODES: Episode[] = [...SEASON1, ...SEASON_PT, ...SEASON_TN];
