import type { GetAllPostsUseCase } from '@/core/application/get-all-posts-use-case';
import type { GetAllPresentationsUseCase } from '@/core/application/get-all-presentations-use-case';
import type { GetFooterContentUseCase } from '@/core/application/get-footer-content-use-case';
import type { GetHeaderContentUseCase } from '@/core/application/get-header-content-use-case';
import type { GetLastPostsUseCase } from '@/core/application/get-last-posts-use-case';
import type { GetMessageUseCase } from '@/core/application/get-message-use-case';
import type { GetPostBySlugUseCase } from '@/core/application/get-post-by-slug-use-case';
import type { GetPresentationBySlugUseCase } from '@/core/application/get-presentation-by-slug-use-case';
import type { GetProfileUseCase } from '@/core/application/get-profile-content-use-case';
import type { GetRecommendationsUseCase } from '@/core/application/get-recommendations-use-case';
import type { GetServicesUseCase } from '@/core/application/get-services-use-case';
import type { GetStandaloneSiteUseCase } from '@/core/application/get-standalone-site-use-case';
import type { GetTimelineUseCase } from '@/core/application/get-timeline-use-case';
import type { BlogRepository } from '@/core/domain/repository/BlogRepository';
import type { MessageRepository } from '@/core/domain/repository/MessageRepository';
import type { PresentationRepository } from '@/core/domain/repository/PresentationRepository';
import type { ProfileRepository } from '@/core/domain/repository/ProfileRepository';
import type { ResumeRepository } from '@/core/domain/repository/ResumeRepository';
import type { ServiceRepository } from '@/core/domain/repository/ServiceRepository';
import type { BlogService } from '@/core/domain/services/BlogService';
import type { MessageService } from '@/core/domain/services/MessageService';
import type { PresentationService } from '@/core/domain/services/PresentationService';
import type { ProfileService } from '@/core/domain/services/ProfileService';
import type { ResumeService } from '@/core/domain/services/ResumeService';
import type { ServiceService } from '@/core/domain/services/ServiceService';

import { token } from './Token';

/**
 * Every dependency the container knows, as typed tokens.
 *
 * Services and repositories are typed by their domain interface, not by the
 * implementation that happens to back them, so a consumer can only depend on
 * the contract. The string keys are unchanged from the untyped era on purpose:
 * they still read well in error messages and in existing test doubles.
 */
export const DependencyIdentifiers = {
  SERVICES: {
    MESSAGE: token<MessageService>('MessageService'),
    PROFILE: token<ProfileService>('ProfileService'),
    BLOG: token<BlogService>('BlogService'),
    RESUME: token<ResumeService>('ResumeService'),
    SERVICE: token<ServiceService>('ServiceService'),
    PRESENTATION: token<PresentationService>('PresentationService'),
  },
  REPOSITORIES: {
    MESSAGE: token<MessageRepository>('MessageRepository'),
    PROFILE: token<ProfileRepository>('ProfileRepository'),
    BLOG: token<BlogRepository>('BlogRepository'),
    RESUME: token<ResumeRepository>('ResumeRepository'),
    SERVICE: token<ServiceRepository>('ServiceRepository'),
    PRESENTATION: token<PresentationRepository>('PresentationRepository'),
  },
  USE_CASES: {
    GET_MESSAGE: token<GetMessageUseCase>('GetMessageUseCase'),
    GET_PROFILE: token<GetProfileUseCase>('GetProfileUseCase'),
    GET_ALL_POSTS: token<GetAllPostsUseCase>('GetAllPostsUseCase'),
    GET_ALL_PRESENTATIONS: token<GetAllPresentationsUseCase>('GetAllPresentationsUseCase'),
    GET_POST_BY_SLUG: token<GetPostBySlugUseCase>('GetPostBySlugUseCase'),
    GET_LAST_POSTS: token<GetLastPostsUseCase>('GetLastPostsUseCase'),
    GET_RECOMMENDATIONS: token<GetRecommendationsUseCase>('GetRecommendationsUseCase'),
    GET_SERVICES: token<GetServicesUseCase>('GetServicesUseCase'),
    GET_TIMELINE: token<GetTimelineUseCase>('GetTimelineUseCase'),
    GET_STANDALONE_SITE: token<GetStandaloneSiteUseCase>('GetStandaloneSiteUseCase'),
    GET_FOOTER_CONTENT: token<GetFooterContentUseCase>('GetFooterContentUseCase'),
    GET_HEADER_CONTENT: token<GetHeaderContentUseCase>('GetHeaderContentUseCase'),
    GET_PRESENTATION_CONTENT: token<GetPresentationBySlugUseCase>('GetPresentationContentUseCase'),
  },
};
