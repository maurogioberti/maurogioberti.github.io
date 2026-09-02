import { toDate, type FieldSpec } from '@/core/crosscutting/mapping/Automapper';
import { formatDate } from '@/core/crosscutting/utils/date';

export class Recommendation {
  /** Constructor parameters by name, in order — what Automapper reads from the JSON. */
  static readonly FIELDS = [
    'name',
    'position',
    'relation',
    { key: 'date', transform: toDate },
    'profilePictureUrl',
    'linkedInProfileUrl',
    'linkedInRecommendationUrl',
    'translation',
    'text',
  ] as const satisfies readonly FieldSpec<Recommendation>[];

  constructor(
    public name: string,
    public position: string,
    public relation: string,
    public date: Date,
    public profilePictureUrl: string,
    public linkedInProfileUrl: string,
    public linkedInRecommendationUrl: string,
    public translation: string | null,
    public text: string
  ) {}

  get formattedDate(): string {
    return formatDate(this.date);
  }
}
