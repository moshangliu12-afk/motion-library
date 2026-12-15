import React from 'react';
import { Composition, registerRoot, staticFile } from 'remotion';
import { ScreenZoomFollow } from './ScreenZoomFollow';
import { AgentCursor } from './AgentCursor';
import { TextSelect } from './TextSelect';

const Root: React.FC = () => (
  <>
    <Composition id="ScreenZoomFollow" component={ScreenZoomFollow as any} width={1920} height={1080} fps={30} durationInFrames={180}
      defaultProps={{ src: staticFile('mock.png'), zoom: 1.8, clicks: [
        { x: 82.5, y: 7.4, at: 1.0 }, { x: 33, y: 47, at: 2.4 }, { x: 93, y: 82, at: 3.7 } ] }} />
    <Composition id="AgentCursor" component={AgentCursor as any} width={1920} height={1080} fps={30} durationInFrames={165}
      defaultProps={{ src: staticFile('mock.png'), name: 'Claude', accent: '#d97757',
        steps: ['读稿子…', '先挑盲区', '问你三个问题', '等你回答', '完成'],
        targets: [{ x: 70, y: 25 }, { x: 33, y: 47 }, { x: 93, y: 82 }] }} />
    <Composition id="TextSelect" component={TextSelect as any} width={1920} height={1080} fps={30} durationInFrames={126}
      defaultProps={{ title: '改稿提示词', text: '别急着改。先告诉我你的盲区在哪，把含糊的地方拆开，问清关键问题，再用你自己的话重述一遍。',
        phrase: '先告诉我你的盲区在哪', accent: '#0a84ff' }} />
  </>
);
registerRoot(Root);
