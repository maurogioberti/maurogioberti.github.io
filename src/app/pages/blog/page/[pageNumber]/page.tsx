import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogIndex } from '@/app/pages/blog/BlogIndex';
import {
  postPaginationParamsViewModel,
  postsViewModel,
} from '@/app/pages/blog/postsViewModel';
import { createBlogMetadata } from '@/core/crosscutting/seo/blog';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { parsePageNumber } from '@/core/crosscutting/utils/pagination';

type PaginatedBlogPageProps = {
  params: Promise<{ pageNumber: string }>;
};

export const dynamicParams = false;

export async function generateMetadata({ params }: PaginatedBlogPageProps): Promise<Metadata> {
  const pageNumber = await getPageNumber(params);
  const { pagination } = await postsViewModel(pageNumber);

  if (!pagination.isValid) {
    notFound();
  }

  return createBlogMetadata(pageNumber);
}

export default async function PaginatedBlogPage({ params }: PaginatedBlogPageProps) {
  const pageNumber = await getPageNumber(params);
  const model = await postsViewModel(pageNumber);

  if (!model.pagination.isValid) {
    notFound();
  }

  return <BlogIndex model={model} pagePath={ROUTES.blogPage(pageNumber)} />;
}

export async function generateStaticParams() {
  const params = await postPaginationParamsViewModel();
  return params.length > 0 ? params : [{ pageNumber: '__pagination-placeholder__' }];
}

async function getPageNumber(params: PaginatedBlogPageProps['params']): Promise<number> {
  const { pageNumber: rawPageNumber } = await params;
  const pageNumber = parsePageNumber(rawPageNumber);

  if (pageNumber === undefined || pageNumber < 2) {
    notFound();
  }

  return pageNumber;
}
