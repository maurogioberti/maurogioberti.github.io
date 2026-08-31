import { GetAllPostsUseCase } from '@/core/application/get-all-posts-use-case';
import { GetAllPresentationsUseCase } from '@/core/application/get-all-presentations-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';

export async function sitemapViewModel() {
  const getAllPostsUseCase = container.resolve<GetAllPostsUseCase>(
    DependencyIdentifiers.USE_CASES.GET_ALL_POSTS
  );
  const getAllPresentationsUseCase = container.resolve<GetAllPresentationsUseCase>(
    DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS
  );
  const [posts, talks] = await Promise.all([
    getAllPostsUseCase.execute(),
    getAllPresentationsUseCase.execute(),
  ]);

  return { posts, talks };
}
