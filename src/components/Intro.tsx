import {Grid} from '@astryxdesign/core/Grid';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Token} from '@astryxdesign/core/Token';
import {Card} from '@astryxdesign/core/Card';
import {Icon} from '@astryxdesign/core/Icon';
import {
  ArrowDownTrayIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import {ABOUT, EXPERTISE, HERO, LINKS, PERSON} from '../data/site';
import {Rich, SectionTitle} from './shared';

type OpenContact = (topic?: string) => void;

export function Hero({onContact}: {onContact: OpenContact}) {
  return (
    <Grid columns={{minWidth: 340, max: 2, repeat: 'fit'}} gap={10} align="center">
      <VStack gap={6}>
        <VStack gap={4}>
          <Text type="label" color="accent" weight="semibold">
            {HERO.eyebrow}
          </Text>
          <Heading level={1} type="display-2" textWrap="balance">
            {HERO.headline}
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
          <Link href={LINKS.scholar} isExternalLink weight="medium">
            Google Scholar
          </Link>
          <Link href={LINKS.linkedin} isExternalLink weight="medium">
            LinkedIn
          </Link>
          <Link href={LINKS.github} isExternalLink weight="medium">
            GitHub
          </Link>
          <Link href={`mailto:${PERSON.email}`} weight="medium">
            Email
          </Link>
        </HStack>

        <VStack gap={4}>
          <Divider />
          <Grid columns={{minWidth: 150, max: 3, repeat: 'fit'}} gap={4}>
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
        </VStack>
      </VStack>

      <VStack gap={3} maxWidth={480}>
        <AspectRatio ratio={4 / 5} fit="cover">
          <img
            src={PERSON.portrait.src}
            srcSet={PERSON.portrait.srcSet}
            sizes="(max-width: 760px) 92vw, 480px"
            alt={PERSON.portrait.alt}
            width={960}
            height={1200}
            fetchPriority="high"
          />
        </AspectRatio>
        <HStack gap={1} vAlign="center">
          <Icon icon={MapPinIcon} size="sm" color="secondary" />
          <Text type="supporting" color="secondary">
            {PERSON.location}
          </Text>
        </HStack>
      </VStack>
    </Grid>
  );
}

export function About({onContact}: {onContact: OpenContact}) {
  return (
    <VStack gap={6}>
      <SectionTitle id="about" eyebrow="About" title="Research rigour, engineering pragmatism" />
      <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={10}>
        <VStack gap={4}>
          {ABOUT.map((paragraph, i) => (
            <Text key={i} as="p" display="block" textWrap="pretty">
              <Rich segments={paragraph} />
            </Text>
          ))}
        </VStack>
        <VStack gap={6}>
          <VStack gap={3}>
            <Text type="label" weight="semibold">
              Expertise
            </Text>
            <HStack gap={2} wrap="wrap">
              {EXPERTISE.map(area => (
                <Token key={area} label={area} size="lg" />
              ))}
            </HStack>
          </VStack>
          <Card variant="muted" padding={5}>
            <VStack gap={3}>
              <Heading level={3}>Open conversations</Heading>
              <Text color="secondary" as="p" display="block">
                No agenda needed. If you are working on something in cancer
                biology, medical imaging or applied AI, I am happy to talk it
                through over a virtual coffee.
              </Text>
              <HStack>
                <Button
                  label="Share an e-coffee"
                  onClick={() => onContact('Just a conversation')}
                />
              </HStack>
            </VStack>
          </Card>
        </VStack>
      </Grid>
    </VStack>
  );
}
