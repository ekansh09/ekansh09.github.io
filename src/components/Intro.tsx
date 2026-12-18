import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {
  ABOUT,
  EXPERTISE,
  HERO,
  HIGHLIGHTS,
  LINKS,
  PERSON,
  QUICK_FACTS,
} from '../data/site';
import {Rich, SectionTitle} from './shared';

type OpenContact = (topic?: string) => void;

// Structural widths: the masthead's reading column and the portrait figure.
// The figure keeps a figure's proportions and drops below the text on narrow
// screens, where it never grows past a comfortable size.
const MASTHEAD_TEXT = 620;
const FIGURE_WIDTH = 'clamp(240px, 26vw, 360px)';
const ASIDE_WIDTH = 'clamp(260px, 26vw, 340px)';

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

/** The page opens like the title block of a paper. */
export function Hero({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={8} paddingBlockStart={10} paddingBlockEnd={8}>
      <HStack gap={10} vAlign="start" wrap="wrap">
        <StackItem size="fill">
          <VStack gap={6} maxWidth={MASTHEAD_TEXT}>
            <Heading level={1} type="display-2" textWrap="balance">
              {HERO.title}
            </Heading>

            <VStack gap={1}>
              <Text type="large" color="primary">
                {PERSON.name}
                <sup>1,2</sup>
                <Text type="inherit" color="secondary">
                  {'\u2003'}
                  {PERSON.identity}
                </Text>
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

            <Text as="p" display="block" color="secondary" textWrap="pretty">
              <RunIn>Keywords</RunIn>
              {EXPERTISE.join('; ')}
            </Text>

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

        <VStack as="figure" gap={2} width={FIGURE_WIDTH}>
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
          <figcaption>
            <Text type="supporting" color="secondary">
              <Text type="inherit" color="primary" weight="semibold">
                Fig. 1
              </Text>
              {'\u2002'}The author
            </Text>
          </figcaption>
        </VStack>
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
