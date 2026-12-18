import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Card} from '@astryxdesign/core/Card';
import {Overlay} from '@astryxdesign/core/Overlay';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';
import {useEffect, useRef, useState} from 'react';
import {
  ABOUT,
  EXPERTISE,
  HERO,
  HIGHLIGHTS,
  LINKS,
  PERSON,
  QUICK_FACTS,
  ROLES,
  ROUTES,
} from '../data/site';
import {Rich, SectionTitle} from './shared';

type OpenContact = (topic?: string) => void;

// Structural widths: the masthead's reading column and the portrait figure.
// The figure keeps a figure's proportions and drops below the text on narrow
// screens, where it never grows past a comfortable size.
const MASTHEAD_TEXT = 620;
const FIGURE_WIDTH = 'clamp(240px, 26vw, 360px)';
const ASIDE_WIDTH = 'clamp(260px, 26vw, 340px)';
// The audience label in "Where to start"; links wrap under it on phones.
const ROUTE_LABEL_WIDTH = '16.5rem';

const PROFILES = [
  {label: 'Google Scholar', href: LINKS.scholar},
  {label: 'LinkedIn', href: LINKS.linkedin},
  {label: 'GitHub', href: LINKS.github},
];

/** A run-in label at the start of a paragraph, as in "Abstract" or "Keywords". */
function RunIn({children}: {children: string}) {
  return (
    <Text type="inherit" color="primary" weight="semibold">
      {children}
      {'\u2002'}
    </Text>
  );
}

const ROLE_ID = 'portrait-role';
const ROLE_HOLD_MS = 2600;
// After this many passes the label rests on the first role, so it does not
// move beside the reader for the whole visit.
const ROLE_PASSES = 3;

/**
 * The label on the portrait: "an AI engineer", "an ML consultant" and so on.
 * It pauses while the pointer is on the photo, and stays on the first role
 * for anyone who prefers reduced motion. Screen readers get the whole list
 * once instead of a changing word.
 */
function useRole() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const steps = useRef(0);

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (steps.current >= ROLES.length * ROLE_PASSES) return;
    const timer = window.setTimeout(() => {
      steps.current += 1;
      setIndex(current => (current + 1) % ROLES.length);
    }, ROLE_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [index, isPaused]);

  useEffect(() => {
    if (steps.current === 0) return;
    document.getElementById(ROLE_ID)?.animate(
      [
        {opacity: 0, transform: 'translateY(0.25em)'},
        {opacity: 1, transform: 'none'},
      ],
      {duration: 320, easing: 'cubic-bezier(0.2, 0, 0, 1)'},
    );
  }, [index]);

  return {role: ROLES[index], setIsPaused};
}

function Portrait() {
  const {role, setIsPaused} = useRole();
  return (
    <VStack as="figure" gap={2} width={FIGURE_WIDTH}>
      <Overlay
        scrim={false}
        position="bottom"
        align="start"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        content={
          <Card padding={2} elevation="low" aria-hidden>
            <Text id={ROLE_ID} type="large" color="secondary" display="block">
              {role.article}{' '}
              <Text type="inherit" color="accent">
                {role.text}
              </Text>
            </Text>
          </Card>
        }>
        <AspectRatio ratio={4 / 5} fit="cover">
          <img
            src={PERSON.portrait.src}
            srcSet={PERSON.portrait.srcSet}
            sizes="(max-width: 760px) 240px, 360px"
            alt={PERSON.portrait.alt}
            width={960}
            height={1200}
            fetchPriority="high"
            decoding="async"
          />
        </AspectRatio>
      </Overlay>
      <figcaption>
        <Text type="supporting" color="secondary">
          <Text type="inherit" color="primary" weight="semibold">
            Fig. 1
          </Text>
          {'\u2002'}The author
          <VisuallyHidden>
            {', '}
            {ROLES.map(item => item.text).join(', ')}
          </VisuallyHidden>
        </Text>
      </figcaption>
    </VStack>
  );
}

