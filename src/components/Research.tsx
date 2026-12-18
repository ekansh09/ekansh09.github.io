import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {useEffect, useRef, useState} from 'react';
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
//           and a panel beside the list tells the current paper in plain words.
//   otherwise: a plain list; the paper nearest the reading line is the
//           current one, with the same grey and colour treatment, and each
//           paper's plain-words summary folds open under it.
const PIN_QUERY = '(min-width: 1024px) and (min-height: 740px)';
const SUMMARY_WIDTH = 'clamp(320px, 32vw, 420px)';
const TRACK_ID = 'publications-track';
const STAGE_ID = 'publications-stage';
const LIST_ID = 'publication-list';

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
          <VStack id={`pub-plain-${index + 1}`} paddingBlockStart={1}>
            <Collapsible defaultIsOpen={false} trigger={<Text type="supporting" weight="medium">In plain words</Text>}>
              <VStack gap={4} paddingBlockStart={2}>
                <Text type="supporting" color="secondary" textWrap="pretty">
                  <Text type="inherit" color="accent" weight="semibold">
                    {pub.summary.figure.value}
                  </Text>{' '}
                  {pub.summary.figure.label}
                </Text>
                <SummaryParts pub={pub} />
              </VStack>
            </Collapsible>
          </VStack>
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

const FIGURE_COUNT_MS = 700;
const SUMMARY_PART = 'summary-part';

/** The headline figure counts up to its value when a paper becomes current. */
function useCountUp(value: string, key: number) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    // Only plain figures count ("83.52%", "547", "106×"); ranges stay as written.
    const match = /^(\d+(?:\.\d+)?)(\D*)$/.exec(value);
    if (!match || prefersReducedMotion()) {
      setShown(value);
      return;
    }
    const target = parseFloat(match[1]);
    const decimals = match[1].split('.')[1]?.length ?? 0;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / FIGURE_COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(`${(target * eased).toFixed(decimals)}${match[2]}`);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, key]);
  return shown;
}

function SummaryParts({pub}: {pub: Publication}) {
  const parts = [
    {label: 'The problem', text: pub.summary.problem},
    {label: 'What we did', text: pub.summary.approach},
    {label: 'What we found', text: pub.summary.result},
  ];
  return (
    <VStack gap={4}>
      {parts.map((part, i) => (
        <VStack key={part.label} gap={1} id={`${SUMMARY_PART}-${i + 1}`}>
          <Text type="supporting" weight="semibold" color="accent">
            {part.label}
          </Text>
          <Text textWrap="pretty" as="p" display="block">
            {part.text}
          </Text>
        </VStack>
      ))}
    </VStack>
  );
}

/**
 * Beside the pinned list on wide screens: the current paper in plain words.
 * Its headline figure counts up and the three parts rise in one after another
 * each time the reader moves to the next paper.
 */
function PlainWords({index}: {index: number}) {
  const pub = PUBLICATIONS[index];
  const figure = useCountUp(pub.summary.figure.value, index);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    ['summary-figure', ...[1, 2, 3].map(n => `${SUMMARY_PART}-${n}`)].forEach((id, i) => {
      document.getElementById(id)?.animate(
        [
          {opacity: 0, transform: 'translateY(10px)'},
          {opacity: 1, transform: 'none'},
        ],
        {duration: 420, delay: i * 70, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'backwards'},
      );
    });
  }, [index]);

  return (
    <VStack as="aside" id="paper-summary" gap={6} width={SUMMARY_WIDTH} aria-label={`Paper [${index + 1}] in plain words`}>
      <Text type="supporting" color="secondary">
        <Text type="inherit" color="primary" weight="semibold">
          In plain words
        </Text>
        {'\u2002'}
        <Text type="inherit" color="accent" weight="semibold" hasTabularNumbers>
          [{index + 1}]
        </Text>
        {'\u2002'}
        {pub.image.subject}
      </Text>
      <VStack gap={1} id="summary-figure">
        <Text type="display-2" color="accent" hasTabularNumbers>
          {figure}
        </Text>
        <Text color="secondary" textWrap="pretty">
          {pub.summary.figure.label}
        </Text>
      </VStack>
      <Divider />
      <SummaryParts pub={pub} />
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
          <HStack gap={4} vAlign="end" wrap="wrap">
            <Heading level={3}>Selected publications</Heading>
            <Link href={LINKS.scholar} isExternalLink weight="medium" type="supporting">
              Full list on Google Scholar
            </Link>
          </HStack>
          <HStack gap={10} vAlign="start">
            <StackItem size="fill">
              <VStack as="ol" id={LIST_ID} gap={5} maxWidth={760} aria-label="Selected publications">
                {PUBLICATIONS.map((pub, i) => (
                  <Reference key={pub.title} pub={pub} index={i} isActive={i === current} />
                ))}
              </VStack>
            </StackItem>
            <PlainWords index={current} />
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
