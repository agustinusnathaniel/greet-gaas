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
  textareaRecipe,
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
        textarea: textareaRecipe,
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
    globalCss: {
      // Pulling down to refresh would clear a half-filled form.
      'html:has(form), html:has(form) body': { overscrollBehaviorY: 'none' },
      // Chakra ignores the reduced motion setting. Overlays keep their fade and
      // stop moving. Important, because recipe styles come later than these.
      '[data-part=content][data-state=open]': {
        _motionReduce: { animationName: 'fade-in !important' },
      },
      '[data-part=content][data-state=closed]': {
        _motionReduce: { animationName: 'fade-out !important' },
      },
      '[data-scope=toast][data-part=root]': {
        _motionReduce: { transitionProperty: 'opacity !important' },
      },
    },
    theme: {
      keyframes: {
        float: { to: { transform: 'translateY(20px)' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' } },
      },
      tokens: {
        fonts: {
          heading: { value: `${heading.style.fontFamily}, sans-serif` },
          body: { value: `${body.style.fontFamily}, sans-serif` },
        },
      },
      recipes: {
        button: {
          base: {
            borderRadius: 24,
            _active: {
              transform: 'scale(0.97)',
              _motionReduce: { transform: 'none' },
            },
          },
        },
        input: { base: { borderRadius: 24 } },
        textarea: { base: { borderRadius: 24 } },
      },
    },
  },
);

export default system;