/** The page opens like the title block of a paper. */
export function Hero({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={8} paddingBlockStart={10} paddingBlockEnd={8}>
      <HStack gap={10} vAlign="start" wrap="wrap">
        <StackItem size="fill">
          <VStack gap={6} maxWidth={MASTHEAD_TEXT}>
            <Heading level={1} type="display-1" textWrap="balance">
              {PERSON.identity}
            </Heading>

            <VStack gap={1}>
              <Text type="large" color="primary">
                {PERSON.name}
                <sup>1,2</sup>
              </Text>
              <VStack gap={0}>
                {HERO.affiliations.map(affiliation => (
                  <Text key={affiliation.mark} type="supporting" color="secondary">
                    <sup>{affiliation.mark}</sup> {affiliation.name}
                  </Text>
                ))}
              </VStack>
            </VStack>

            <Text type="large" as="p" display="block" textWrap="pretty">
              <RunIn>Abstract</RunIn>
              {HERO.abstract}
            </Text>

            <VStack as="nav" gap={3} aria-label="Where to start">
              <Text weight="semibold">Where to start</Text>
              <VStack as="ul" gap={3}>
                {ROUTES.map(route => (
                  <HStack as="li" key={route.href} gap={1} vAlign="start" wrap="wrap">
                    <StackItem>
                      <VStack width={ROUTE_LABEL_WIDTH}>
                        <Text color="secondary">{route.who}</Text>
                      </VStack>
                    </StackItem>
                    <Link href={route.href} hasUnderline>
                      {route.what}
                    </Link>
                  </HStack>
                ))}
              </VStack>
            </VStack>

            <HStack gap={3} wrap="wrap" vAlign="center">
              <Button label="Get in touch" variant="primary" size="lg" onClick={() => onContact()} />
              <Button
                label="Résumé (PDF)"
                size="lg"
                href={PERSON.resume}
                target="_blank"
                rel="noopener"
              />
            </HStack>

            <HStack gap={4} wrap="wrap" vAlign="center">
              {PROFILES.map(profile => (
                <Link
                  key={profile.label}
                  href={profile.href}
                  isExternalLink
                  type="supporting"
                  color="secondary">
                  {profile.label}
                </Link>
              ))}
              <Link href={`mailto:${PERSON.email}`} type="supporting" color="secondary">
                {PERSON.email}
              </Link>
            </HStack>
          </VStack>
        </StackItem>

        <Portrait />
      </HStack>
    </VStack>
  );
}

export function About({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={8}>
      <SectionTitle id="about" number={1} title="About" />

      <HStack gap={10} vAlign="start" wrap="wrap">
        <StackItem size="fill">
          <VStack gap={5} maxWidth={MASTHEAD_TEXT}>
            {ABOUT.map((paragraph, i) => (
              <Text key={i} type="large" as="p" display="block" textWrap="pretty">
                <Rich segments={paragraph} />
              </Text>
            ))}
          </VStack>
        </StackItem>

        <VStack as="aside" gap={6} width={ASIDE_WIDTH} aria-label="Highlights and current position">
          <VStack gap={3}>
            <Heading level={3}>Highlights</Heading>
            <VStack as="ul" gap={3}>
              {HIGHLIGHTS.map(item => (
                <HStack as="li" key={item} gap={2} vAlign="start">
                  <Text color="accent" aria-hidden>
                    –
                  </Text>
                  <Text textWrap="pretty">{item}</Text>
                </HStack>
              ))}
            </VStack>
          </VStack>
          <VStack gap={2}>
            <Heading level={3}>Keywords</Heading>
            <Text color="secondary" textWrap="pretty">
              {EXPERTISE.join('; ')}
            </Text>
          </VStack>
          <VStack gap={3}>
            {QUICK_FACTS.map(fact => (
              <VStack key={fact.label} gap={1}>
                <Divider />
                <Text type="supporting" color="secondary">
                  {fact.label}
                </Text>
                <Text textWrap="pretty">{fact.value}</Text>
              </VStack>
            ))}
          </VStack>
          <HStack>
            <Button label="Share an e-coffee" onClick={() => onContact('Just a conversation')} />
          </HStack>
        </VStack>
      </HStack>
    </VStack>
  );
}
