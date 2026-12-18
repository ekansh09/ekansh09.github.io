import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {ENGINEERING} from '../data/site';
import {SectionTitle} from './shared';

// Structural widths: the outcome column beside each build, and the label
// column of the stack rows. Both wrap above their text on phones.
const OUTCOME_WIDTH = 'clamp(220px, 24vw, 300px)';
const STACK_LABEL_WIDTH = '14rem';

/**
 * Systems built and shipped. Each row leads with what the system achieved,
 * set large in the accent, the way a paper's key figure would be, then says
 * what it is, where it was built and with what.
 */
export function Engineering() {
  return (
    <VStack gap={10}>
      <SectionTitle id="engineering" number={2} title="Engineering" lead={ENGINEERING.lead} />

      <VStack as="ol" gap={8} aria-label="Selected builds">
        {ENGINEERING.builds.map(build => (
          <HStack as="li" key={build.title} gap={8} vAlign="start" wrap="wrap">
            <StackItem>
              <VStack gap={1} width={OUTCOME_WIDTH}>
                <Text type="display-3" color="accent" hasTabularNumbers>
                  {build.outcome.value}
                </Text>
                <Text type="supporting" color="secondary" textWrap="pretty">
                  {build.outcome.label}
                </Text>
              </VStack>
            </StackItem>
            <StackItem size="fill">
              <VStack gap={2} maxWidth={720}>
                <VStack gap={0.5}>
                  <Heading level={3}>{build.title}</Heading>
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    {build.where}
                    {'\u2002·\u2002'}
                    {build.when}
                  </Text>
                </VStack>
                <Text as="p" display="block" textWrap="pretty">
                  {build.body}
                </Text>
                <HStack gap={4} wrap="wrap" vAlign="center">
                  <Text type="supporting" color="secondary">
                    {build.stack}
                  </Text>
                  {build.links?.map(link => (
                    <Link key={link.href} href={link.href} isExternalLink type="supporting">
                      {link.label}
                    </Link>
                  ))}
                </HStack>
              </VStack>
            </StackItem>
          </HStack>
        ))}
      </VStack>

      <VStack gap={4}>
        <Heading level={3}>Stack</Heading>
        <VStack as="ul" gap={2} aria-label="Stack">
          {ENGINEERING.stack.map(row => (
            <HStack as="li" key={row.label} gap={1} vAlign="start" wrap="wrap">
              <StackItem>
                <VStack width={STACK_LABEL_WIDTH}>
                  <Text color="secondary">{row.label}</Text>
                </VStack>
              </StackItem>
              <Text textWrap="pretty">{row.items}</Text>
            </HStack>
          ))}
        </VStack>
        <Text color="secondary" textWrap="pretty">
          {ENGINEERING.stackNote}
        </Text>
      </VStack>
    </VStack>
  );
}
