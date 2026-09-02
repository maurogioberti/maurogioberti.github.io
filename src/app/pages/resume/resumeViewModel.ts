import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function resumeViewModel() {
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getRecommendationsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_RECOMMENDATIONS);
  const getTimelineUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_TIMELINE);

  const profile = await getProfileUseCase.execute();
  const recommendations = await getRecommendationsUseCase.execute();
  const timeline = await getTimelineUseCase.execute();

  return { profile, recommendations, timeline };
}
