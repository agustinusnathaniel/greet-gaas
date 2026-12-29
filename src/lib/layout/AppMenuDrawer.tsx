import {
  Box,
  Drawer,
  Flex,
  Heading,
  Image,
  Link,
  Portal,
  Spinner,
  Text,
  useMediaQuery,
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';

type AppsType = {
  name: string;
  description?: string;
  icon?: string;
  url: string;
};

type AppMenuDrawerProps = {
  open: boolean;
  onClose: () => void;
};

/** This app's own entry in the projects list. */
const APP_NAME = 'Greetings as a Service (GaaS)';
const PROJECT_LIST_URL = process.env.NEXT_PUBLIC_PROJECTS_LIST_URL;

const fetchApps = async (): Promise<Array<AppsType>> => {
  if (!PROJECT_LIST_URL) {
    throw new Error('NEXT_PUBLIC_PROJECTS_LIST_URL is not set');
  }
  const res = await fetch(PROJECT_LIST_URL);
  if (!res.ok) {
    throw new Error(`Projects list responded with ${res.status}`);
  }
  const apps = await res.json();
  if (!Array.isArray(apps)) {
    throw new Error('Projects list is not an array');
  }
  return apps;
};

const AppMenuDrawer = ({ open, onClose }: AppMenuDrawerProps) => {
  const [isBiggerThanMobile] = useMediaQuery(['(min-width: 480px)']);
  const [apps, setApps] = useState<Array<AppsType>>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    'loading',
  );

  useEffect(() => {
    fetchApps()
      .then((result) => {
        setApps(result);
        setStatus('ready');
      })
      .catch((error) => {
        console.error(error);
        setStatus('error');
      });
  }, []);

  return (
    <Drawer.Root
      placement={isBiggerThanMobile ? 'end' : 'top'}
      open={open}
      onOpenChange={(e) => {
        if (!e.open) {
          onClose();
        }
      }}
    >
      <Portal>
        <Drawer.Backdrop />

        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>
                <Heading as="span" display="block" size="xs">
                  More from sznm.dev
                </Heading>
              </Drawer.Title>
            </Drawer.Header>

            <Drawer.Body>
              {status === 'loading' && <Spinner />}
              {status === 'error' && (
                <Text fontSize="sm">Could not load the list right now.</Text>
              )}
              {apps
                .filter((app) => app.name !== APP_NAME)
                .map(({ name, icon, url, description }) => (
                  <Link
                    key={name}
                    href={url}
                    _hover={{ textDecoration: 'none' }}
                  >
                    <Flex
                      marginY={4}
                      alignItems="center"
                      padding={2}
                      borderRadius={12}
                      _hover={{
                        backgroundColor: {
                          _light: 'gray.200',
                          _dark: 'gray.600',
                        },
                      }}
                    >
                      <Box width={12} flexShrink={0}>
                        {icon && <Image src={icon} width={12} alt="" />}
                      </Box>
                      <Box marginLeft={4}>
                        <Heading size="sm" fontFamily="body">
                          {name}
                        </Heading>
                        {description && (
                          <Text fontSize="xs">{description}</Text>
                        )}
                      </Box>
                    </Flex>
                  </Link>
                ))}
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

export default AppMenuDrawer;
