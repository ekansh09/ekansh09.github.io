import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';

import {Theme} from '@astryxdesign/core/theme';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Layout, LayoutContent, VStack, HStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {themes, defaultThemeSlug} from '../astryx-themes';
import {LINKS} from '../data/site';

export default function NotFound() {
  return (
    <Theme theme={themes[defaultThemeSlug]}>
      <AppShell height="auto" variant="surface">
        <Layout
          height="auto"
          contentWidth={640}
          content={
            <LayoutContent padding={6}>
              <VStack gap={5} paddingBlock={10} minHeight="min(calc(100svh - 4rem), 40rem)" vAlign="center">
                <Text type="label" color="accent" weight="semibold">
                  404
                </Text>
                <Heading level={1} type="display-2">This page is not here</Heading>
                <Text type="large" color="secondary" as="p" display="block">
                  The link may be from an older version of the site.
                </Text>
                <HStack gap={2} wrap="wrap">
                  <Button label="Go to the homepage" variant="primary" href="/" />
                  <Button label="Publications on Google Scholar" href={LINKS.scholar} />
                </HStack>
              </VStack>
            </LayoutContent>
          }
        />
      </AppShell>
    </Theme>
  );
}
