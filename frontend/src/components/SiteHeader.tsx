"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type HeaderDropdown = {
  key: string;
  label: string;
  isActive: (pathname: string) => boolean;
  links: Array<{ label: string; href: string }>;
};

const HEADER_DROPDOWNS: HeaderDropdown[] = [
  {
    key: "convert",
    label: "Convert",
    isActive: (pathname) => {
      if (pathname.startsWith("/resize")) return false;
      if (pathname.includes("pdf")) return false;
      if (pathname.startsWith("/blog")) return false;
      if (pathname.startsWith("/og")) return false;

      return (
        pathname.startsWith("/image-converter") ||
        pathname.startsWith("/heic") ||
        pathname.startsWith("/heif") ||
        (pathname.includes("-to-") && pathname.split("/").length === 2)
      );
    },
    links: [
      { label: "Image Converter", href: "/image-converter" },
      { label: "PNG to JPG", href: "/png-to-jpg" },
      { label: "JPG to PNG", href: "/jpg-to-png" },
      { label: "HEIC to JPG", href: "/heic-to-jpg" },
      { label: "WebP to PNG", href: "/webp-to-png" },
    ],
  },
  {
    key: "pdf",
    label: "PDF",
    isActive: (pathname) => pathname.includes("pdf"),
    links: [
      { label: "Image to PDF", href: "/image-to-pdf" },
      { label: "PDF to Image", href: "/pdf-to-image" },
    ],
  },
  {
    key: "compress",
    label: "Compress",
    isActive: (pathname) => pathname.startsWith("/compress"),
    links: [
      { label: "Compress Image", href: "/compress-image" },
      { label: "Compress JPG", href: "/compress-jpg" },
      { label: "Compress PNG", href: "/compress-png" },
      { label: "Compress WebP", href: "/compress-webp" },
      { label: "Compress HEIC", href: "/compress-heic" },
    ],
  },
  {
    key: "resize",
    label: "Resize",
    isActive: (pathname) => pathname.startsWith("/resize"),
    links: [
      { label: "Resize Image", href: "/resize-image" },
      { label: "Resize to 200KB", href: "/resize-image-to-200kb" },
      { label: "Passport Photo", href: "/resize-passport-photo" },
      { label: "WhatsApp DP", href: "/resize-whatsapp-dp" },
      { label: "YouTube Thumbnail", href: "/resize-youtube-thumbnail" },
    ],
  },
];

type HeaderIconProps = {
  className?: string;
};

