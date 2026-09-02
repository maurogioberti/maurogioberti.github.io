import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function homeViewModel() {
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getAllPostsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_ALL_POSTS);
  const getAllPresentationsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS);
  const getServicesUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_SERVICES);
  const getTimelineUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_TIMELINE);
  const getRecommendationsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_RECOMMENDATIONS);

  const [profile, posts, talks, services, timeline, recommendations] = await Promise.all([
    getProfileUseCase.execute(),
    getAllPostsUseCase.execute(),
    getAllPresentationsUseCase.execute(),
    getServicesUseCase.execute(),
    getTimelineUseCase.execute(),
    getRecommendationsUseCase.execute(),
  ]);

  return {
    profile,
    posts,
    talks,
    services,
    timeline,
    recommendations,
  };
}
