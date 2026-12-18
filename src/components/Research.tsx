import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {useEffect, useRef} from 'react';
import {
  LINKS,
  NEWS,
  NEWS_ARCHIVE,
  PUBLICATIONS,
  RESEARCH_THEMES,
  type Publication,
} from '../data/site';
import {Authors, Rich, SectionTitle} from './shared';
import {prefersReducedMotion, useFollowedItem, usePinnedStep} from './scroll';

// Structural widths: the reference number, the small publication picture and
// the date column of the news list.
const REF_NUMBER_WIDTH = 32;
const THUMB_WIDTH = 'clamp(48px, 12vw, 72px)';
// News rows wrap on phones, so the date then sits above its entry.
const DATE_WIDTH = 104;
const NEWS_TEXT_WIDTH = 'min(100%, 720px)';

// Responsive contract for Selected publications (wired in layouts/Base.astro):
//   >=1024 wide and >=740 tall: the section pins below the header and the
//           page scrolls through the papers one at a time. The current paper
//           is in full ink with its picture in colour, the others are grey,
//           and a large plate beside the list shows the current paper's organ.
//   otherwise: a plain list; the paper nearest the reading line is the
//           current one, with the same grey and colour treatment.
const PIN_QUERY = '(min-width: 1024px) and (min-height: 740px)';
const PLATE_WIDTH = 'clamp(300px, 30vw, 400px)';
const TRACK_ID = 'publications-track';
const STAGE_ID = 'publications-stage';
const LIST_ID = 'publication-list';
const PLATE_IMAGE_ID = 'plate-image';

function Reference({pub, index, isActive}: {pub: Publication; index: number; isActive: boolean}) {
  const base = `/images/projects/${pub.image.name}`;
  const tone = isActive ? 'primary' : 'secondary';
  return (
    <HStack as="li" gap={4} vAlign="start" aria-current={isActive ? 'true' : undefined}>
      <StackItem>
        <VStack width={REF_NUMBER_WIDTH} paddingBlockStart={0.5}>
          <Text color={isActive ? 'accent' : 'secondary'} weight={isActive ? 'semibold' : 'normal'} hasTabularNumbers>
            [{index + 1}]
          </Text>
        </VStack>
      </StackItem>
      <StackItem size="fill">
        <VStack gap={1.5}>
          <Text type="large" color={tone} textWrap="pretty">
            {pub.title}
          </Text>
          <Authors authors={pub.authors} isMuted={!isActive} />
          <HStack gap={4} wrap="wrap" vAlign="center">
            <Text type="supporting" color={tone} hasTabularNumbers>
              <Text type="inherit" weight="semibold">
                {pub.venue}
              </Text>
              {'\u2002'}
              {pub.year}
            </Text>
            {pub.links.map(link => (
              <Link
                key={link.label}
                href={link.href}
                isExternalLink
                weight="medium"
                type="supporting"
                color={isActive ? 'accent' : 'secondary'}>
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
              data-tone={isActive ? 'colour' : 'grey'}
            />
          </AspectRatio>
        </VStack>
      </StackItem>
    </HStack>
  );
}

/**
 * The large figure beside the publication list on wide screens: it shows the
 * organ each paper studies, changing as the reader moves down the list, like
 * the plates of an anatomy atlas.
 */
function Plate({index}: {index: number}) {
  const pub = PUBLICATIONS[index];
  const isFirst = useRef(true);

  // Fetch every plate once, so a change never shows an empty frame.
  useEffect(() => {
    PUBLICATIONS.forEach(item => {
      const image = new Image();
      image.src = `/images/projects/${item.image.name}-640.webp`;
    });
  }, []);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    document.getElementById(PLATE_IMAGE_ID)?.animate(
      [
        {opacity: 0, transform: 'translateY(16px) scale(0.96)'},
        {opacity: 1, transform: 'none'},
      ],
      {duration: 480, easing: 'cubic-bezier(0.2, 0, 0, 1)'},
    );
  }, [index]);

  return (
    <VStack as="figure" id="research-plate" gap={3} width={PLATE_WIDTH}>
      <AspectRatio ratio={1} fit="contain">
        <img
          id={PLATE_IMAGE_ID}
          src={`/images/projects/${pub.image.name}-640.webp`}
          alt={pub.image.alt}
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
        />
      </AspectRatio>
      <figcaption>
        <Text type="supporting" color="secondary">
          <Text type="inherit" color="primary" weight="semibold">
            Fig. 2
          </Text>
          {'\u2002'}
          {pub.image.subject}, studied in{' '}
          <Text type="inherit" color="accent" weight="semibold" hasTabularNumbers>
            [{index + 1}]
          </Text>
        </Text>
      </figcaption>
    </VStack>
  );
}

export function Research() {
  const isPinned = useMediaQuery(PIN_QUERY);
  const step = usePinnedStep(TRACK_ID, STAGE_ID, PUBLICATIONS.length, isPinned);
  const followed = useFollowedItem(LIST_ID, !isPinned);
  const current = isPinned ? step : followed;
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

      <VStack id={TRACK_ID}>
        <VStack id={STAGE_ID} gap={5} vAlign="center">
          <HStack gap={3} hAlign="between" vAlign="end" wrap="wrap">
            <Heading level={3}>Selected publications</Heading>
            <Link href={LINKS.scholar} isExternalLink weight="medium" type="supporting">
              Full list on Google Scholar
            </Link>
          </HStack>
          <HStack gap={10} vAlign="center">
            <StackItem size="fill">
              <VStack as="ol" id={LIST_ID} gap={5} maxWidth={760} aria-label="Selected publications">
                {PUBLICATIONS.map((pub, i) => (
                  <Reference key={pub.title} pub={pub} index={i} isActive={i === current} />
                ))}
              </VStack>
            </StackItem>
            <Plate index={current} />
          </HStack>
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
