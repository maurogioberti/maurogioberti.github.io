import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function talktreeViewModel(slug: string, sponsorSlug: string) {
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const getPresentationContentUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PRESENTATION_CONTENT);
  const [profile, presentation] = await Promise.all([
    getProfileUseCase.execute(),
    getPresentationContentUseCase.execute(slug, sponsorSlug),
  ]);

  return { profile, presentation };
}
