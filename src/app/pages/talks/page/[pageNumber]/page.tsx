import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { TalksIndex } from '@/app/pages/talks/TalksIndex';
import {
  talkPaginationParamsViewModel,
  talksViewModel,
} from '@/app/pages/talks/talksViewModel';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { createTalksMetadata } from '@/core/crosscutting/seo/talks';
import { parsePageNumber } from '@/core/crosscutting/utils/pagination';

type PaginatedTalksPageProps = {
  params: Promise<{ pageNumber: string }>;
};

export const dynamicParams = false;

export async function generateMetadata({ params }: PaginatedTalksPageProps): Promise<Metadata> {
  const pageNumber = await getPageNumber(params);
  const { pagination } = await talksViewModel(pageNumber);

  if (!pagination.isValid) {
    notFound();
  }

  return createTalksMetadata(pageNumber);
}

export default async function PaginatedTalksPage({ params }: PaginatedTalksPageProps) {
  const pageNumber = await getPageNumber(params);
  const model = await talksViewModel(pageNumber);

  if (!model.pagination.isValid) {
    notFound();
  }

  return <TalksIndex model={model} pagePath={ROUTES.talksPage(pageNumber)} />;
}

export async function generateStaticParams() {
  const params = await talkPaginationParamsViewModel();
  return params.length > 0 ? params : [{ pageNumber: '__pagination-placeholder__' }];
}

async function getPageNumber(params: PaginatedTalksPageProps['params']): Promise<number> {
  const { pageNumber: rawPageNumber } = await params;
  const pageNumber = parsePageNumber(rawPageNumber);

  if (pageNumber === undefined || pageNumber < 2) {
    notFound();
  }

  return pageNumber;
}