function ChevronDownIcon({ className }: HeaderIconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path
        d="M4 6.5L8 10L12 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ className }: HeaderIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className }: HeaderIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobilePdfOpen, setIsMobilePdfOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuPanelRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const prefetchedRoutesRef = useRef<Set<string>>(new Set());

  const prefetchRoutes = useCallback(
    (hrefs: string[]) => {
      hrefs.forEach((href) => {
        if (prefetchedRoutesRef.current.has(href)) return;
        prefetchedRoutesRef.current.add(href);
        router.prefetch(href);
      });
    },
    [router]
  );

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (navRef.current?.contains(target)) return;
      setOpenDropdown(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openDropdown]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (mobileMenuButtonRef.current?.contains(target)) return;
      if (mobileMenuPanelRef.current?.contains(target)) return;
      setIsMobileMenuOpen(false);
      setIsMobilePdfOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsMobilePdfOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const isDesktopViewport = () =>
    typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = (groupKey: string) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown((prev) => (prev === groupKey ? null : prev));
      closeTimerRef.current = null;
    }, 160);
  };

  return (
    <header ref={navRef} className="site-nav-wrap">
      <nav className="site-nav mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-6">
        <Link
          href="/"
          className="site-logo"
          aria-label="image.tools home"
          prefetch
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsMobilePdfOpen(false);
            setOpenDropdown(null);
          }}
        >
          <span className="logo-word">image</span>
          <span className="logo-dot" aria-hidden />
          <span className="logo-word">tools</span>
        </Link>

        <div className="site-nav-links flex items-center gap-2" aria-label="Primary">
          <Link
            href="/"
            prefetch
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsMobilePdfOpen(false);
              setOpenDropdown(null);
            }}
            className={`site-nav-link ${pathname === "/" ? "active" : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>

          {HEADER_DROPDOWNS.map((group) => (
            <div
              key={group.key}
              className="relative"
              onMouseEnter={() => {
                if (!isDesktopViewport()) return;
                clearCloseTimer();
                prefetchRoutes(group.links.map((link) => link.href));
                setOpenDropdown(group.key);
              }}
              onMouseLeave={() => {
                if (!isDesktopViewport()) return;
                scheduleClose(group.key);
              }}
            >
              <button
                type="button"
                className={`site-nav-link inline-flex items-center gap-1 ${group.isActive(pathname) ? "active" : ""}`}
                onClick={() => {
                  prefetchRoutes(group.links.map((link) => link.href));
                  setOpenDropdown((prev) => (prev === group.key ? null : group.key));
                }}
                aria-expanded={openDropdown === group.key}
                aria-haspopup="menu"
              >
                {group.label}
                <ChevronDownIcon className="h-3.5 w-3.5" />
              </button>

              {openDropdown === group.key ? (
                <div className="absolute left-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-xl border border-[#d4cfc4] bg-white p-1.5 shadow-[0_12px_28px_rgba(28,26,20,0.14)]">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      prefetch
                      className={`block rounded-lg px-3 py-2 text-sm font-semibold text-[#1c1a14] transition hover:bg-[#fff7f2] ${
                        pathname === link.href ? "bg-[#fff7f2] text-[#e8672a]" : ""
                      }`}
                      onClick={() => setOpenDropdown(null)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          <Link
            href="/blog"
            prefetch
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsMobilePdfOpen(false);
              setOpenDropdown(null);
            }}
            className={`site-nav-link ${pathname === "/blog" || pathname.startsWith("/blog/") ? "active" : ""}`}
            aria-current={pathname === "/blog" || pathname.startsWith("/blog/") ? "page" : undefined}
          >
            Blog
          </Link>

          <Link
            href="/about"
            prefetch
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsMobilePdfOpen(false);
              setOpenDropdown(null);
            }}
            className={`site-nav-link ${pathname === "/about" ? "active" : ""}`}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
        </div>

        <Link
          href="/#all-tools"
          className="site-nav-cta site-nav-cta-desktop"
          prefetch={false}
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsMobilePdfOpen(false);
            setOpenDropdown(null);
          }}
        >
          All tools
        </Link>

        <div className="site-mobile-actions">
          <button
            type="button"
            className="site-mobile-menu-btn"
            ref={mobileMenuButtonRef}
            onClick={() => {
              setIsMobileMenuOpen((prev) => !prev);
              setIsMobilePdfOpen(false);
              setOpenDropdown(null);
            }}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-main-nav"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileMenuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-main-nav"
        className={`site-mobile-menu ${isMobileMenuOpen ? "open" : ""}`}
      >
        {isMobileMenuOpen ? (
          <div
            ref={mobileMenuPanelRef}
            className="site-mobile-menu-inner mx-auto w-full max-w-7xl px-3 sm:px-5"
          >
            <Link
              href="/"
              prefetch
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsMobilePdfOpen(false);
              }}
              className={`site-mobile-link ${pathname === "/" ? "active" : ""}`}
              aria-current={pathname === "/" ? "page" : undefined}
            >
              Home
            </Link>

            {HEADER_DROPDOWNS.map((group) => {
              if (group.key === "pdf") {
                return (
                  <div key={group.key} className="mt-2">
                    <button
                      type="button"
                      className={
                        `site-mobile-link flex w-full items-center justify-between gap-3 ${
                          group.isActive(pathname) ? "active" : ""
                        }`
                      }
                      aria-expanded={isMobilePdfOpen}
                      aria-controls="mobile-group-pdf"
                      onClick={() => {
                        prefetchRoutes(group.links.map((link) => link.href));
                        setIsMobilePdfOpen((prev) => !prev);
                      }}
                    >
                      <span className="font-bold">{group.label}</span>
                      <ChevronDownIcon
                        className={
                          "h-4 w-4 shrink-0 " +
                          (isMobilePdfOpen ? "rotate-180" : "rotate-0")
                        }
                      />
                    </button>

                    <div
                      id="mobile-group-pdf"
                      className={
                        "mt-2 space-y-1 pl-2 " + (isMobilePdfOpen ? "block" : "hidden")
                      }
                    >
                      {group.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          prefetch
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setIsMobilePdfOpen(false);
                          }}
                          className={`site-mobile-link ${pathname === link.href ? "active" : ""}`}
                          aria-current={pathname === link.href ? "page" : undefined}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const primaryLink = group.links[0];
              if (!primaryLink) return null;
              return (
                <Link
                  key={group.key}
                  href={primaryLink.href}
                  prefetch
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobilePdfOpen(false);
                  }}
                  className={`site-mobile-link ${group.isActive(pathname) ? "active" : ""}`}
                  aria-current={pathname === primaryLink.href ? "page" : undefined}
                >
                  {group.label}
                </Link>
              );
            })}

            <Link
              href="/blog"
              prefetch
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsMobilePdfOpen(false);
              }}
              className={`site-mobile-link ${pathname === "/blog" || pathname.startsWith("/blog/") ? "active" : ""}`}
              aria-current={pathname === "/blog" || pathname.startsWith("/blog/") ? "page" : undefined}
            >
              Blog
            </Link>

            <Link
              href="/about"
              prefetch
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsMobilePdfOpen(false);
              }}
              className={`site-mobile-link ${pathname === "/about" ? "active" : ""}`}
              aria-current={pathname === "/about" ? "page" : undefined}
            >
              About
            </Link>

            <Link
              href="/#all-tools"
              className="site-mobile-link site-mobile-link-cta"
              prefetch={false}
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsMobilePdfOpen(false);
              }}
            >
              All tools
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
