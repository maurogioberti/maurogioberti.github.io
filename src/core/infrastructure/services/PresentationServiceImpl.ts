import { PRESENTATION_TYPE, Presentation } from '../../domain/model/Presentation';
import { PresentationService } from '../../domain/services/PresentationService';
import { BaseService } from './base/BaseService';

export class PresentationServiceImpl extends BaseService implements PresentationService {
  private static readonly PRESENTATIONS_GET: string = "presentations";

  async fetchPresentations(): Promise<Presentation[]> {
    const presentations = await this.fetchData<unknown>(PresentationServiceImpl.PRESENTATIONS_GET);
    validatePresentations(presentations);
    return presentations;
  }
}

function validatePresentations(value: unknown): asserts value is Presentation[] {
  if (!Array.isArray(value)) {
    throw new Error('Presentations data must be an array');
  }

  const routeKeys = new Set<string>();
  const ids = new Set<string>();
  const validTypes = new Set<string>(Object.values(PRESENTATION_TYPE));

  value.forEach((presentation, index) => {
    const context = `Presentation at index ${index}`;
    assertRecord(presentation, context);
    const id = assertNonEmptyString(presentation.id, `${context} id`);
    assertNonEmptyString(presentation.title, `${context} title`);
    const slug = assertNonEmptyString(presentation.slug, `${context} slug`);
    assertNonEmptyString(presentation.sponsor, `${context} sponsor`);
    const sponsorSlug = assertNonEmptyString(presentation.sponsorSlug, `${context} sponsorSlug`);
    const type = assertNonEmptyString(presentation.type, `${context} type`);
    assertNonEmptyString(presentation.description, `${context} description`);
    assertNonEmptyString(presentation.place, `${context} place`);
    assertNonEmptyString(presentation.language, `${context} language`);
    assertNonEmptyString(presentation.imageUrl, `${context} imageUrl`);
    assertValidDate(presentation.date, `${context} date`);

    if (!validTypes.has(type)) {
      throw new Error(`${context} type '${type}' is not supported`);
    }
    if (presentation.tags !== undefined && (
      !Array.isArray(presentation.tags)
      || presentation.tags.some((tag) => typeof tag !== 'string' || tag.trim() === '')
    )) {
      throw new Error(`${context} tags must be an array of non-empty strings`);
    }
    if (slug === 'page') {
      throw new Error(`${context} uses the reserved pagination slug 'page'`);
    }

    // The detail route is /pages/talks/[slug]/[sponsorSlug], so this exact pair
    // is the presentation's route identity. The same talk at another sponsor is valid.
    const routeKey = JSON.stringify([slug, sponsorSlug]);
    if (routeKeys.has(routeKey)) {
      throw new Error(`${context} duplicates detail-route parameters '${slug}/${sponsorSlug}'`);
    }
    if (ids.has(id)) {
      throw new Error(`${context} has duplicate id '${id}'`);
    }

    routeKeys.add(routeKey);
    ids.add(id);
  });
}

function assertRecord(value: unknown, context: string): asserts value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`${context} must be an object`);
  }
}

function assertNonEmptyString(value: unknown, context: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${context} must be a non-empty string`);
  }
  return value;
}

function assertValidDate(value: unknown, context: string): void {
  if (!(typeof value === 'string' || typeof value === 'number' || value instanceof Date)) {
    throw new Error(`${context} must be a valid date`);
  }

  if (Number.isNaN(new Date(value).getTime())) {
    throw new Error(`${context} must be a valid date`);
  }
}
