import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Icon} from '@astryxdesign/core/Icon';
import {useRef} from 'react';
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BeakerIcon,
  ChatBubbleBottomCenterTextIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketSquareIcon,
  EnvelopeIcon,
  EyeIcon,
  LightBulbIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import {
  CONSULTING,
  EDUCATION,
  EXPERIENCE,
  LINKS,
  NAV,
  PERSON,
  PROCESS,
  type TimelineEntry,
} from '../data/site';
import {SectionTitle} from './shared';
import {EASE_OUT, Lift, MotionStack, Reveal, useEntrance} from './motion';
import {TissueCanvas} from './TissueCanvas';
import {Card} from '@astryxdesign/core/Card';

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

// A step's progress line is a drawn shape; its structural declarations stay
// inline because no Astryx prop paints one.
const stepLine = {
  height: 2,
  background: 'var(--color-accent)',
  transformOrigin: '0 50%',
} as const;

function ProcessStep({step, index}: {step: (typeof PROCESS)[number]; index: number}) {
  const ref = useRef<HTMLElement>(null);
  const {shown} = useEntrance(ref);
  const delay = index * 0.14;
  return (
    <VStack ref={ref} gap={3}>
      <MotionStack
        style={stepLine}
        initial={false}
        animate={{scaleX: shown ? 1 : 0}}
        transition={shown ? {duration: 0.8, ease: EASE_OUT, delay} : {duration: 0}}
      />
      <MotionStack
        gap={2}
        initial={false}
        animate={shown ? {opacity: 1, y: 0} : {opacity: 0, y: 16}}
        transition={shown ? {duration: 0.6, ease: EASE_OUT, delay: delay + 0.1} : {duration: 0}}>
        <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
          Step {String(index + 1).padStart(2, '0')}
        </Text>
        <Heading level={4}>{step.title}</Heading>
        <Text color="secondary" as="p" display="block" textWrap="pretty">
          {step.body}
        </Text>
      </MotionStack>
    </VStack>
  );
}

export function Consulting({onContact}: {onContact: OpenContact}) {
  return (
    <Section variant="muted" paddingBlock={10} paddingInline={6}>
      <VStack gap={10}>
        <Reveal>
          <SectionTitle
            id="consulting"
            eyebrow="Consulting · available for selected projects"
            title="Applied AI, built with research-grade care"
            lead={CONSULTING.intro}
          />
        </Reveal>
        <Grid columns={{minWidth: 230, max: 3, repeat: 'fill'}} gap={4}>
          {CONSULTING.services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
              <Lift>
                <Card padding={6} height="100%">
                  <VStack gap={3}>
                    <Icon icon={SERVICE_ICONS[i % SERVICE_ICONS.length]} size="lg" color="accent" />
                    <Heading level={3}>{service.title}</Heading>
                    <Text color="secondary" as="p" display="block" textWrap="pretty">
                      {service.body}
                    </Text>
                  </VStack>
                </Card>
              </Lift>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <Lift>
              <Card padding={6} variant="purple" height="100%">
                <VStack gap={3} hAlign="start">
                  <Icon icon={SparklesIcon} size="lg" color="accent" />
                  <Heading level={3}>Something else in mind?</Heading>
                  <Text color="secondary" as="p" display="block" textWrap="pretty">
                    Tell me about the problem. If I am not the right person, I
                    will say so and point you to someone who is.
                  </Text>
                  <Button
                    label="Discuss a project"
                    variant="primary"
                    icon={<Icon icon={ArrowRightIcon} size="sm" />}
                    onClick={() => onContact()}
                  />
                </VStack>
              </Card>
            </Lift>
          </Reveal>
        </Grid>
        <VStack gap={6}>
          <Reveal>
            <Heading level={3} type="display-3">
              How an engagement runs
            </Heading>
          </Reveal>
          <Grid columns={{minWidth: 200, max: 4, repeat: 'fit'}} gap={6}>
            {PROCESS.map((step, i) => (
              <ProcessStep key={step.title} step={step} index={i} />
            ))}
          </Grid>
        </VStack>
      </VStack>
    </Section>
  );
}

function Timeline({title, entries}: {title: string; entries: TimelineEntry[]}) {
  return (
    <VStack gap={4}>
      <Heading level={3}>{title}</Heading>
      <VStack as="ol" gap={5} aria-label={title}>
        {entries.map((entry, i) => (
          <VStack as="li" key={entry.org + entry.role} gap={5}>
            {i > 0 && <Divider />}
            <HStack gap={4} vAlign="start">
              <Logo src={entry.logo.src} alt={entry.logo.alt} />
              <StackItem size="fill">
                <VStack gap={0.5}>
                  <Text weight="semibold">{entry.org}</Text>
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
              </StackItem>
            </HStack>
          </VStack>
        ))}
      </VStack>
    </VStack>
  );
}

export function Background() {
  return (
    <VStack gap={8}>
      <Reveal>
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
              icon={<Icon icon={ArrowDownTrayIcon} size="sm" />}
            />
          }
        />
      </Reveal>
      <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={10}>
        <Reveal>
          <Timeline title="Education" entries={EDUCATION} />
        </Reveal>
        <Reveal delay={0.08}>
          <Timeline title="Experience and teaching" entries={EXPERIENCE} />
        </Reveal>
      </Grid>
    </VStack>
  );
}

