import type {ReactNode} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {PERSON, type Segment} from '../data/site';

/** Prose with inline links, from the segment arrays in data/site.ts. */
export function Rich({segments}: {segments: Segment[]}) {
  return (
    <>
      {segments.map((segment, i) =>
        typeof segment === 'string' ? (
          segment
        ) : (
          <Link key={i} href={segment.href} isExternalLink hasUnderline>
            {segment.text}
          </Link>
        ),
      )}
    </>
  );
}

/** Author list with the site owner's name emphasised. */
export function Authors({authors}: {authors: string}) {
  const parts = authors.split(PERSON.name);
  return (
    <Text type="supporting" color="secondary">
      {parts.map((part, i) => (
        <Text key={i} type="inherit" color="inherit">
          {part}
          {i < parts.length - 1 && (
            <Text type="inherit" color="primary" weight="semibold">
              {PERSON.name}
            </Text>
          )}
        </Text>
      ))}
    </Text>
  );
}

/** Section opener: small accent eyebrow, serif heading, optional lead text. */
export function SectionTitle({
  id,
  eyebrow,
  title,
  lead,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <HStack gap={4} vAlign="end" hAlign="between" wrap="wrap">
      <VStack gap={2} maxWidth={720}>
        <Text type="label" color="accent" weight="semibold">
          {eyebrow}
        </Text>
        <Heading level={2} type="display-3" id={id} textWrap="balance">
          {title}
        </Heading>
        {lead && (
          <Text type="large" color="secondary" as="p" display="block" textWrap="pretty">
            {lead}
          </Text>
        )}
      </VStack>
      {action}
    </HStack>
  );
}
