"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  NavbarMobileLogo,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import React from "react";
import { Container } from "@/components/container";
import ThemeToggleButton from "../ui/theme-toggle-button";

type NavItem = {
  name: string;
  link: string;
};

const navItems: NavItem[] = [
  { name: "About", link: "/about" },
  { name: "Projects", link: "/projects" },
  { name: "Blog", link: "/blog" },
  { name: "Contact", link: "/contact" },
];

export function NavbarComp() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const handleMobileMenuItemClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <Container className="relative">
      <Navbar className="top-0 mx-auto w-full max-w-[52rem] px-8 lg:px-0 relative md:fixed">
        <NavBody>
          <div className="flex flex-1">
            <NavbarLogo />
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggleButton />
            <NavItems items={navItems} className="-ml-4" />
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarMobileLogo />
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </div>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={handleMobileMenuClose}
          >
            <div className="w-full space-y-1">
              {navItems.map((item, idx) => (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={handleMobileMenuItemClick}
                  className="block w-full rounded-md px-3 py-2 text-left text-base font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </Container>
  );
}