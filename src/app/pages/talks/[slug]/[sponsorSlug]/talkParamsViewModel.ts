import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function talkParamsViewModel() {
  const getAllPresentationsUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS);
  const presentations = await getAllPresentationsUseCase.execute();
  
  return presentations.map((presentation) => ({
        slug: presentation.slug,
        sponsorSlug: presentation.sponsorSlug,
      }));
}