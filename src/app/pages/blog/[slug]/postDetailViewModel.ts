import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';
import { ROUTES } from '@/core/crosscutting/seo/site';

export async function postDetailViewModel(slug: string) {
  const getPostBySlugUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_POST_BY_SLUG);
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getAllPresentationsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS);

  const [post, profile, presentations] = await Promise.all([
    getPostBySlugUseCase.execute(slug),
    getProfileUseCase.execute(),
    getAllPresentationsUseCase.execute(),
  ]);
  const postPath = post ? ROUTES.blogPost(post.slug) : undefined;
  const relatedTalks = postPath
    ? presentations.filter((presentation) =>
        presentation.postUrl
          ?.replace('https://www.maurogioberti.com', 'https://maurogioberti.com')
          .endsWith(postPath)
      )
    : [];

  return { post, profile, relatedTalks };
}
