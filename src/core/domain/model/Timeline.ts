import type { FieldSpec } from '@/core/crosscutting/mapping/Automapper';

export class Timeline {
  /** Constructor parameters by name, in order — what Automapper reads from the JSON. */
  static readonly FIELDS = [
    'year',
    'title',
    'company',
    'companyUrl',
    'companyLogoUrl',
    'location',
    'workType',
    'consultingCompany',
    'consultingCompanyUrl',
    'consultingCompanyLogoUrl',
    'description',
    'tags',
  ] as const satisfies readonly FieldSpec<Timeline>[];

  constructor(
    public year: string,
    public title: string,
    public company: string,
    public companyUrl: string | null,
    public companyLogoUrl: string,
    public location: string | null,
    public workType: string | null,
    public consultingCompany: string | null,
    public consultingCompanyUrl: string | null,
    public consultingCompanyLogoUrl: string | null,
    public description: string,
    public tags: string[]
  ) {}
}
