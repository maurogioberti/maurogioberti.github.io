import '@testing-library/jest-dom/jest-globals';

import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { Post } from '@/core/domain/model/Post';
import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, jest, test } from '@jest/globals';

import PaginatedBlogPage, { generateMetadata, generateStaticParams } from './page';

describe('/pages/blog/page/[pageNumber]', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders page two with its content, metadata, generated parameter, and navigation links', async () => {
    const posts = buildPosts(21);
    const execute = jest.fn<() => Promise<Post[]>>().mockResolvedValue(posts);
    jest.spyOn(container, 'resolve').mockReturnValue({ execute });
    const props = { params: Promise.resolve({ pageNumber: '2' }) };

    const metadata = await generateMetadata(props);
    const page = await PaginatedBlogPage(props);
    const staticParams = await generateStaticParams();
    render(page);

    expect(metadata).toMatchObject({
      title: 'Blog — Page 2',
      alternates: { canonical: '/pages/blog/page/2' },
      openGraph: { url: 'https://maurogioberti.com/pages/blog/page/2' },
    });
    expect(staticParams).toEqual([{ pageNumber: '2' }]);
    expect(screen.getByRole('heading', { name: 'Article 21' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Article 01' })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 21–21 of 21')).toBeInTheDocument();

    const navigation = screen.getByRole('navigation', { name: 'Blog pagination' });
    expect(within(navigation).getByRole('link', { name: /previous/i })).toHaveAttribute('href', '/pages/blog');
    expect(within(navigation).getByRole('link', { name: 'Go to page 1' })).toHaveAttribute('href', '/pages/blog');
    expect(within(navigation).getByLabelText('Page 2')).toHaveAttribute('aria-current', 'page');
    expect(within(navigation).queryByRole('link', { name: /next/i })).not.toBeInTheDocument();
  });

  test('uses a rejected placeholder only when static export has no numbered pages to generate', async () => {
    const execute = jest.fn<() => Promise<Post[]>>().mockResolvedValue(buildPosts(20));
    jest.spyOn(container, 'resolve').mockReturnValue({ execute });

    await expect(generateStaticParams()).resolves.toEqual([
      { pageNumber: '__pagination-placeholder__' },
    ]);
    await expect(PaginatedBlogPage({
      params: Promise.resolve({ pageNumber: '__pagination-placeholder__' }),
    })).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
  });
});

function buildPosts(count: number): Post[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return new Post(
      number.toString(),
      `Article ${number.toString().padStart(2, '0')}`,
      `Description ${number}`,
      `<p>Content ${number}</p>`,
      ['pagination'],
      `/article-${number}.png`,
      new Date(Date.UTC(2026, 0, count - index))
    );
  });
}
