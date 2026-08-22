import { GetFooterContentUseCase } from '@/core/application/get-footer-content-use-case';
import { GetProfileUseCase } from '@/core/application/get-profile-content-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';

export async function footerViewModel() {
  const getFooterContentUseCase = container.resolve<GetFooterContentUseCase>(DependencyIdentifiers.USE_CASES.GET_FOOTER_CONTENT);
  const getProfileUseCase = container.resolve<GetProfileUseCase>(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  const content = getFooterContentUseCase.execute();
  const profile = await getProfileUseCase.execute();
  return { content, profile };
}
