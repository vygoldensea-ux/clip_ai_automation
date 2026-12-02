/**
 * Logo kênh Vũ Trụ BĐS dạng ảnh vuông — xuất file logo chuẩn (dấu tiếng Việt đúng vị trí):
 *   npx remotion still src/index.ts Bds-Logo public/bds/brand/logo.png
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {fontCss} from './brand';
import {LogoSquare} from './parts';

export const BdsLogo: React.FC = () => (
  <AbsoluteFill>
    <style>{fontCss()}</style>
    <LogoSquare size={1254} />
  </AbsoluteFill>
);
