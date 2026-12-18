import type {ReactNode} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {PERSON, type Segment} from '../data/site';

/** Prose with inline links, from the segment arrays in data/site.ts. */
export function Rich({segments}: {segments: Segment[]}) {
  return (
    <>
      {segments.map((segment, i) =>
        typeof segment === 'string' ? (
          segment
        ) : (
          <Link key={i} href={segment.href} type="inherit" isExternalLink hasUnderline>
            {segment.text}
          </Link>
        ),
      )}
    </>
  );
}

/** Author list with the site owner's name emphasised. */
export function Authors({authors, isMuted = false}: {authors: string; isMuted?: boolean}) {
  const parts = authors.split(PERSON.name);
  return (
    <Text type="supporting" color="secondary">
      {parts.map((part, i) => (
        <Text key={i} type="inherit" color="inherit">
          {part}
          {i < parts.length - 1 && (
            <Text type="inherit" color={isMuted ? 'inherit' : 'primary'} weight="semibold">
              {PERSON.name}
            </Text>
          )}
        </Text>
      ))}
    </Text>
  );
}

/** Section heading, numbered like the sections of a paper, under a hairline. */
export function SectionTitle({
  id,
  number,
  title,
  lead,
  action,
}: {
  id: string;
  number: number;
  title: string;
  lead?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <VStack gap={5}>
      <Divider />
      <HStack gap={4} vAlign="end" hAlign="between" wrap="wrap">
        <Heading level={2} type="display-3" id={id}>
          <Text type="inherit" color="accent" hasTabularNumbers>
            {number}
          </Text>
          {'\u2003'}
          {title}
        </Heading>
        {action}
      </HStack>
      {lead && (
        <VStack maxWidth={720}>
          <Text type="large" color="secondary" as="p" display="block" textWrap="pretty">
            {lead}
          </Text>
        </VStack>
      )}
    </VStack>
  );
}
