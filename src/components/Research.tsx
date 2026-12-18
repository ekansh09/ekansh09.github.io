import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {useClickableContainer, useMediaQuery} from '@astryxdesign/core/hooks';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';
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
import {prefersReducedMotion, useFollowedItem, usePanelStep} from './scroll';

// Structural widths: the reference number, the small publication picture and
// the date column of the news list.
const REF_NUMBER_WIDTH = 32;
const THUMB_WIDTH = 'clamp(48px, 12vw, 72px)';
// News rows wrap on phones, so the date then sits above its entry.
const DATE_WIDTH = 104;
const NEWS_TEXT_WIDTH = 'min(100%, 720px)';

// Responsive contract for Selected publications (wired in layouts/Base.astro):
// the list scrolls with the page. The current paper is in full ink with its
// picture in colour, the others grey.
//   >=1024 wide and >=740 tall: a panel beside the list tells the current
//           paper in plain words and stays in view while the list scrolls;
//           the papers take equal turns in it as the page moves.
//   otherwise: the current paper is the one at the reading line, and each
//           paper's plain-words summary folds open under it.
const PANEL_QUERY = '(min-width: 1024px) and (min-height: 740px)';
const SUMMARY_ID = 'paper-summary';
const SUMMARY_WIDTH = 'clamp(320px, 32vw, 420px)';
// On shorter or narrower windows the panel sets the fact smaller and closer,
// so the whole summary stays on screen at 1024×740.
const ROOMY_QUERY = '(min-width: 1280px) and (min-height: 860px)';
const LIST_ID = 'publication-list';

function Reference({
  pub,
  index,
  isActive,
  onSelect,
}: {
  pub: Publication;
  index: number;
  isActive: boolean;
  // Where the plain-words panel is shown, a click anywhere on the paper (bar
  // its links) shows that paper in it.
  onSelect?: () => void;
}) {
  const base = `/images/projects/${pub.image.name}`;
  const tone = isActive ? 'primary' : 'secondary';
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const clickable = useClickableContainer({containerRef, interactiveRef: buttonRef, onClick: onSelect, disabled: !onSelect});
  return (
    <HStack
      as="li"
      ref={containerRef}
      gap={4}
      vAlign="start"
      aria-current={isActive ? 'true' : undefined}
      onClick={onSelect ? clickable.onClick : undefined}
      onMouseUp={onSelect ? clickable.onMouseUp : undefined}
      onPointerDown={onSelect ? clickable.onPointerDown : undefined}>
      {onSelect && (
        <VisuallyHidden>
          <button ref={buttonRef} type="button" onClick={onSelect}>
            Show paper [{index + 1}] in plain words
          </button>
        </VisuallyHidden>
      )}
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

const SUMMARY_PART = 'summary-part';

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
 * A fact that shows why the problem matters, then the problem, what was done
 * and what was found, rising in one after another when the paper changes.
 */
function PlainWords({index}: {index: number}) {
  const pub = PUBLICATIONS[index];
  const isFirst = useRef(true);
  const isRoomy = useMediaQuery(ROOMY_QUERY);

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
    <VStack as="aside" id={SUMMARY_ID} gap={isRoomy ? 6 : 4} width={SUMMARY_WIDTH} aria-label={`Paper [${index + 1}] in plain words`}>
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
        <Text type={isRoomy ? 'display-2' : 'display-3'} color="accent" hasTabularNumbers>
          {pub.summary.figure.value}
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
  const hasPanel = useMediaQuery(PANEL_QUERY);
  const {step: panelStep, showStep} = usePanelStep(SUMMARY_ID, PUBLICATIONS.length, hasPanel);
  const followed = useFollowedItem(LIST_ID, !hasPanel);
  const current = hasPanel ? panelStep : followed;
  return (
    <VStack gap={10}>
      <SectionTitle
        id="research"
        number={3}
        title="Research"
        lead="My work sits where pathology images, spatial gene expression and machine learning meet: models that see what a pathologist sees, and measure what they cannot."
      />

      <Grid columns={{minWidth: 240, max: 3, repeat: 'fit'}} gap={8}>
        {RESEARCH_THEMES.map((theme, i) => (
          <VStack key={theme.title} gap={2}>
            <Heading level={3} textWrap="balance">
              <Text type="inherit" color="accent" hasTabularNumbers>
                3.{i + 1}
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

      <VStack gap={5}>
        <HStack gap={4} vAlign="end" wrap="wrap">
          <Heading level={3}>Selected publications</Heading>
          <Link href={LINKS.scholar} isExternalLink weight="medium" type="supporting">
            Full list on Google Scholar
          </Link>
        </HStack>
        <HStack gap={10} vAlign="start">
          <StackItem size="fill">
            <VStack as="ol" id={LIST_ID} gap={10} maxWidth={760} aria-label="Selected publications">
              {PUBLICATIONS.map((pub, i) => (
                <Reference
                  key={pub.title}
                  pub={pub}
                  index={i}
                  isActive={i === current}
                  onSelect={hasPanel ? () => showStep(i) : undefined}
                />
              ))}
            </VStack>
          </StackItem>
          <PlainWords index={current} />
        </HStack>
      </VStack>
    </VStack>
  );
}

export function News() {
  return (
    <VStack gap={8}>
      <SectionTitle id="news" number={4} title="News" />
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
