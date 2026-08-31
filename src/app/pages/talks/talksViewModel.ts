import { GetAllPresentationsUseCase } from '@/core/application/get-all-presentations-use-case';
import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { getGeneratedPageNumbers, paginateCollection } from '@/core/crosscutting/utils/pagination';
import { Presentation } from '@/core/domain/model/Presentation';

export const TALKS_PAGE_SIZE = 20;

export async function talksViewModel(pageNumber = 1) {
  const getAllPresentationsUseCase = container.resolve<GetAllPresentationsUseCase>(DependencyIdentifiers.USE_CASES.GET_ALL_PRESENTATIONS);
  const allTalks = await getAllPresentationsUseCase.execute();
  const orderedTalks = [...allTalks].sort(compareTalks);
  const pagination = paginateCollection(orderedTalks, pageNumber, TALKS_PAGE_SIZE);

  return {
    talks: pagination.items,
    totalTalks: pagination.totalItems,
    pagination,
  };
}

export async function talkPaginationParamsViewModel() {
  const { totalTalks } = await talksViewModel();

  return getGeneratedPageNumbers(totalTalks, TALKS_PAGE_SIZE).map((pageNumber) => ({
    pageNumber: pageNumber.toString(),
  }));
}

function compareTalks(left: Presentation, right: Presentation): number {
  const dateDifference = right.date.getTime() - left.date.getTime();
  return dateDifference
    || left.slug.localeCompare(right.slug)
    || left.sponsorSlug.localeCompare(right.sponsorSlug);
}
