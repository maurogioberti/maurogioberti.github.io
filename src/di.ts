import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container, type DependencyInjectionContainer } from '@/core/crosscutting/injection/DependencyInjectionContainer';

import { GetAllPostsUseCase } from './core/application/get-all-posts-use-case';
import { GetAllPresentationsUseCase } from './core/application/get-all-presentations-use-case';
import { GetFooterContentUseCase } from './core/application/get-footer-content-use-case';
import { GetHeaderContentUseCase } from './core/application/get-header-content-use-case';
import { GetLastPostsUseCase } from './core/application/get-last-posts-use-case';
import { GetMessageUseCase } from './core/application/get-message-use-case';
import { GetPostBySlugUseCase } from './core/application/get-post-by-slug-use-case';
import { GetPresentationBySlugUseCase } from './core/application/get-presentation-by-slug-use-case';
import { GetProfileUseCase } from './core/application/get-profile-content-use-case';
import { GetRecommendationsUseCase } from './core/application/get-recommendations-use-case';
import { GetServicesUseCase } from './core/application/get-services-use-case';
import { GetStandaloneSiteUseCase } from './core/application/get-standalone-site-use-case';
import { GetTimelineUseCase } from './core/application/get-timeline-use-case';
import { BlogRepositoryImpl } from './core/infrastructure/repository/BlogRepositoryImpl';
import { MessageRepositoryImpl } from './core/infrastructure/repository/MessageRepositoryImpl';
import { PresentationRepositoryImpl } from './core/infrastructure/repository/PresentationRepositoryImpl';
import { ProfileRepositoryImpl } from './core/infrastructure/repository/ProfileRepositoryImpl';
import { ResumeRepositoryImpl } from './core/infrastructure/repository/ResumeRepositoryImpl';
import { ServiceRepositoryImpl } from './core/infrastructure/repository/ServiceRepositoryImpl';
import { BlogServiceImpl } from './core/infrastructure/services/BlogServiceImpl';
import { MessageServiceImpl } from './core/infrastructure/services/MessageServiceImpl';
import { PresentationServiceImpl } from './core/infrastructure/services/PresentationServiceImpl';
import { ProfileServiceImpl } from './core/infrastructure/services/ProfileServiceImpl';
import { ResumeServiceImpl } from './core/infrastructure/services/ResumeServiceImpl';
import { ServiceServiceImpl } from './core/infrastructure/services/ServiceServiceImpl';

const { SERVICES, REPOSITORIES, USE_CASES } = DependencyIdentifiers;

/**
 * The composition root: the one place that knows which implementation backs
 * each token. Factories receive the resolver instead of closing over the
 * global container, so the same wiring can build an isolated container.
 */
export function registerDependencies(target: DependencyInjectionContainer): void {
  // Services
  target.register(SERVICES.MESSAGE, () => new MessageServiceImpl());
  target.register(SERVICES.PROFILE, () => new ProfileServiceImpl());
  target.register(SERVICES.BLOG, () => new BlogServiceImpl());
  target.register(SERVICES.RESUME, () => new ResumeServiceImpl());
  target.register(SERVICES.SERVICE, () => new ServiceServiceImpl());
  target.register(SERVICES.PRESENTATION, () => new PresentationServiceImpl());

  // Repositories
  target.register(REPOSITORIES.MESSAGE, (c) => new MessageRepositoryImpl(c.resolve(SERVICES.MESSAGE)));
  target.register(REPOSITORIES.PROFILE, (c) => new ProfileRepositoryImpl(c.resolve(SERVICES.PROFILE)));
  target.register(REPOSITORIES.BLOG, (c) => new BlogRepositoryImpl(c.resolve(SERVICES.BLOG)));
  target.register(REPOSITORIES.RESUME, (c) => new ResumeRepositoryImpl(c.resolve(SERVICES.RESUME)));
  target.register(REPOSITORIES.SERVICE, (c) => new ServiceRepositoryImpl(c.resolve(SERVICES.SERVICE)));
  target.register(REPOSITORIES.PRESENTATION, (c) => new PresentationRepositoryImpl(c.resolve(SERVICES.PRESENTATION)));

  // Use cases
  target.register(USE_CASES.GET_MESSAGE, (c) => new GetMessageUseCase(c.resolve(REPOSITORIES.MESSAGE)));
  target.register(USE_CASES.GET_PROFILE, (c) => new GetProfileUseCase(c.resolve(REPOSITORIES.PROFILE)));
  target.register(USE_CASES.GET_ALL_POSTS, (c) => new GetAllPostsUseCase(c.resolve(REPOSITORIES.BLOG)));
  target.register(USE_CASES.GET_POST_BY_SLUG, (c) => new GetPostBySlugUseCase(c.resolve(REPOSITORIES.BLOG)));
  target.register(USE_CASES.GET_LAST_POSTS, (c) => new GetLastPostsUseCase(c.resolve(REPOSITORIES.BLOG)));
  target.register(USE_CASES.GET_RECOMMENDATIONS, (c) => new GetRecommendationsUseCase(c.resolve(REPOSITORIES.RESUME)));
  target.register(USE_CASES.GET_TIMELINE, (c) => new GetTimelineUseCase(c.resolve(REPOSITORIES.RESUME)));
  target.register(USE_CASES.GET_SERVICES, (c) => new GetServicesUseCase(c.resolve(REPOSITORIES.SERVICE)));
  target.register(USE_CASES.GET_PRESENTATION_CONTENT, (c) => new GetPresentationBySlugUseCase(c.resolve(REPOSITORIES.PRESENTATION)));
  target.register(USE_CASES.GET_ALL_PRESENTATIONS, (c) => new GetAllPresentationsUseCase(c.resolve(REPOSITORIES.PRESENTATION)));

  // Use cases without dependencies
  target.register(USE_CASES.GET_STANDALONE_SITE, () => new GetStandaloneSiteUseCase());
  target.register(USE_CASES.GET_FOOTER_CONTENT, () => new GetFooterContentUseCase());
  target.register(USE_CASES.GET_HEADER_CONTENT, () => new GetHeaderContentUseCase());
}

/** Idempotent, so any entry point may call it without registering twice. */
export function setupDependencies(): void {
  container.configure(registerDependencies);
}

// Importing this module is enough to have a configured container: consumers
// take `container` from here and never depend on an entry point's init order.
setupDependencies();

export { container };
