import crypto from 'node:crypto';
import { occasionTemplates } from 'lib/components/GreetingsTemplates/templates';
import type { OccasionsKeyType } from 'lib/components/GreetingsTemplates/types';

export const getTemplateImage = (occasion: OccasionsKeyType) => {
  const { imageSrc } = occasionTemplates[occasion];
  return imageSrc[crypto.randomInt(imageSrc.length)];
};
