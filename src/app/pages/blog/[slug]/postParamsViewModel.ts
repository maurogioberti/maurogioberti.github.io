import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function postParamsViewModel() {
  const getAllPostsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_ALL_POSTS);
  const posts = await getAllPostsUseCase.execute();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}