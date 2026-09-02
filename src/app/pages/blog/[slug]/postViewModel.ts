import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function postViewModel(slug: string) {
  const getPostBySlugUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_POST_BY_SLUG);
  const post = await getPostBySlugUseCase.execute(slug);
  return { post };
}