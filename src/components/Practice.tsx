import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {
  CONSULTING,
  EDUCATION,
  EXPERIENCE,
  LINKS,
  NAV,
  PERSON,
  type TimelineEntry,
} from '../data/site';
import {SectionTitle} from './shared';

// Structural width of an affiliation logo tile.
const LOGO_SIZE = 44;
// Logos are drawn for white, so their tile keeps a light ground (a theme
// token) in both colour modes; no Astryx prop sets a picture's backdrop.
const logoTile = {background: 'var(--color-logo-tile)', padding: 'var(--spacing-1)'};

function Logo({src, alt}: {src: string; alt: string}) {
  return (
    <VStack width={LOGO_SIZE}>
      <AspectRatio ratio={1} fit="contain" style={logoTile}>
        <img src={src} alt={alt} width={LOGO_SIZE} height={LOGO_SIZE} loading="lazy" decoding="async" />
      </AspectRatio>
    </VStack>
  );
}

type OpenContact = (topic?: string) => void;

export function Consulting({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={8}>
      <SectionTitle id="consulting" number={4} title="Consulting" lead={CONSULTING.intro} />
      <Grid columns={{minWidth: 300, max: 2, repeat: 'fit'}} columnGap={10} rowGap={6}>
        {CONSULTING.services.map(service => (
          <VStack key={service.title} gap={1}>
            <Text weight="semibold">{service.title}</Text>
            <Text color="secondary" as="p" display="block" textWrap="pretty">
              {service.body}
            </Text>
          </VStack>
        ))}
      </Grid>
      <HStack gap={4} vAlign="center" wrap="wrap">
        <Button label="Discuss a project" variant="primary" onClick={() => onContact()} />
        <Text type="supporting" color="secondary">
          Available for selected projects
        </Text>
      </HStack>
    </VStack>
  );
}

function Timeline({title, entries}: {title: string; entries: TimelineEntry[]}) {
  return (
    <VStack gap={5}>
      <Heading level={3}>{title}</Heading>
      <VStack as="ol" gap={6} aria-label={title}>
        {entries.map(entry => (
          <HStack as="li" key={entry.org + entry.role} gap={4} vAlign="start">
            <StackItem>
              <Logo src={entry.logo.src} alt={entry.logo.alt} />
            </StackItem>
            <StackItem size="fill">
              <VStack gap={0.5}>
                <HStack gap={3} hAlign="between" vAlign="start" wrap="wrap">
                  <Text weight="semibold">{entry.org}</Text>
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    {entry.period}
                  </Text>
                </HStack>
                <Text color="secondary">{entry.role}</Text>
                {entry.detail && (
                  <Text type="supporting" color="secondary" textWrap="pretty">
                    {entry.detail}
                  </Text>
                )}
              </VStack>
            </StackItem>
          </HStack>
        ))}
      </VStack>
    </VStack>
  );
}

export function Background() {
  return (
    <VStack gap={8}>
      <SectionTitle
        id="background"
        number={5}
        title="Background"
        action={
          <Link href={PERSON.resume} target="_blank" rel="noopener" weight="medium">
            Full résumé (PDF)
          </Link>
        }
      />
      <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} columnGap={10} rowGap={10}>
        <Timeline title="Education" entries={EDUCATION} />
        <Timeline title="Experience and teaching" entries={EXPERIENCE} />
      </Grid>
    </VStack>
  );
}

/** Closes the page the way a paper does: with a line for correspondence. */
export function SiteFooter({onContact}: {onContact: OpenContact}) {
  const year = new Date().getFullYear();
  return (
    <VStack as="footer" gap={6} paddingBlockStart={4}>
      <Divider />
      <HStack gap={8} hAlign="between" vAlign="start" wrap="wrap">
        <VStack gap={2} maxWidth={560}>
          <Text type="large" as="p" display="block" textWrap="pretty">
            <Text type="inherit" weight="semibold">
              Correspondence
            </Text>
            {'\u2002'}
            <Link href={`mailto:${PERSON.email}`} type="inherit">{PERSON.email}</Link>, or use the{' '}
            <Link href="#" type="inherit" onClick={event => {
              event.preventDefault();
              onContact();
            }}>
              contact form
            </Link>
            . I reply to every message.
          </Text>
        </VStack>
        <HStack gap={4} wrap="wrap" as="nav" aria-label="Elsewhere">
          <Link href={LINKS.scholar} isExternalLink type="supporting" color="secondary">
            Google Scholar
          </Link>
          <Link href={LINKS.linkedin} isExternalLink type="supporting" color="secondary">
            LinkedIn
          </Link>
          <Link href={LINKS.github} isExternalLink type="supporting" color="secondary">
            GitHub
          </Link>
        </HStack>
      </HStack>
      <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap">
        <Text type="supporting" color="secondary">
          © {year} {PERSON.name}
        </Text>
        <HStack gap={4} wrap="wrap" as="nav" aria-label="Page">
          {NAV.map(item => (
            <Link key={item.id} href={`#${item.id}`} type="supporting" color="secondary">
              {item.label}
            </Link>
          ))}
          <Link href="/pages/snake.html" type="supporting" color="secondary">
            Snake
          </Link>
          <Link href="#top" type="supporting" color="secondary">
            Back to top
          </Link>
        </HStack>
      </HStack>
    </VStack>
  );
}
