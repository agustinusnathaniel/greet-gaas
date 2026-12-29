import {
  Box,
  Button,
  createListCollection,
  Grid,
  Heading,
  Image,
  Link,
  Select,
  Spinner,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from 'lib/api/client';
import {
  occasions,
  occasionsText,
} from 'lib/components/GreetingsTemplates/types';
import ControlledInput from 'lib/components/shared/form/ControlledInput';
import FormControlWrapper from 'lib/components/shared/form/FormControlWrapper';
import ModalWrapper from 'lib/components/shared/ModalWrapper';
import { Toaster, toaster } from 'lib/components/ui/toaster';
import Meta from 'lib/layout/Meta';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import type { CreateFormType } from './models';
import { createFormRequestScheme } from './models';

const initialValues: Partial<CreateFormType> = {
  name: '',
  customMessage: '',
  from: '',
};

const occasionCollection = createListCollection({
  items: occasions.map((value, index) => ({
    label: occasionsText[index] ?? value,
    value,
  })),
});

const Create = () => {
  const { open, onOpen, onClose } = useDisclosure();

  const [generatedUrl, setGeneratedUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const {
    control,
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateFormType>({
    defaultValues: initialValues,
    mode: 'onChange',
    resolver: zodResolver(createFormRequestScheme),
  });

  const generateLink = async (values: CreateFormType) => {
    setLoading(true);
    onOpen();
    try {
      const { token } = await api
        .post('/api/encrypt', { json: values })
        .json<{ token: string }>();
      setGeneratedUrl(`/greetings/enc/${values.occasion}?g=${token}`);
    } catch {
      toaster.create({
        description: 'Failed to generate greeting link. Please try again.',
        type: 'error',
        closable: true,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${generatedUrl}`,
      );
      toaster.create({
        description: 'Link Copied! Now you just have to share it!',
        type: 'success',
        closable: true,
      });
    } catch {
      toaster.create({
        description: 'Could not copy the link. Use Preview and copy it there.',
        type: 'error',
        closable: true,
      });
    }
  };

  const handleRoutePreview = () => {
    window.open(generatedUrl, '_blank');
  };

  return (
    <Grid asChild gap={6}>
      <form noValidate onSubmit={handleSubmit(generateLink)}>
        <Meta title="Create a Greeting" path="/create" />
        <Heading letterSpacing={1} size="3xl">
          Create a Greeting
        </Heading>

        <FormControlWrapper
          isRequired
          label="Occasion"
          errorText={errors.occasion?.message}
        >
          <Controller
            control={control}
            name="occasion"
            render={({ field }) => (
              <Select.Root
                collection={occasionCollection}
                size="lg"
                width="full"
                name={field.name}
                value={field.value ? [field.value] : []}
                onValueChange={(details) => field.onChange(details.value[0])}
              >
                <Select.HiddenSelect />
                <Select.Control>
                  <Select.Trigger borderRadius={24}>
                    <Select.ValueText
                      placeholder="what's the occasion?"
                      style={{ textTransform: 'capitalize' }}
                    />
                  </Select.Trigger>
                  <Select.IndicatorGroup>
                    <Select.Indicator />
                  </Select.IndicatorGroup>
                </Select.Control>
                <Select.Positioner>
                  <Select.Content>
                    {occasionCollection.items.map((item) => (
                      <Select.Item item={item} key={item.value}>
                        <Select.ItemText
                          style={{ textTransform: 'capitalize' }}
                        >
                          {item.label}
                        </Select.ItemText>
                        <Select.ItemIndicator />
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Positioner>
              </Select.Root>
            )}
          />
        </FormControlWrapper>

        <ControlledInput
          {...register('name')}
          errorText={errors.name?.message}
          isRequired
          label="Name"
          placeholder="who do you want to sent it for?"
        />

        <ControlledInput
          {...register('customMessage')}
          label="Custom Message"
          placeholder="any custom message?"
          errorText={errors.customMessage?.message}
        />

        <ControlledInput
          {...register('from')}
          label="From"
          placeholder="wanna include your name as a sender?"
          errorText={errors.from?.message}
        />

        <Button type="submit" loading={loading} colorPalette="green">
          Generate!
        </Button>

        <ModalWrapper
          open={open}
          onClose={onClose}
          size="xs"
          header={loading ? 'Please Wait...' : 'Nice!'}
          body={
            loading ? (
              <Spinner size="lg" />
            ) : (
              <Grid gap={4}>
                <Box textAlign="center">
                  <Image
                    src="/Online friends-pana.svg"
                    alt="illustration"
                    height={120}
                    marginX="auto"
                  />
                  <Link
                    fontSize="xs"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://storyset.com/"
                  >
                    Illustration by Freepik Storyset
                  </Link>
                </Box>

                <Text>Here is the greeting page generated:</Text>

                <Button onClick={handleCopyLink} colorPalette="teal">
                  Copy Link
                </Button>

                <Button onClick={handleRoutePreview} colorPalette="yellow">
                  Preview
                </Button>
              </Grid>
            )
          }
          footer={
            <Button onClick={onClose} variant="subtle" colorPalette="gray">
              Back
            </Button>
          }
        />
        <Toaster />
      </form>
    </Grid>
  );
};

export default Create;
