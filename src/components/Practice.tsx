import {Grid} from '@astryxdesign/core/Grid';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Icon} from '@astryxdesign/core/Icon';
import {List, ListItem} from '@astryxdesign/core/List';
import {
  BeakerIcon,
  ChatBubbleBottomCenterTextIcon,
  CodeBracketSquareIcon,
  EyeIcon,
  LightBulbIcon,
} from '@heroicons/react/24/outline';
import {
  CONSULTING,
  EDUCATION,
  EXPERIENCE,
  LINKS,
  PERSON,
  type TimelineEntry,
} from '../data/site';
import {SectionTitle} from './shared';

// Structural width of an affiliation logo tile.
const LOGO_SIZE = 52;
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

const SERVICE_ICONS = [
  LightBulbIcon,
  ChatBubbleBottomCenterTextIcon,
  EyeIcon,
  BeakerIcon,
  CodeBracketSquareIcon,
];

export function Consulting({onContact}: {onContact: OpenContact}) {
  return (
    <Section variant="muted" padding={8}>
      <VStack gap={8}>
        <SectionTitle
          id="consulting"
          eyebrow="Consulting · available for selected projects"
          title="Applied AI, built with research-grade care"
          lead={CONSULTING.intro}
          action={
            <Button
              label="Discuss a project"
              variant="primary"
              size="lg"
              onClick={() => onContact()}
            />
          }
        />
        <Grid columns={{minWidth: 180, max: 5, repeat: 'fit'}} gap={6}>
          {CONSULTING.services.map((service, i) => (
            <VStack key={service.title} gap={2}>
              <Icon icon={SERVICE_ICONS[i % SERVICE_ICONS.length]} size="lg" color="accent" />
              <Heading level={3}>{service.title}</Heading>
              <Text color="secondary" as="p" display="block" textWrap="pretty">
                {service.body}
              </Text>
            </VStack>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}

function Timeline({title, entries}: {title: string; entries: TimelineEntry[]}) {
  return (
    <VStack gap={3}>
      <Heading level={3}>{title}</Heading>
      <List hasDividers edge="flush" density="spacious">
        {entries.map(entry => (
          <ListItem
            key={entry.org + entry.role}
            align="start"
            startContent={<Logo src={entry.logo.src} alt={entry.logo.alt} />}
            label={
              <Text weight="semibold" as="p" display="block">
                {entry.org}
              </Text>
            }
            description={
              <VStack gap={0.5}>
                <Text color="secondary">{entry.role}</Text>
                {entry.detail && (
                  <Text type="supporting" color="secondary">
                    {entry.detail}
                  </Text>
                )}
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  {entry.period}
                </Text>
              </VStack>
            }
          />
        ))}
      </List>
    </VStack>
  );
}

export function Background() {
  return (
    <VStack gap={6}>
      <SectionTitle
        id="background"
        eyebrow="Background"
        title="Education and experience"
        action={
          <Button
            label="Download résumé"
            href={PERSON.resume}
            target="_blank"
            rel="noopener"
          />
        }
      />
      <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={10}>
        <Timeline title="Education" entries={EDUCATION} />
        <Timeline title="Experience and teaching" entries={EXPERIENCE} />
      </Grid>
    </VStack>
  );
}

export function ClosingCall({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={4} hAlign="center">
      <Heading level={2} justify="center" textWrap="balance">
        Working on something where AI meets biology, or AI that has to work?
      </Heading>
      <Text type="large" color="secondary" justify="center" as="p" display="block">
        I reply to every message.
      </Text>
      <HStack gap={2} wrap="wrap" hAlign="center">
        <Button label="Get in touch" variant="primary" size="lg" onClick={() => onContact()} />
        <Button label="Email me" size="lg" href={`mailto:${PERSON.email}`} />
      </HStack>
    </VStack>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <VStack gap={4}>
      <Divider />
      <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap">
        <Text type="supporting" color="secondary">
          © {year} {PERSON.name} · {PERSON.identity}
        </Text>
        <HStack gap={4} wrap="wrap">
          <Link href={LINKS.scholar} isExternalLink type="supporting" color="secondary">
            Scholar
          </Link>
          <Link href={LINKS.linkedin} isExternalLink type="supporting" color="secondary">
            LinkedIn
          </Link>
          <Link href={LINKS.github} isExternalLink type="supporting" color="secondary">
            GitHub
          </Link>
          <Link href="/pages/snake.html" type="supporting" color="secondary">
            Play snake
          </Link>
        </HStack>
      </HStack>
    </VStack>
  );
}
