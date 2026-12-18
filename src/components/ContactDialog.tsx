import {useState, type FormEvent} from 'react';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Banner} from '@astryxdesign/core/Banner';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Selector} from '@astryxdesign/core/Selector';
import {CONTACT_TOPICS, PERSON, WEB3FORMS_KEY} from '../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type Errors = Partial<Record<'email' | 'message' | 'check', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function newSum() {
  const a = 2 + Math.floor(Math.random() * 8);
  const b = 1 + Math.floor(Math.random() * 9);
  return {a, b};
}

export function ContactDialog({
  isOpen,
  onOpenChange,
  initialTopic,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  initialTopic: string | null;
}) {
  // The parent remounts this component (via key) each time it opens, so
  // initial state is the place to take the topic and a fresh sum.
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string | null>(initialTopic);
  const [message, setMessage] = useState('');
  const [answer, setAnswer] = useState('');
  const [sum, setSum] = useState(newSum);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  async function submit(event: FormEvent) {
    event.preventDefault();
    const next: Errors = {};
    if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Enter an email address I can reply to.';
    if (!message.trim()) next.message = 'Add a short message.';
    if (Number.parseInt(answer, 10) !== sum.a + sum.b) {
      next.check = 'That sum is not right. Here is a new one.';
      setSum(newSum());
      setAnswer('');
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Portfolio] ${topic ?? 'Enquiry'} from ${name.trim() || 'a visitor'}`,
          name: name.trim(),
          email: email.trim(),
          service: topic ?? '',
          message: message.trim(),
        }),
      });
      const data = (await response.json()) as {success?: boolean};
      setStatus(data.success ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} purpose="form" width={560} padding={0}>
      <VStack gap={5} padding={6}>
        <DialogHeader
          title="Get in touch"
          subtitle="Research collaboration, consulting or just a conversation. Say hi about anything, I reply to every message."
          onOpenChange={onOpenChange}
        />

        <VStack gap={4}>
          {status === 'sent' ? (
            <VStack gap={4}>
              <Banner
                status="success"
                title="Message sent"
                description="Thank you. I will reply to the address you gave."
                collapsible={false}
              />
              <HStack hAlign="end">
                <Button label="Close" variant="primary" onClick={() => onOpenChange(false)} />
              </HStack>
            </VStack>
          ) : (
            <form onSubmit={submit} noValidate>
              <VStack gap={4}>
                <Grid columns={{minWidth: 200, max: 2, repeat: 'fit'}} gap={4}>
                  <TextInput
                    label="Name"
                    value={name}
                    onChange={setName}
                    autoComplete="name"
                    isOptional
                  />
                  <TextInput
                    label="Email"
                    type="email"
                    value={email}
                    onChange={value => {
                      setEmail(value);
                      if (errors.email) setErrors({...errors, email: undefined});
                    }}
                    autoComplete="email"
                    isRequired
                    status={errors.email ? {type: 'error', message: errors.email} : undefined}
                  />
                </Grid>
                <Selector
                  label="Topic"
                  options={[...CONTACT_TOPICS]}
                  value={topic ?? undefined}
                  onChange={setTopic}
                  placeholder="Choose a topic"
                  isOptional
                  width="100%"
                />
                <TextArea
                  label="Message"
                  value={message}
                  onChange={value => {
                    setMessage(value);
                    if (errors.message) setErrors({...errors, message: undefined});
                  }}
                  rows={5}
                  isRequired
                  placeholder="What are you working on?"
                  status={errors.message ? {type: 'error', message: errors.message} : undefined}
                />
                <TextInput
                  label={`What is ${sum.a} + ${sum.b}?`}
                  description="A quick check that you are not a bot."
                  value={answer}
                  onChange={setAnswer}
                  inputMode="numeric"
                  autoComplete="off"
                  isRequired
                  width={240}
                  status={errors.check ? {type: 'error', message: errors.check} : undefined}
                />

                {status === 'failed' && (
                  <Banner
                    status="error"
                    title="The message did not send"
                    description={
                      <>
                        Please try again, or email me at{' '}
                        <Link href={`mailto:${PERSON.email}`}>{PERSON.email}</Link>.
                      </>
                    }
                    collapsible={false}
                  />
                )}

                <HStack gap={2} hAlign="between" vAlign="center" wrap="wrap">
                  <Text type="supporting" color="secondary">
                    Or write to{' '}
                    <Link href={`mailto:${PERSON.email}`} type="supporting">
                      {PERSON.email}
                    </Link>
                  </Text>
                  <Button
                    label="Send message"
                    variant="primary"
                    type="submit"
                    isLoading={status === 'sending'}
                  />
                </HStack>
              </VStack>
            </form>
          )}
        </VStack>
      </VStack>
    </Dialog>
  );
}
