import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function footerViewModel() {
  const getFooterContentUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_FOOTER_CONTENT);
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const content = getFooterContentUseCase.execute();
  const profile = await getProfileUseCase.execute();
  return { content, profile };
}
