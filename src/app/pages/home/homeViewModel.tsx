import { GetAllPostsUseCase } from '@/core/application/get-all-posts-use-case';
import { GetAllPresentationsUseCase } from '@/core/application/get-all-presentations-use-case';
import { GetProfileUseCase } from '@/core/application/get-profile-content-use-case';
import { GetRecommendationsUseCase } from '@/core/application/get-recommendations-use-case';
import { GetServicesUseCase } from '@/core/application/get-services-use-case';
import { GetTimelineUseCase } from '@/core/application/get-timeline-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';

export async function homeViewModel() {
  const getProfileUseCase = container.resolve<GetProfileUseCase>(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getAllPostsUseCase = container.resolve<GetAllPostsUseCase>(DependencyIdentifiers.USE_CASES.GET_ALL_POSTS);
  const getAllPresentationsUseCase = container.resolve<GetAllPresentationsUseCase>(DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS);
  const getServicesUseCase = container.resolve<GetServicesUseCase>(DependencyIdentifiers.USE_CASES.GET_SERVICES);
  const getTimelineUseCase = container.resolve<GetTimelineUseCase>(DependencyIdentifiers.USE_CASES.GET_TIMELINE);
  const getRecommendationsUseCase = container.resolve<GetRecommendationsUseCase>(DependencyIdentifiers.USE_CASES.GET_RECOMMENDATIONS);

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
