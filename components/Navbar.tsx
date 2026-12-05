'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Menu,
  Plus,
  X,
} from 'lucide-react';
import BrandLockup from './BrandLockup';
import MegaMenuArt from './MegaMenuArt';
import ThemeToggle from './ThemeToggle';
import TopAnnouncementBar from './TopAnnouncementBar';
import {
  introductions,
  megaMenuData,
  navLinks,
  type Destination,
} from './navigationData';
import { siteConfig } from '@/lib/site';
import styles from './Navbar.module.css';

function DestinationLink({
  item,
  onSelect,
}: {
  item: Destination;
  onSelect: () => void;
}) {
  const pathname = usePathname();
  const external = item.href.startsWith('http') || item.href.endsWith('.pdf');
  const current = !external && item.href === pathname;

  if (external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSelect}
        className={styles.destination}
      >
        <span className={styles.destinationIcon} aria-hidden="true">
          {item.icon}
        </span>
        <div className={styles.destinationText}>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
        <ArrowUpRight className={styles.destinationArrow} aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className={styles.destination}
      aria-current={current ? 'page' : undefined}
    >
      <span className={styles.destinationIcon} aria-hidden="true">
        {item.icon}
      </span>
      <div className={styles.destinationText}>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
      <ArrowUpRight className={styles.destinationArrow} aria-hidden="true" />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const root = useRef<HTMLElement>(null);
  const announcementRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const closeMobile = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = open ? megaMenuData[open] : null;
  const intro = open ? introductions[open] : null;

  const closeAll = () => {
    setOpen(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const scheduleClose = () => {
    cancelClose();
    if (root.current?.querySelector('[id^="navigation-panel-"]')?.contains(document.activeElement)) {
      return;
    }
    closeTimer.current = setTimeout(() => setOpen(null), 180);
  };

  useEffect(() => {
    const header = root.current;
    if (!header) return;
    const measure = () => {
      const announcementHeight = announcementRef.current?.offsetHeight ?? 0;
      const announcementOffset = Math.max(
        0,
        announcementHeight ? announcementHeight + 8 - window.scrollY : 0
      );
      header.style.setProperty('--announcement-offset', `${announcementOffset}px`);
      const navigationHeight = header.offsetHeight - announcementOffset;
      document.documentElement.style.setProperty(
        '--site-frame-top',
        `${navigationHeight + (announcementHeight ? announcementHeight + 8 : 0) + 14}px`
      );
      document.documentElement.style.setProperty(
        '--site-header-bottom',
        `${Math.ceil(header.getBoundingClientRect().bottom)}px`
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    if (announcementRef.current) observer.observe(announcementRef.current);
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = root.current?.querySelector<HTMLElement>(`#navigation-panel-${open}`);
    const trigger = lastTrigger.current;
    if (!panel || !trigger) return;
    const align = () => {
      const header = root.current!.getBoundingClientRect();
      const link = trigger.getBoundingClientRect();
      const left = header.left + (header.width - panel.offsetWidth) / 2;
      panel.style.setProperty(
        '--menu-origin-x',
        `${Math.max(24, Math.min(panel.offsetWidth - 24, link.left + link.width / 2 - left))}px`
      );
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(panel);
    observer.observe(root.current!);
    window.addEventListener('resize', align);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', align);
    };
  }, [open]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const breakpoint = window.matchMedia('(min-width: 1100px)');
    const resize = () => {
      setOpen(null);
      setMobileOpen(false);
      setMobileSection(null);
    };
    breakpoint.addEventListener('change', resize);
    return () => {
      window.removeEventListener('scroll', update);
      breakpoint.removeEventListener('change', resize);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!open && !mobileOpen) return;
    const pointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!root.current?.contains(target) && !mobilePanelRef.current?.contains(target)) {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(null);
        setMobileOpen(false);
        if (mobileOpen) mobileTrigger.current?.focus();
        else lastTrigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', pointer);
    document.addEventListener('keydown', keyboard);
    return () => {
      document.removeEventListener('pointerdown', pointer);
      document.removeEventListener('keydown', keyboard);
    };
  }, [open, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeMobile.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const focusPanel = (label: string) => {
    setOpen(label);
    requestAnimationFrame(() =>
      root.current?.querySelector<HTMLElement>(`#navigation-panel-${label} a`)?.focus()
    );
  };

  return (
    <>
      <div ref={announcementRef} className={styles.announcementSlot}>
        <TopAnnouncementBar />
      </div>
      <header
        data-site-header
        ref={root}
        className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${open ? styles.expanded : ''}`}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        onBlur={(event) => {
          if (!mobileOpen && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setOpen(null);
          }
        }}
      >
        <div className={styles.bar}>
          <Link href="/" className={styles.logo} aria-label="Harsh Pariya — Home" onClick={closeAll}>
            <BrandLockup />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isCurrent =
                link.href !== '/' &&
                !link.href.startsWith('/#') &&
                (pathname === link.href || pathname.startsWith(link.href + '/'));
              return link.mega ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className={styles.navLink}
                  aria-expanded={open === link.label}
                  aria-controls={`navigation-panel-${link.label}`}
                  data-current={isCurrent}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onMouseEnter={(event) => {
                    cancelClose();
                    lastTrigger.current = event.currentTarget;
                    setOpen(link.label);
                  }}
                  onClick={closeAll}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault();
                      lastTrigger.current = event.currentTarget;
                      focusPanel(link.label);
                    }
                  }}
                >
                  {link.label}
                  <ChevronDown size={11} />
                </Link>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={styles.navLink}
                  data-current={isCurrent}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onMouseEnter={() => setOpen(null)}
                  onClick={closeAll}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <Link href="/contact" className={styles.projectCta} onClick={closeAll}>
              Hire / Contact
            </Link>
            <div className={styles.theme} onFocusCapture={() => setOpen(null)}>
              <ThemeToggle />
            </div>
            <a
              className={styles.resumeBtn}
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume PDF"
              title="Download Resume (PDF)"
            >
              <FileText size={16} />
            </a>
            <button
              ref={mobileTrigger}
              type="button"
              className={styles.menuToggle}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setOpen(null);
                setMobileOpen((v) => !v);
              }}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {active && intro && open && (
          <div className={styles.mega} id={`navigation-panel-${open}`} onMouseEnter={cancelClose}>
            <span className={styles.menuPointer} aria-hidden="true" />
            <div className={styles.megaInner}>
              <aside className={styles.spotlight}>
                <span className={styles.kicker}>
                  <i /> EXPLORE / {open.toUpperCase()}
                </span>
                <h2>{intro.title}</h2>
                <p>{intro.desc}</p>
                <div className={styles.atlas}>
                  <MegaMenuArt category={open} />
                </div>
                <Link
                  href={active.featured.href}
                  target={active.featured.href.endsWith('.pdf') ? '_blank' : undefined}
                  rel={active.featured.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                  className={styles.featured}
                  onClick={closeAll}
                >
                  <div>
                    <span>FEATURED</span>
                    <strong>{active.featured.title}</strong>
                  </div>
                  <ArrowUpRight size={16} />
                </Link>
              </aside>
              <div className={styles.directory}>
                <div className={styles.directoryTop}>
                  <span>CHOOSE YOUR NEXT DIRECTION</span>
                  <Link
                    className={styles.overview}
                    href={navLinks.find((l) => l.label === open)?.href || '/'}
                    onClick={closeAll}
                  >
                    Explore {open.toLowerCase()} <ArrowUpRight size={13} />
                  </Link>
                </div>
                <div className={styles.menuGrid}>
                  {active.items.map((item) => (
                    <DestinationLink key={item.title} item={item} onSelect={closeAll} />
                  ))}
                </div>
                <div className={styles.directoryFoot}>
                  <span>
                    {String(active.items.length).padStart(2, '0')} DESTINATIONS / {open.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    className={styles.closeDesktop}
                    onClick={() => {
                      setOpen(null);
                      lastTrigger.current?.focus();
                    }}
                  >
                    <kbd>ESC</kbd> Close panel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div ref={mobilePanelRef}>
          <div className={styles.mobileBackdrop} onClick={closeAll} aria-hidden="true" />
          <div
            id="mobile-navigation"
            className={styles.mobilePanel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-navigation-title"
          >
            <div className={styles.mobileIntro}>
              <Link
                href="/"
                className={styles.mobileLogo}
                onClick={closeAll}
                aria-label="Harsh Pariya — Home"
              >
                <BrandLockup />
              </Link>
              <button
                ref={closeMobile}
                type="button"
                className={styles.closeMobile}
                aria-label="Close navigation panel"
                onClick={closeAll}
              >
                <X size={18} />
              </button>
            </div>

            <nav className={styles.mobileScroll} aria-label="Mobile navigation">
              <div className={styles.mobileHeading}>
                <span>EXPLORE / HARSH PARIYA</span>
                <h2 id="mobile-navigation-title">
                  Production AI.
                  <br />
                  Autonomous systems<span>.</span>
                </h2>
              </div>

              {navLinks.map((link, i) => (
                <div
                  className={styles.mobileSection}
                  key={link.label}
                  data-expanded={mobileSection === link.label}
                >
                  <div className={styles.mobileRow}>
                    <Link
                      href={link.href}
                      className={styles.mobileLink}
                      data-current={pathname === link.href}
                      onClick={closeAll}
                    >
                      <span className={styles.mobileIndex} aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className={styles.mobileLabel}>
                        {link.label}
                        <small>{link.subtitle}</small>
                      </span>
                    </Link>
                    {link.mega ? (
                      <button
                        type="button"
                        className={styles.mobileExpandBtn}
                        aria-expanded={mobileSection === link.label}
                        aria-controls={`mobile-section-${link.label}`}
                        aria-label={`Toggle ${link.label} submenu`}
                        onClick={() =>
                          setMobileSection((curr) => (curr === link.label ? null : link.label))
                        }
                      >
                        <Plus
                          size={16}
                          className={`${styles.expandIcon} ${
                            mobileSection === link.label ? styles.expandedIcon : ''
                          }`}
                        />
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        className={styles.mobileDirectIcon}
                        onClick={closeAll}
                        aria-hidden="true"
                        tabIndex={-1}
                      >
                        <ArrowUpRight size={15} />
                      </Link>
                    )}
                  </div>

                  {link.mega && mobileSection === link.label && megaMenuData[link.label] && (
                    <div className={styles.mobileSubmenu} id={`mobile-section-${link.label}`}>
                      <Link className={styles.mobileOverview} href={link.href} onClick={closeAll}>
                        EXPLORE {link.label.toUpperCase()} <ArrowRight size={12} />
                      </Link>
                      {megaMenuData[link.label].items.map((item) => (
                        <DestinationLink key={item.title} item={item} onSelect={closeAll} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className={styles.mobileFooter}>
              <a
                className={styles.mobileContact}
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeAll}
              >
                Download Resume (PDF) <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <div className={styles.mobileAccountRow}>
                <Link href="/contact" onClick={closeAll}>
                  <FileText size={15} />
                  <span>Open to AI/ML roles &amp; internships</span>
                </Link>
                <div>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
