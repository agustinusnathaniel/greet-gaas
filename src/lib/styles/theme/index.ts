import { createSystem, defaultBaseConfig } from '@chakra-ui/react';
import {
  animationStyles,
  breakpoints,
  buttonRecipe,
  dialogSlotRecipe,
  drawerSlotRecipe,
  fieldSlotRecipe,
  globalCss,
  headingRecipe,
  inputRecipe,
  keyframes,
  layerStyles,
  linkRecipe,
  selectSlotRecipe,
  semanticTokens,
  skeletonRecipe,
  spinnerRecipe,
  textStyles,
  toastSlotRecipe,
  tokens,
} from '@chakra-ui/react/theme';
import { Caveat, Outfit } from 'next/font/google';

const heading = Caveat({ subsets: ['latin'] });
const body = Outfit({ subsets: ['latin'] });

/**
 * Only the recipes this app renders are registered, because the default
 * config ships every Chakra component's styles to the browser. A component
 * whose recipe is missing here renders unstyled.
 */
export const system = createSystem(
  defaultBaseConfig,
  {
    preflight: true,
    cssVarsPrefix: 'chakra',
    cssVarsRoot: ':where(html, .chakra-theme)',
    globalCss,
    theme: {
      breakpoints,
      keyframes,
      tokens,
      semanticTokens,
      textStyles,
      layerStyles,
      animationStyles,
      recipes: {
        button: buttonRecipe,
        heading: headingRecipe,
        input: inputRecipe,
        link: linkRecipe,
        skeleton: skeletonRecipe,
        spinner: spinnerRecipe,
      },
      slotRecipes: {
        dialog: dialogSlotRecipe,
        drawer: drawerSlotRecipe,
        field: fieldSlotRecipe,
        select: selectSlotRecipe,
        toast: toastSlotRecipe,
      },
    },
  },
  {
    theme: {
      keyframes: {
        float: { to: { transform: 'translateY(20px)' } },
      },
      tokens: {
        fonts: {
          heading: { value: `${heading.style.fontFamily}, sans-serif` },
          body: { value: `${body.style.fontFamily}, sans-serif` },
        },
      },
      recipes: {
        button: { base: { borderRadius: 24 } },
        input: { base: { borderRadius: 24 } },
      },
    },
  },
);

export default system;
