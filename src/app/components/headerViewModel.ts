import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function headerViewModel() {
  const getHeaderContentUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_HEADER_CONTENT);
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);

  const content = getHeaderContentUseCase.execute();
  const profile = await getProfileUseCase.execute();
  return { content, profile };
}
