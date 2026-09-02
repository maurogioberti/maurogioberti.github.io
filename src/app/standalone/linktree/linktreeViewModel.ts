import { Metadata } from 'next';

import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/di';
import linktreeMetadata from '@/core/crosscutting/seo/linktree';


export const metadata: Metadata = {...linktreeMetadata};
const LINKTREE_PAGE = "linktree";

export const linktreeViewModel = async () => {
  const getStandaloneSiteUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_STANDALONE_SITE);
  const getProfileUseCase = container.resolve(DependencyIdentifiers.USE_CASES.GET_PROFILE);

  const profile = await getProfileUseCase.execute();

  const htmlContent = await getStandaloneSiteUseCase.execute(LINKTREE_PAGE, {
    AI_URL: profile.aiUrl,
    GITHUB_URL: profile.githubUrl,
    YOUTUBE_URL: profile.youtubeUrl,
    TWITTER_URL: profile.twitterUrl,
    INSTAGRAM_URL: profile.instagramUrl,
    TIKTOK_URL: profile.tiktokUrl,
    LINKEDIN_URL: profile.linkedinUrl,
    WEBSITE_URL: profile.websiteUrl,
  });
  return { htmlContent };
};