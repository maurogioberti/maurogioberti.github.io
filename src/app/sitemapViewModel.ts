import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function sitemapViewModel() {
  const getAllPostsUseCase = container.resolve(
    DependencyIdentifiers.USE_CASES.GET_ALL_POSTS
  );
  const getAllPresentationsUseCase = container.resolve(
    DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS
  );
  const [posts, talks] = await Promise.all([
    getAllPostsUseCase.execute(),
    getAllPresentationsUseCase.execute(),
  ]);

  return { posts, talks };
}
