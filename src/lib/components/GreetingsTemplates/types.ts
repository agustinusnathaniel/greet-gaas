type OccasionOption = { value: string; label: string; group: OccasionGroup };

export type OccasionGroup = 'Worldwide' | 'Indonesia';

/**
 * Choices in the create form, in calendar order. A value is stored in every
 * link made with it, so renaming or removing one breaks those links.
 */
export const occasionOptions = [
  { value: 'new-year', label: 'New Year', group: 'Worldwide' },
  { value: 'chinese-new-year', label: 'Chinese New Year', group: 'Worldwide' },
  { value: 'valentines-day', label: "Valentine's Day", group: 'Worldwide' },
  { value: 'ramadan', label: 'Ramadan', group: 'Worldwide' },
  { value: 'eid-al-fitr', label: 'Eid al-Fitr', group: 'Worldwide' },
  { value: 'easter', label: 'Easter', group: 'Worldwide' },
  { value: 'mothers-day', label: "Mother's Day", group: 'Worldwide' },
  { value: 'eid-al-adha', label: 'Eid al-Adha', group: 'Worldwide' },
  { value: 'islamic-new-year', label: 'Islamic New Year', group: 'Worldwide' },
  { value: 'fathers-day', label: "Father's Day", group: 'Worldwide' },
  { value: 'halloween', label: 'Halloween', group: 'Worldwide' },
  { value: 'diwali', label: 'Diwali', group: 'Worldwide' },
  { value: 'thanksgiving', label: 'Thanksgiving', group: 'Worldwide' },
  { value: 'christmas', label: 'Christmas', group: 'Worldwide' },
  { value: 'tahun-baru', label: 'Tahun Baru', group: 'Indonesia' },
  { value: 'imlek', label: 'Tahun Baru Imlek', group: 'Indonesia' },
  { value: 'puasa-ramadan', label: 'Puasa Ramadan', group: 'Indonesia' },
  { value: 'nyepi', label: 'Nyepi', group: 'Indonesia' },
  { value: 'idul-fitri', label: 'Idul Fitri', group: 'Indonesia' },
  { value: 'paskah', label: 'Paskah', group: 'Indonesia' },
  { value: 'waisak', label: 'Waisak', group: 'Indonesia' },
  { value: 'idul-adha', label: 'Idul Adha', group: 'Indonesia' },
  { value: 'tahun-baru-islam', label: 'Tahun Baru Islam', group: 'Indonesia' },
  { value: 'kemerdekaan', label: 'Hari Kemerdekaan', group: 'Indonesia' },
  { value: 'natal', label: 'Natal', group: 'Indonesia' },
] as const satisfies ReadonlyArray<OccasionOption>;

export type OccasionsKeyType = (typeof occasionOptions)[number]['value'];

export const occasions: ReadonlyArray<OccasionsKeyType> = occasionOptions.map(
  ({ value }) => value,
);

export const isOccasion = (value: unknown): value is OccasionsKeyType =>
  occasions.includes(value as OccasionsKeyType);

export type OccasionTemplateType = {
  title: string;
  /** Language of the whole card. Defaults to English. */
  language?: 'id';
  imageSrc: Array<string>;
  subTitle?: string;
  assetSource?: {
    name: string;
    url?: string;
  };
};

export type GreetingsTemplateProps = {
  occasion: OccasionsKeyType;
  name: string | null;
  message: string | null;
  from: string | null;
  imageSrc: string;
};
