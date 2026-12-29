'use client';

import { Box, IconButton } from '@chakra-ui/react';
import { useColorMode } from 'lib/components/ui/color-mode';
import { RiMoonFill, RiSunLine } from 'react-icons/ri';

// Both icons render and CSS picks one, so the server markup is right for
// either theme and dark mode visitors do not see the wrong icon first.
const ThemeToggle = () => {
  const { toggleColorMode } = useColorMode();

  return (
    <IconButton
      aria-label="theme toggle"
      onClick={toggleColorMode}
      variant="subtle"
      colorPalette="gray"
    >
      <Box asChild _dark={{ display: 'none' }}>
        <RiMoonFill />
      </Box>
      <Box asChild _light={{ display: 'none' }}>
        <RiSunLine />
      </Box>
    </IconButton>
  );
};

export default ThemeToggle;
