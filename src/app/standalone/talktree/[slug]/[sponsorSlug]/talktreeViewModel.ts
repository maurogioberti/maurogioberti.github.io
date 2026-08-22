import { GetPresentationBySlugUseCase } from '@/core/application/get-presentation-by-slug-use-case';
import { GetProfileUseCase } from '@/core/application/get-profile-content-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';

export async function talktreeViewModel(slug: string, sponsorSlug: string) {
  const getProfileUseCase = container.resolve<GetProfileUseCase>(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getPresentationContentUseCase = container.resolve<GetPresentationBySlugUseCase>(DependencyIdentifiers.USE_CASES.GET_PRESENTATION_CONTENT);
  const [profile, presentation] = await Promise.all([
    getProfileUseCase.execute(),
    getPresentationContentUseCase.execute(slug, sponsorSlug),
  ]);

  return { profile, presentation };
}