export function ClosingCall({onContact, mode}: {onContact: OpenContact; mode: string}) {
  return (
    <Reveal>
      <Card padding={3} elevation="low">
        <Grid columns={{minWidth: 300, max: 2, repeat: 'fit'}} gap={6} align="center">
          <VStack gap={5} padding={5}>
            <Text type="label" color="accent" weight="semibold">
              Let’s talk
            </Text>
            <Heading level={2} type="display-3" textWrap="balance">
              Working on something where AI meets biology, or AI that has to work?
            </Heading>
            <Text type="large" color="secondary" as="p" display="block" textWrap="pretty">
              Research collaborations, consulting or a talk: I reply to every message.
            </Text>
            <HStack gap={2} wrap="wrap">
              <Button
                label="Get in touch"
                variant="primary"
                size="lg"
                icon={<Icon icon={ChatBubbleLeftRightIcon} size="sm" />}
                onClick={() => onContact()}
              />
              <Button
                label="Email me"
                size="lg"
                href={`mailto:${PERSON.email}`}
                icon={<Icon icon={EnvelopeIcon} size="sm" />}
              />
            </HStack>
          </VStack>
          <AspectRatio ratio={4 / 3} fit="cover">
            <TissueCanvas
              mode={mode}
              density={0.8}
              hasLens={false}
              label="Animated illustration of stained tissue cells drifting slowly"
            />
          </AspectRatio>
        </Grid>
      </Card>
    </Reveal>
  );
}

const FOOTER_GROUPS = [
  {
    title: 'On this page',
    links: NAV.map(item => ({label: item.label, href: `#${item.id}`, isExternal: false})),
  },
  {
    title: 'Elsewhere',
    links: [
      {label: 'Google Scholar', href: LINKS.scholar, isExternal: true},
      {label: 'LinkedIn', href: LINKS.linkedin, isExternal: true},
      {label: 'GitHub', href: LINKS.github, isExternal: true},
    ],
  },
  {
    title: 'More',
    links: [
      {label: 'Résumé (PDF)', href: PERSON.resume, isExternal: false},
      {label: 'Email', href: `mailto:${PERSON.email}`, isExternal: false},
      {label: 'Play snake', href: '/pages/snake.html', isExternal: false},
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'});
  };
  return (
    <VStack gap={8} as="footer">
      <Divider />
      <Grid columns={{minWidth: 160, max: 4, repeat: 'fit'}} gap={8}>
        <VStack gap={2}>
          <Text weight="semibold" type="large">
            {PERSON.name}
          </Text>
          <Text type="supporting" color="secondary" textWrap="pretty">
            {PERSON.identity}. {PERSON.location}.
          </Text>
        </VStack>
        {FOOTER_GROUPS.map(group => (
          <VStack key={group.title} gap={3} as="nav" aria-label={group.title}>
            <Text type="label" weight="semibold" color="secondary">
              {group.title}
            </Text>
            <VStack gap={2}>
              {group.links.map(link => (
                <Link
                  key={link.label}
                  href={link.href}
                  isExternalLink={link.isExternal}
                  type="supporting"
                  color="primary">
                  {link.label}
                </Link>
              ))}
            </VStack>
          </VStack>
        ))}
      </Grid>
      <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap">
        <Text type="supporting" color="secondary">
          © {year} {PERSON.name}
        </Text>
        <Button
          label="Back to top"
          variant="ghost"
          size="sm"
          icon={<Icon icon={ArrowUpIcon} size="sm" />}
          onClick={toTop}
        />
      </HStack>
    </VStack>
  );
}
