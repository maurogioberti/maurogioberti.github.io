import { Metadata } from 'next';

import { ROUTES } from '@/core/crosscutting/seo/site';
import talkMetadata from '@/core/crosscutting/seo/talks';

import { TalksIndex } from './TalksIndex';
import { talksViewModel } from './talksViewModel';

export const metadata: Metadata = talkMetadata;

export default async function TalksPage() {
  const model = await talksViewModel();

  return <TalksIndex model={model} pagePath={ROUTES.talks} />;
}
