import { Box, Grid } from '@chakra-ui/react';

import Footer from './Footer';
import Header from './Header';

type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <Grid
      alignItems="center"
      padding="8"
      marginX="auto"
      maxWidth={800}
      minHeight="100svh"
    >
      <Header />
      <Box as="main" marginY={22}>
        {children}
      </Box>
      <Footer />
    </Grid>
  );
};

export default Layout;
