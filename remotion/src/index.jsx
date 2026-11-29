import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Motor} from './Motor';

const meta = ({props}) => ({durationInFrames: Math.max(1, props.total + (props.comCta === false ? 0 : props.cta))});
const vazio = {SC: [[0, 30]], total: 30, cta: 0, palavras: {}, caps: [], chaves: []};
const Root = () => (
  <>
    <Composition id="Post" component={Motor} fps={30} width={1080} height={1920} durationInFrames={30} defaultProps={vazio} calculateMetadata={meta} />
    <Composition id="PostH" component={Motor} fps={30} width={1920} height={1080} durationInFrames={30} defaultProps={vazio} calculateMetadata={meta} />
  </>
);
registerRoot(Root);
