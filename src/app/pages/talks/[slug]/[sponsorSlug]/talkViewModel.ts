import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function talkViewModel(slug: string, sponsorSlug: string) {
  const getPresentationBySlugUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PRESENTATION_CONTENT);
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);

  const talk = await getPresentationBySlugUseCase.execute(slug, sponsorSlug);
  const profile = await getProfileUseCase.execute();
  return { talk, profile };
}