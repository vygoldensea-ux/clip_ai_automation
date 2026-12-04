import React from 'react';
import {Composition} from 'remotion';
import {VerticalAINews} from './VerticalAINews';
import {BitcoinNews} from './BitcoinNews';
import {LuxuryNewsTemplate} from './LuxuryNewsTemplate';
import {BTCStrategyUpdate} from './BTCStrategyUpdate';
import {GoldNewsClip} from './GoldNewsClip';
import {BdsReel, calcBdsMetadata} from './bds/BdsReel';
import {DEMOS} from './bds/episodes/demo';
import {EPISODES} from './bds/episodes';
import {VinReel, calcVinMetadata} from './vin/VinReel';
import {VIN_EPISODES} from './vin/episodes';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="VerticalAINews"
        component={VerticalAINews}
        durationInFrames={1140}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BitcoinNews"
        component={BitcoinNews}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LuxuryNewsTemplate"
        component={LuxuryNewsTemplate}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BTCStrategyUpdate"
        component={BTCStrategyUpdate}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoldNewsClip"
        component={GoldNewsClip}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Kênh Vũ Trụ BĐS — mỗi tập là 1 composition, id = Bds-<ep.id> */}
      {[...DEMOS, ...EPISODES].map((ep) => (
        <Composition
          key={ep.id}
          id={`Bds-${ep.id}`}
          component={BdsReel}
          defaultProps={{ep}}
          calculateMetadata={calcBdsMetadata}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
      ))}
      {/* Kênh Vũ Trụ Nhà Vin (VINIVERS) — id = Vin-<ep.id> */}
      {VIN_EPISODES.map((ep) => (
        <Composition
          key={ep.id}
          id={`Vin-${ep.id}`}
          component={VinReel}
          defaultProps={{ep, showSafe: false}}
          calculateMetadata={calcVinMetadata}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
      ))}
    </>
  );
};
