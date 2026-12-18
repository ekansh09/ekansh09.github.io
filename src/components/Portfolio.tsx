import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';

import {useEffect, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavItem} from '@astryxdesign/core/TopNav';
import {MobileNav} from '@astryxdesign/core/MobileNav';
import {Layout, LayoutContent, VStack, HStack} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {List, ListItem} from '@astryxdesign/core/List';
import {Divider} from '@astryxdesign/core/Divider';
import {ComputerDesktopIcon, MoonIcon, SunIcon} from '@heroicons/react/24/outline';
import {themes, defaultThemeSlug} from '../astryx-themes';
import {NAV, PERSON} from '../data/site';
import {About, HEADER_IDENTITY_ID, Hero} from './Intro';
import {News, Research} from './Research';
import {Engineering} from './Engineering';
import {Background, Consulting, SiteFooter} from './Practice';
import {ContactDialog} from './ContactDialog';
import {useActiveSection} from './useActiveSection';
import {useSmoothScroll} from './smoothScroll';

const SECTION_IDS = NAV.map(item => item.id);

type Mode = 'system' | 'light' | 'dark';
const MODES: Mode[] = ['system', 'light', 'dark'];
const MODE_ICON = {system: ComputerDesktopIcon, light: SunIcon, dark: MoonIcon};
const MODE_LABEL = {
  system: 'Colour theme: following system. Switch to light',
  light: 'Colour theme: light. Switch to dark',
  dark: 'Colour theme: dark. Switch to system',
};
const STORAGE_KEY = 'colour-mode';

function useColourMode() {
  const [mode, setMode] = useState<Mode>('system');
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') setMode(saved);
    } catch {
      // Storage unavailable: keep following the system setting.
    }
  }, []);
  const cycle = () => {
    const next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    setMode(next);
    try {
      if (next === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just won't persist.
    }
  };
  return {mode, cycle};
}

export default function Portfolio() {
  const {mode, cycle} = useColourMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contact, setContact] = useState<{key: number; topic: string | null} | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  useSmoothScroll();

  // A menu link changes the hash; close the drawer when it does, so the
  // reader lands on the section rather than behind the menu.
  useEffect(() => {
    const close = () => setMenuOpen(false);
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest('dialog a[href]')) close();
    };
    window.addEventListener('hashchange', close);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', close);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const openContact = (topic?: string) => {
    setMenuOpen(false);
    setContact(previous => ({key: (previous?.key ?? 0) + 1, topic: topic ?? null}));
    setContactOpen(true);
  };

  const brand = (
    <VStack gap={0} id="header-brand">
      <Link href="/" color="primary" weight="medium" type="large">
        {PERSON.name}
      </Link>
      <Text id={HEADER_IDENTITY_ID} type="supporting" color="secondary" aria-hidden>
        {PERSON.identity}
      </Text>
    </VStack>
  );

  const topNav = (
    <TopNav
      label="Site"
      heading={brand}
      centerContent={NAV.map(item => (
        <TopNavItem
          key={item.id}
          label={item.label}
          href={`#${item.id}`}
          isSelected={active === item.id}
        />
      ))}
      endContent={
        <HStack gap={2} vAlign="center">
          <Button
            label={MODE_LABEL[mode]}
            tooltip={MODE_LABEL[mode]}
            variant="ghost"
            isIconOnly
            icon={<Icon icon={MODE_ICON[mode]} size="sm" />}
            onClick={cycle}
          />
          <Button label="Get in touch" size="sm" onClick={() => openContact()} />
        </HStack>
      }
    />
  );

  const mobileNav = {
    isOpen: menuOpen,
    onOpenChange: setMenuOpen,
    content: (
      <MobileNav isOpen={menuOpen} onOpenChange={setMenuOpen} label="Site" header={brand}>
        <VStack gap={4} padding={4}>
          <List edge="flush">
            {NAV.map(item => (
              <ListItem
                key={item.id}
                label={item.label}
                href={`#${item.id}`}
                isSelected={active === item.id}
                onClick={() => setMenuOpen(false)}
              />
            ))}
            <ListItem label="Résumé (PDF)" href={PERSON.resume} target="_blank" />
          </List>
          <Divider />
          <Button label="Get in touch" variant="primary" onClick={() => openContact()} />
          <Text type="supporting" color="secondary">
            {PERSON.identity}
          </Text>
        </VStack>
      </MobileNav>
    ),
  };

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <AppShell height="auto" variant="surface" topNav={topNav} mobileNav={mobileNav}>
        <Layout
          height="auto"
          contentWidth={1200}
          content={
            <LayoutContent padding={6} isScrollable={false}>
              <VStack gap={10} paddingBlockEnd={8}>
                <Hero onContact={openContact} />
                <About onContact={openContact} />
                <Engineering />
                <Research />
                <News />
                <Consulting onContact={openContact} />
                <Background />
                <SiteFooter onContact={openContact} />
              </VStack>
            </LayoutContent>
          }
        />
        {contact && (
          <ContactDialog
            key={contact.key}
            isOpen={contactOpen}
            onOpenChange={setContactOpen}
            initialTopic={contact.topic}
          />
        )}
      </AppShell>
    </Theme>
  );
}
