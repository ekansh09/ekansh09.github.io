import {useRef} from 'react';
import {m} from 'motion/react';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Token} from '@astryxdesign/core/Token';
import {Card} from '@astryxdesign/core/Card';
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
import {EASE_OUT, Lift, MotionItem, MotionRow, MotionStack, Reveal, useEntrance} from './motion';

// Structural widths for the publication thumbnail and the date column.
// The thumbnail scales from 84px on phones to 168px on wide screens.
const THUMB_WIDTH = 'clamp(84px, 22vw, 168px)';
const DATE_WIDTH = 72;

// Hovering a publication zooms its picture a little inside its frame.
const zoom = {
  rest: {scale: 1},
  hover: {scale: 1.06, transition: {duration: 0.5, ease: EASE_OUT}},
};

function PublicationImage({pub, sizes, eager}: {pub: Publication; sizes: string; eager?: boolean}) {
  const base = `/images/projects/${pub.image.name}`;
  return (
    <m.img
      variants={zoom}
      src={`${base}-480.webp`}
      srcSet={[320, 480, 640, 960].map(w => `${base}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      alt={pub.image.alt}
      width={480}
      height={360}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
    />
  );
}

function PublicationLinks({pub}: {pub: Publication}) {
  return (
    <HStack gap={4} wrap="wrap">
      {pub.links.map(link => (
        <Link key={link.label} href={link.href} isExternalLink weight="medium" type="supporting">
          {link.label}
        </Link>
      ))}
    </HStack>
  );
}

function FeaturedPublication({pub}: {pub: Publication}) {
  return (
    <MotionStack as="article" initial="rest" animate="rest" whileHover="hover">
      <Card padding={3} elevation="low">
        <Grid columns={{minWidth: 300, max: 2, repeat: 'fit'}} gap={6} align="center">
          <AspectRatio ratio={4 / 3} fit="cover">
            <PublicationImage pub={pub} sizes="(max-width: 760px) 92vw, 540px" />
          </AspectRatio>
          <VStack gap={3} paddingBlock={2} paddingInlineEnd={3}>
            <HStack gap={2} vAlign="center" wrap="wrap">
              <Token label="Featured" color="purple" size="sm" />
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {pub.venue} · {pub.year}
              </Text>
            </HStack>
            <Heading level={3} type="display-3" textWrap="balance">
              {pub.title}
            </Heading>
            <Authors authors={pub.authors} />
            <PublicationLinks pub={pub} />
          </VStack>
        </Grid>
      </Card>
    </MotionStack>
  );
}

function PublicationRow({pub}: {pub: Publication}) {
  return (
    <MotionRow gap={4} vAlign="start" as="article" initial="rest" animate="rest" whileHover="hover">
      <StackItem>
        <VStack width={THUMB_WIDTH}>
          <AspectRatio ratio={4 / 3} fit="cover">
            <PublicationImage pub={pub} sizes="(max-width: 760px) 84px, 168px" />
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
          <PublicationLinks pub={pub} />
        </VStack>
      </StackItem>
    </MotionRow>
  );
}

export function Research() {
  const [featured, ...rest] = PUBLICATIONS;
  return (
    <VStack gap={10}>
      <Reveal>
        <SectionTitle
          id="research"
          eyebrow="Research"
          title="Reading tissue and genes together"
          lead="My work sits where pathology images, spatial gene expression and machine learning meet: models that see what a pathologist sees, and measure what they cannot."
        />
      </Reveal>

      <Grid columns={{minWidth: 260, max: 3, repeat: 'fit'}} gap={4}>
        {RESEARCH_THEMES.map((theme, i) => (
          <Reveal key={theme.title} delay={i * 0.08}>
            <Lift>
              <Card padding={6} height="100%">
                <VStack gap={3}>
                  <Text type="display-3" color="accent" hasTabularNumbers>
                    {String(i + 1).padStart(2, '0')}
                  </Text>
                  <Heading level={3}>{theme.title}</Heading>
                  <Text color="secondary" as="p" display="block" textWrap="pretty">
                    {theme.body}
                  </Text>
                </VStack>
              </Card>
            </Lift>
          </Reveal>
        ))}
      </Grid>

      <VStack gap={6}>
        <Reveal>
          <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
            <Heading level={3} type="display-3">
              Selected publications
            </Heading>
            <Link href={LINKS.scholar} isExternalLink weight="medium">
              All publications on Google Scholar
            </Link>
          </HStack>
        </Reveal>
        {featured && (
          <Reveal>
            <FeaturedPublication pub={featured} />
          </Reveal>
        )}
        <VStack gap={5} paddingBlockStart={2}>
          {rest.map((pub, i) => (
            <Fragment key={pub.title}>
              {i > 0 && <Divider />}
              <Reveal delay={0.04}>
                <PublicationRow pub={pub} />
              </Reveal>
            </Fragment>
          ))}
        </VStack>
      </VStack>
    </VStack>
  );
}

// The timeline's node and rail are drawn shapes; no Astryx prop paints one,
// so their few structural declarations stay inline.
const nodeStyle = {
  width: 'var(--spacing-3)',
  height: 'var(--spacing-3)',
  borderRadius: 'var(--radius-full)',
  background: 'var(--color-accent)',
  boxShadow: '0 0 0 var(--spacing-1) color-mix(in oklab, var(--color-accent) 18%, transparent)',
} as const;
const railStyle = {
  width: 2,
  background: 'var(--color-border)',
  transformOrigin: '50% 0',
} as const;

function NewsEntry({item, isLast}: {item: (typeof NEWS)[number]; isLast: boolean}) {
  const ref = useRef<HTMLElement>(null);
  const {shown} = useEntrance(ref, '0px 0px -15% 0px');
  const transition = shown ? {duration: 0.6, ease: EASE_OUT} : {duration: 0};
  return (
    <HStack ref={ref} gap={4} vAlign="stretch">
      <VStack width={12} hAlign="center" gap={2} paddingBlockStart={1}>
        <MotionStack
          style={nodeStyle}
          initial={false}
          animate={shown ? {scale: 1, opacity: 1} : {scale: 0.2, opacity: 0}}
          transition={transition}
        />
        {!isLast && (
          <MotionItem
            size="fill"
            style={railStyle}
            initial={false}
            animate={{scaleY: shown ? 1 : 0}}
            transition={shown ? {duration: 0.9, ease: EASE_OUT, delay: 0.15} : {duration: 0}}
          />
        )}
      </VStack>
      <StackItem size="fill">
        <MotionStack
          gap={2}
          paddingBlockEnd={isLast ? 0 : 8}
          initial={false}
          animate={shown ? {opacity: 1, x: 0} : {opacity: 0, x: 16}}
          transition={shown ? {...transition, delay: 0.08} : transition}>
          <HStack gap={3} vAlign="center" wrap="wrap">
            <Text type="supporting" color="accent" weight="semibold" hasTabularNumbers>
              <time dateTime={item.date}>{item.label}</time>
            </Text>
            <Token label={item.kind} size="sm" />
          </HStack>
          <Text as="p" display="block" textWrap="pretty">
            <Rich segments={item.text} />
          </Text>
        </MotionStack>
      </StackItem>
    </HStack>
  );
}

export function News() {
  return (
    <VStack gap={8}>
      <Reveal>
        <SectionTitle
          id="news"
          eyebrow="News"
          title="Recent milestones"
          lead="Awards, publications, talks and community work."
        />
      </Reveal>
      <VStack as="ol" aria-label="Recent milestones">
        {NEWS.map((item, i) => (
          <VStack as="li" key={item.date + item.kind}>
            <NewsEntry item={item} isLast={i === NEWS.length - 1} />
          </VStack>
        ))}
      </VStack>
      <Reveal>
        <Collapsible
          defaultIsOpen={false}
          trigger={<Text weight="semibold">Earlier updates, 2022 to 2025</Text>}>
          <VStack gap={6}>
            {NEWS_ARCHIVE.map(block => (
              <VStack key={block.year} gap={2}>
                <Heading level={3}>{block.year}</Heading>
                <VStack as="ul" gap={3} aria-label={`Updates from ${block.year}`}>
                  {block.items.map((item, i) => (
                    <HStack as="li" key={i} gap={4} vAlign="start">
                      <VStack width={DATE_WIDTH}>
                        <Text type="supporting" color="secondary">
                          {item.when}
                        </Text>
                      </VStack>
                      <StackItem size="fill">
                        <Text as="p" display="block" textWrap="pretty">
                          <Rich segments={item.text} />
                        </Text>
                      </StackItem>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
            ))}
          </VStack>
        </Collapsible>
      </Reveal>
    </VStack>
  );
}
