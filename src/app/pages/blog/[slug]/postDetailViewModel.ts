import { GetAllPresentationsUseCase } from '@/core/application/get-all-presentations-use-case';
import { GetPostBySlugUseCase } from '@/core/application/get-post-by-slug-use-case';
import { GetProfileUseCase } from '@/core/application/get-profile-content-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { ROUTES } from '@/core/crosscutting/seo/site';

export async function postDetailViewModel(slug: string) {
  const getPostBySlugUseCase = container.resolve<GetPostBySlugUseCase>(DependencyIdentifiers.USE_CASES.GET_POST_BY_SLUG);
  const getProfileUseCase = container.resolve<GetProfileUseCase>(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getAllPresentationsUseCase = container.resolve<GetAllPresentationsUseCase>(DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS);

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
