import {Grid} from '@astryxdesign/core/Grid';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Token} from '@astryxdesign/core/Token';
import {Card} from '@astryxdesign/core/Card';
import {Icon} from '@astryxdesign/core/Icon';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {
  ArrowDownIcon,
  ArrowDownTrayIcon,
  ArrowUpRightIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';
import {
  ABOUT,
  EXPERTISE,
  HERO,
  LINKS,
  PERSON,
  QUICK_FACTS,
} from '../data/site';
import {Rich, SectionTitle} from './shared';
import {Marquee, MotionStack, Reveal, Tilt, useHeroFade} from './motion';
import {TissueCanvas} from './TissueCanvas';

type OpenContact = (topic?: string) => void;

const PROFILES = [
  {label: 'Google Scholar', href: LINKS.scholar},
  {label: 'LinkedIn', href: LINKS.linkedin},
  {label: 'GitHub', href: LINKS.github},
];

/** The hero's signature visual: a live, illustrative segmentation viewer. */
function SpecimenViewer({mode}: {mode: string}) {
  return (
    <Card padding={2} elevation="med">
      <VStack gap={2}>
        <HStack gap={2} hAlign="between" vAlign="center" paddingInline={2} paddingBlockStart={1}>
          <HStack gap={2} vAlign="center">
            <StatusDot variant="accent" label="Live" isPulsing />
            <Text type="supporting" weight="semibold" color="primary">
              Segmentation preview
            </Text>
          </HStack>
          <Text type="supporting" color="secondary" hasTabularNumbers>
            H&amp;E · 40×
          </Text>
        </HStack>
        <AspectRatio ratio={1} fit="cover">
          <TissueCanvas mode={mode} />
        </AspectRatio>
        <HStack paddingInline={2} paddingBlockEnd={1}>
          <Text type="supporting" color="secondary" textWrap="pretty">
            Point at the tissue to outline cells. An illustration of the kind of
            model I build, not patient data.
          </Text>
        </HStack>
      </VStack>
    </Card>
  );
}

export function Hero({onContact, mode}: {onContact: OpenContact; mode: string}) {
  const fade = useHeroFade();
  return (
    <MotionStack
      ref={fade.ref}
      style={fade.style}
      minHeight="min(calc(100svh - 4rem), 60rem)"
      vAlign="center"
      gap={10}
      paddingBlock={8}>
      <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={10} align="center">
        <VStack gap={6}>
          <VStack gap={4}>
            <Text type="label" color="accent" weight="semibold">
              {HERO.eyebrow}
            </Text>
            <Heading level={1} type="display-2" textWrap="balance">
              {HERO.headline}{' '}
              <Text type="inherit" color="secondary">
                {HERO.headlineSecond}
              </Text>
            </Heading>
            <Text type="large" color="secondary" as="p" display="block" textWrap="pretty">
              {HERO.summary}
            </Text>
          </VStack>

          <HStack gap={2} wrap="wrap">
            <Button
              label="Get in touch"
              variant="primary"
              size="lg"
              icon={<Icon icon={ChatBubbleLeftRightIcon} size="sm" />}
              onClick={() => onContact()}
            />
            <Button label="Read the research" size="lg" href="#research" />
            <Button
              label="Résumé (PDF)"
              variant="ghost"
              size="lg"
              href={PERSON.resume}
              target="_blank"
              rel="noopener"
              icon={<Icon icon={ArrowDownTrayIcon} size="sm" />}
            />
          </HStack>

          <HStack gap={4} wrap="wrap" vAlign="center">
            {PROFILES.map(profile => (
              <Link key={profile.label} href={profile.href} isExternalLink weight="medium">
                {profile.label}
              </Link>
            ))}
            <Link href={`mailto:${PERSON.email}`} weight="medium">
              Email
            </Link>
          </HStack>
        </VStack>

        <SpecimenViewer mode={mode} />
      </Grid>

      <VStack gap={5}>
        <Divider />
        <HStack gap={6} hAlign="between" vAlign="center" wrap="wrap">
          <StackItem size="fill">
          <Grid columns={{minWidth: 150, max: 3, repeat: 'fit'}} gap={6}>
            {HERO.facts.map(fact => (
              <VStack key={fact.value} gap={0.5}>
                <Text type="large" weight="semibold">
                  {fact.value}
                </Text>
                <Text type="supporting" color="secondary">
                  {fact.label}
                </Text>
              </VStack>
            ))}
          </Grid>
          </StackItem>
          <Button
            label="Scroll to about"
            tooltip="Scroll to about"
            variant="ghost"
            isIconOnly
            href="#about"
            icon={<Icon icon={ArrowDownIcon} size="sm" />}
          />
        </HStack>
      </VStack>
    </MotionStack>
  );
}

export function About({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={8}>
      <Reveal>
        <SectionTitle id="about" eyebrow="About" title="Research rigour, engineering pragmatism" />
      </Reveal>

      <Grid columns={{minWidth: 300, max: 2, repeat: 'fit'}} gap={10} align="start">
        <Reveal maxWidth={400}>
          <Tilt>
            <AspectRatio ratio={4 / 5} fit="cover">
              <img
                src={PERSON.portrait.src}
                srcSet={PERSON.portrait.srcSet}
                sizes="(max-width: 760px) 92vw, 400px"
                alt={PERSON.portrait.alt}
                width={960}
                height={1200}
                loading="lazy"
                decoding="async"
              />
            </AspectRatio>
          </Tilt>
        </Reveal>

        <Reveal gap={6} delay={0.08}>
          <VStack gap={4}>
            {ABOUT.map((paragraph, i) => (
              <Text key={i} as="p" display="block" textWrap="pretty">
                <Rich segments={paragraph} />
              </Text>
            ))}
          </VStack>
          <Grid columns={{minWidth: 200, max: 2, repeat: 'fit'}} gap={5}>
            {QUICK_FACTS.map(fact => (
              <VStack key={fact.label} gap={1}>
                <Divider />
                <Text type="supporting" color="secondary">
                  {fact.label}
                </Text>
                <Text weight="medium" textWrap="pretty">
                  {fact.value}
                </Text>
              </VStack>
            ))}
          </Grid>
        </Reveal>
      </Grid>

      <Reveal gap={4}>
        <Text type="label" weight="semibold">
          Expertise
        </Text>
        <VStack gap={3}>
          <Marquee
            label="Expertise"
            items={EXPERTISE}
            render={area => <Token label={area} size="lg" />}
          />
          <Marquee
            label="Expertise, continued"
            items={[...EXPERTISE.slice(4), ...EXPERTISE.slice(0, 4)]}
            isDecorative
            render={area => <Token label={area} size="lg" color="purple" />}
            isReversed
            speed={28}
          />
        </VStack>
      </Reveal>

      <Reveal>
        <Card variant="muted" padding={6}>
          <HStack gap={6} hAlign="between" vAlign="center" wrap="wrap">
            <StackItem size="fill">
              <VStack gap={2} maxWidth={620}>
                <Heading level={3}>Open conversations</Heading>
                <Text color="secondary" as="p" display="block" textWrap="pretty">
                  No agenda needed. If you are working on something in cancer
                  biology, medical imaging or applied AI, I am happy to talk it
                  through over a virtual coffee.
                </Text>
              </VStack>
            </StackItem>
            <Button
              label="Share an e-coffee"
              size="lg"
              icon={<Icon icon={ArrowUpRightIcon} size="sm" />}
              onClick={() => onContact('Just a conversation')}
            />
          </HStack>
        </Card>
      </Reveal>
    </VStack>
  );
}
