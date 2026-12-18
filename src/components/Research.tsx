import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {
  LINKS,
  NEWS,
  NEWS_ARCHIVE,
  PUBLICATIONS,
  RESEARCH_THEMES,
  type Publication,
} from '../data/site';
import {Authors, Rich, SectionTitle} from './shared';

// Structural widths: the reference number, the small publication picture and
// the date column of the news list.
const REF_NUMBER_WIDTH = 32;
const THUMB_WIDTH = 'clamp(48px, 12vw, 72px)';
// News rows wrap on phones, so the date then sits above its entry.
const DATE_WIDTH = 104;
const NEWS_TEXT_WIDTH = 'min(100%, 720px)';

function Reference({pub, index}: {pub: Publication; index: number}) {
  const base = `/images/projects/${pub.image.name}`;
  return (
    <HStack as="li" gap={4} vAlign="start">
      <StackItem>
        <VStack width={REF_NUMBER_WIDTH} paddingBlockStart={0.5}>
          <Text color="secondary" hasTabularNumbers>
            [{index + 1}]
          </Text>
        </VStack>
      </StackItem>
      <StackItem size="fill">
        <VStack gap={1.5}>
          <Text type="large" color="primary" textWrap="pretty">
            {pub.title}
          </Text>
          <Authors authors={pub.authors} />
          <HStack gap={4} wrap="wrap" vAlign="center">
            <Text type="supporting" color="primary" hasTabularNumbers>
              <Text type="inherit" weight="semibold">
                {pub.venue}
              </Text>
              {'\u2002'}
              {pub.year}
            </Text>
            {pub.links.map(link => (
              <Link key={link.label} href={link.href} isExternalLink weight="medium" type="supporting">
                {link.label}
              </Link>
            ))}
          </HStack>
        </VStack>
      </StackItem>
      <StackItem>
        <VStack width={THUMB_WIDTH}>
          <AspectRatio ratio={1} fit="cover">
            <img
              src={`${base}-320.webp`}
              alt={pub.image.alt}
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
            />
          </AspectRatio>
        </VStack>
      </StackItem>
    </HStack>
  );
}

export function Research() {
  return (
    <VStack gap={10}>
      <SectionTitle
        id="research"
        number={2}
        title="Research"
        lead="My work sits where pathology images, spatial gene expression and machine learning meet: models that see what a pathologist sees, and measure what they cannot."
      />

      <Grid columns={{minWidth: 240, max: 3, repeat: 'fit'}} gap={8}>
        {RESEARCH_THEMES.map((theme, i) => (
          <VStack key={theme.title} gap={2}>
            <Heading level={3} textWrap="balance">
              <Text type="inherit" color="accent" hasTabularNumbers>
                2.{i + 1}
              </Text>
              {'\u2002'}
              {theme.title}
            </Heading>
            <Text color="secondary" as="p" display="block" textWrap="pretty">
              {theme.body}
            </Text>
          </VStack>
        ))}
      </Grid>

      <VStack gap={6}>
        <HStack gap={3} hAlign="between" vAlign="end" wrap="wrap">
          <Heading level={3}>Selected publications</Heading>
          <Link href={LINKS.scholar} isExternalLink weight="medium" type="supporting">
            Full list on Google Scholar
          </Link>
        </HStack>
        <VStack as="ol" gap={8} maxWidth={920} aria-label="Selected publications">
          {PUBLICATIONS.map((pub, i) => (
            <Reference key={pub.title} pub={pub} index={i} />
          ))}
        </VStack>
      </VStack>
    </VStack>
  );
}

export function News() {
  return (
    <VStack gap={8}>
      <SectionTitle id="news" number={3} title="News" />
      <VStack as="ol" gap={5} aria-label="Recent news">
        {NEWS.map(item => (
          <HStack as="li" key={item.date + item.kind} gap={2} vAlign="start" wrap="wrap">
            <StackItem>
              <VStack width={DATE_WIDTH} paddingBlockStart={0.5}>
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  <time dateTime={item.date}>{item.label}</time>
                </Text>
              </VStack>
            </StackItem>
            <VStack gap={0.5} width={NEWS_TEXT_WIDTH}>
              <Text as="p" display="block" textWrap="pretty">
                <Rich segments={item.text} />
              </Text>
              <Text type="supporting" color="secondary">
                {item.kind}
              </Text>
            </VStack>
          </HStack>
        ))}
      </VStack>
      <Collapsible
        defaultIsOpen={false}
        trigger={<Text weight="medium">Earlier news, 2022 to 2025</Text>}>
        <VStack gap={6} paddingBlockStart={2}>
          {NEWS_ARCHIVE.map(block => (
            <VStack key={block.year} gap={3}>
              <Heading level={3}>{block.year}</Heading>
              <VStack as="ul" gap={3} aria-label={`News from ${block.year}`}>
                {block.items.map((item, i) => (
                  <HStack as="li" key={i} gap={2} vAlign="start" wrap="wrap">
                    <StackItem>
                      <VStack width={DATE_WIDTH}>
                        <Text type="supporting" color="secondary">
                          {item.when}
                        </Text>
                      </VStack>
                    </StackItem>
                    <VStack width={NEWS_TEXT_WIDTH}>
                      <Text as="p" display="block" textWrap="pretty">
                        <Rich segments={item.text} />
                      </Text>
                    </VStack>
                  </HStack>
                ))}
              </VStack>
            </VStack>
          ))}
        </VStack>
      </Collapsible>
    </VStack>
  );
}
