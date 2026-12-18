import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Token} from '@astryxdesign/core/Token';
import {List, ListItem} from '@astryxdesign/core/List';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Fragment} from 'react';
import {
  LINKS,
  NEWS,
  NEWS_ARCHIVE,
  PUBLICATIONS,
  RESEARCH_THEMES,
  type Publication,
} from '../data/site';
import {Authors, Rich, SectionTitle} from './shared';

// Structural widths for the publication thumbnail and the date column.
// The thumbnail scales from 84px on phones to 168px on wide screens.
const THUMB_WIDTH = 'clamp(84px, 22vw, 168px)';
const DATE_WIDTH = 72;

function PublicationRow({pub}: {pub: Publication}) {
  const base = `/images/projects/${pub.image.name}`;
  return (
    <HStack gap={4} vAlign="start" as="article">
      <StackItem>
        <VStack width={THUMB_WIDTH}>
          <AspectRatio ratio={4 / 3} fit="cover">
            <img
              src={`${base}-480.webp`}
              srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w`}
              sizes="(max-width: 760px) 84px, 168px"
              alt={pub.image.alt}
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
            />
          </AspectRatio>
        </VStack>
      </StackItem>
      <StackItem size="fill">
        <VStack gap={2}>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <Token label={pub.venue} color="purple" size="sm" />
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {pub.year}
            </Text>
          </HStack>
          <Heading level={3} textWrap="pretty">
            {pub.title}
          </Heading>
          <Authors authors={pub.authors} />
          <HStack gap={4} wrap="wrap">
            {pub.links.map(link => (
              <Link key={link.label} href={link.href} isExternalLink weight="medium" type="supporting">
                {link.label}
              </Link>
            ))}
          </HStack>
        </VStack>
      </StackItem>
    </HStack>
  );
}

export function Research() {
  return (
    <VStack gap={8}>
      <SectionTitle
        id="research"
        eyebrow="Research"
        title="Reading tissue and genes together"
        lead="My work sits where pathology images, spatial gene expression and machine learning meet: models that see what a pathologist sees, and measure what they cannot."
      />

      <Grid columns={{minWidth: 260, max: 3, repeat: 'fit'}} gap={6}>
        {RESEARCH_THEMES.map((theme, i) => (
          <VStack key={theme.title} gap={2}>
            <Text type="label" color="accent" hasTabularNumbers>
              {String(i + 1).padStart(2, '0')}
            </Text>
            <Heading level={3}>{theme.title}</Heading>
            <Text color="secondary" as="p" display="block" textWrap="pretty">
              {theme.body}
            </Text>
          </VStack>
        ))}
      </Grid>

      <VStack gap={5}>
        <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
          <Heading level={3}>Selected publications</Heading>
          <Link href={LINKS.scholar} isExternalLink weight="medium">
            All publications on Google Scholar
          </Link>
        </HStack>
        <VStack gap={5}>
          {PUBLICATIONS.map((pub, i) => (
            <Fragment key={pub.title}>
              {i > 0 && <Divider />}
              <PublicationRow pub={pub} />
            </Fragment>
          ))}
        </VStack>
      </VStack>
    </VStack>
  );
}

export function News() {
  return (
    <VStack gap={6}>
      <SectionTitle
        id="news"
        eyebrow="News"
        title="Recent milestones"
        lead="Awards, publications, talks and community work."
      />
      <List hasDividers edge="flush" density="spacious">
        {NEWS.map(item => (
          <ListItem
            key={item.date + item.kind}
            align="first-line"
            startContent={
              <StackItem>
                <VStack width={DATE_WIDTH}>
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    <time dateTime={item.date}>{item.label}</time>
                  </Text>
                </VStack>
              </StackItem>
            }
            label={
              <Text as="p" display="block" textWrap="pretty">
                <Rich segments={item.text} />
              </Text>
            }
            endContent={<Token label={item.kind} size="sm" />}
          />
        ))}
      </List>
      <Collapsible
        defaultIsOpen={false}
        trigger={
          <Text weight="semibold">Earlier updates, 2022 to 2025</Text>
        }>
        <VStack gap={6}>
          {NEWS_ARCHIVE.map(block => (
            <VStack key={block.year} gap={2}>
              <Heading level={4}>{block.year}</Heading>
              <List hasDividers edge="flush" density="compact">
                {block.items.map((item, i) => (
                  <ListItem
                    key={i}
                    align="first-line"
                    startContent={
                      <StackItem>
                        <VStack width={DATE_WIDTH}>
                          <Text type="supporting" color="secondary">
                            {item.when}
                          </Text>
                        </VStack>
                      </StackItem>
                    }
                    label={
                      <Text as="p" display="block" textWrap="pretty">
                        <Rich segments={item.text} />
                      </Text>
                    }
                  />
                ))}
              </List>
            </VStack>
          ))}
        </VStack>
      </Collapsible>
    </VStack>
  );
}
