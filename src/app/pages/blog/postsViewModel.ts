import { GetAllPostsUseCase } from '@/core/application/get-all-posts-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { getGeneratedPageNumbers, paginateCollection } from '@/core/crosscutting/utils/pagination';
import { Post } from '@/core/domain/model/Post';

export const BLOG_PAGE_SIZE = 20;

export async function postsViewModel(pageNumber = 1) {
  const getAllPostsUseCase = container.resolve<GetAllPostsUseCase>(DependencyIdentifiers.USE_CASES.GET_ALL_POSTS);
  const allPosts = await getAllPostsUseCase.execute();
  const orderedPosts = [...allPosts].sort(comparePosts);
  const pagination = paginateCollection(orderedPosts, pageNumber, BLOG_PAGE_SIZE);
  const topicCount = new Set(orderedPosts.flatMap((post) => post.tags)).size;

  return {
    posts: pagination.items,
    totalPosts: pagination.totalItems,
    topicCount,
    pagination,
  };
}

export async function postPaginationParamsViewModel() {
  const { totalPosts } = await postsViewModel();

  return getGeneratedPageNumbers(totalPosts, BLOG_PAGE_SIZE).map((pageNumber) => ({
    pageNumber: pageNumber.toString(),
  }));
}

function comparePosts(left: Post, right: Post): number {
  const dateDifference = (right.postedDate?.getTime() ?? 0) - (left.postedDate?.getTime() ?? 0);
  return dateDifference || left.slug.localeCompare(right.slug);
}
