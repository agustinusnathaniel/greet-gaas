'use client';

import {
  Box,
  Button,
  createListCollection,
  Grid,
  Heading,
  Image,
  Link,
  Select,
  Text,
  Textarea,
  useDisclosure,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from 'lib/api/client';
import { occasionOptions } from 'lib/components/GreetingsTemplates/types';
import ControlledInput from 'lib/components/shared/form/ControlledInput';
import FormControlWrapper from 'lib/components/shared/form/FormControlWrapper';
import ModalWrapper from 'lib/components/shared/ModalWrapper';
import { Toaster, toaster } from 'lib/components/ui/toaster';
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
  items: occasionOptions,
  groupBy: ({ group }) => group,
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
    try {
      const { token } = await api
        .post('/api/encrypt', { json: values })
        .json<{ token: string }>();
      setGeneratedUrl(`/greetings?g=${token}`);
      onOpen();
    } catch {
      toaster.create({
        description: 'Failed to generate greeting link. Please try again.',
        type: 'error',
        closable: true,
      });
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
                    <Select.ValueText placeholder="what's the occasion?" />
                  </Select.Trigger>
                  <Select.IndicatorGroup>
                    <Select.Indicator />
                  </Select.IndicatorGroup>
                </Select.Control>
                <Select.Positioner>
                  <Select.Content>
                    {occasionCollection.group().map(([group, items]) => (
                      <Select.ItemGroup key={group}>
                        <Select.ItemGroupLabel>{group}</Select.ItemGroupLabel>
                        {items.map((item) => (
                          <Select.Item item={item} key={item.value}>
                            <Select.ItemText>{item.label}</Select.ItemText>
                            <Select.ItemIndicator />
                          </Select.Item>
                        ))}
                      </Select.ItemGroup>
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
          placeholder="who do you want to send it to?"
        />

        <FormControlWrapper
          label="Custom Message"
          errorText={errors.customMessage?.message}
        >
          <Textarea
            {...register('customMessage')}
            size="lg"
            rows={3}
            placeholder="any custom message?"
          />
        </FormControlWrapper>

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
          header="Nice!"
          body={
            <Grid gap={4}>
              {/* A phone held sideways has no room for it above the buttons. */}
              <Box
                textAlign="center"
                css={{ '@media (max-height: 520px)': { display: 'none' } }}
              >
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
