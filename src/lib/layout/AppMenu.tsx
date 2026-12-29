'use client';

import { IconButton, useDisclosure } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { BiMenu } from 'react-icons/bi';

const AppMenuDrawer = dynamic(() => import('./AppMenuDrawer'), { ssr: false });

const AppMenu = () => {
  const { open, onOpen, onClose } = useDisclosure();
  const [hasOpened, setHasOpened] = useState<boolean>(false);

  const handleOpen = () => {
    setHasOpened(true);
    onOpen();
  };

  return (
    <>
      <IconButton
        marginLeft={2}
        aria-label="app-menu"
        background="none"
        onClick={handleOpen}
        variant="ghost"
      >
        <BiMenu />
      </IconButton>
      {hasOpened && <AppMenuDrawer open={open} onClose={onClose} />}
    </>
  );
};

export default AppMenu;
