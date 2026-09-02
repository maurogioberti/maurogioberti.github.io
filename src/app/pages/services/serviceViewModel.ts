import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';

export async function serviceViewModel() {
  const getServicesUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_SERVICES);
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);
  
  const services = await getServicesUseCase.execute();
  const profile = await getProfileUseCase.execute();

  return { services, profile };
}