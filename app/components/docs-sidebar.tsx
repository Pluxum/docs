'use client';

import {
  SidebarCollapseTrigger as BaseSidebarCollapseTrigger,
  SidebarContent as BaseSidebarContent,
  SidebarDrawerContent,
  SidebarDrawerOverlay,
  SidebarFolder as BaseSidebarFolder,
  SidebarFolderContent as BaseSidebarFolderContent,
  SidebarFolderLink as BaseSidebarFolderLink,
  SidebarFolderTrigger as BaseSidebarFolderTrigger,
  SidebarItem as BaseSidebarItem,
  SidebarSeparator as BaseSidebarSeparator,
  SidebarViewport,
  useFolder,
  useFolderDepth,
} from 'fumadocs-ui/components/sidebar/base';
import { createPageTreeRenderer } from 'fumadocs-ui/components/sidebar/page-tree';
import { SidebarTabsDropdown } from 'fumadocs-ui/components/sidebar/tabs/dropdown';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
  type SidebarProps,
} from 'fumadocs-ui/layouts/docs/slots/sidebar';
import { LinkItem } from 'fumadocs-ui/layouts/shared';
import { SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { type ComponentProps, type Ref, useRef } from 'react';
import { localePath, resolveLocale } from '@/lib/i18n';
import { linksConfig } from '@/lib/shared';

function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (value: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === 'function') {
        ref(value);
      } else {
        (ref as { current: T | null }).current = value;
      }
    }
  };
}

function PanelLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </svg>
  );
}

function LanguagesIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function CatalogIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  );
}

function CommunityIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function getItemOffset(depth: number): string {
  return `calc(${2 + 3 * depth} * var(--spacing))`;
}

const baseItemClass =
  'relative flex flex-row items-center gap-2 rounded-sm p-2 text-start text-fd-muted-foreground wrap-anywhere [&_svg]:size-4 [&_svg]:shrink-0';
const linkItemClass =
  'transition-colors hover:bg-fd-accent/60 hover:text-fd-accent-foreground hover:transition-none data-[active=true]:bg-fd-primary/12 data-[active=true]:text-fd-primary data-[active=true]:hover:transition-colors';
const buttonItemClass =
  'transition-colors hover:bg-fd-accent/60 hover:text-fd-accent-foreground hover:transition-none';
const highlightItemClass =
  "data-[active=true]:before:content-[''] data-[active=true]:before:bg-fd-primary data-[active=true]:before:absolute data-[active=true]:before:w-px data-[active=true]:before:inset-y-2.5 data-[active=true]:before:inset-s-2.5";

function SidebarSeparator({
  className,
  style,
  children,
  ...props
}: ComponentProps<typeof BaseSidebarSeparator>) {
  const depth = useFolderDepth();
  return (
    <BaseSidebarSeparator
      className={cx(
        'inline-flex items-center gap-2 mb-1 px-2 mt-6 empty:mb-0 text-xs font-semibold uppercase tracking-wider text-fd-muted-foreground/80 [&_svg]:size-4 [&_svg]:shrink-0',
        depth === 0 && 'first:mt-0',
        className,
      )}
      style={{
        paddingInlineStart: getItemOffset(depth),
        ...style,
      }}
      {...props}
    >
      {children}
    </BaseSidebarSeparator>
  );
}

function SidebarItem({
  className,
  style,
  children,
  ...props
}: ComponentProps<typeof BaseSidebarItem>) {
  const depth = useFolderDepth();
  return (
    <BaseSidebarItem
      className={cx(baseItemClass, linkItemClass, depth >= 1 && highlightItemClass, className)}
      style={{
        paddingInlineStart: getItemOffset(depth),
        ...style,
      }}
      {...props}
    >
      {children}
    </BaseSidebarItem>
  );
}

function SidebarFolder(props: ComponentProps<typeof BaseSidebarFolder>) {
  return <BaseSidebarFolder {...props} />;
}

function SidebarFolderTrigger({
  className,
  style,
  ...props
}: ComponentProps<typeof BaseSidebarFolderTrigger>) {
  const folder = useFolder();
  const depth = folder?.depth ?? 1;
  const collapsible = folder?.collapsible ?? true;
  return (
    <BaseSidebarFolderTrigger
      className={(state) =>
        cx(
          baseItemClass,
          collapsible && buttonItemClass,
          'w-full',
          typeof className === 'function' ? className(state) : className,
        )
      }
      style={{
        paddingInlineStart: getItemOffset(depth - 1),
        ...style,
      }}
      {...props}
    />
  );
}

function SidebarFolderLink({
  className,
  style,
  ...props
}: ComponentProps<typeof BaseSidebarFolderLink>) {
  const depth = useFolderDepth();
  return (
    <BaseSidebarFolderLink
      className={cx(
        baseItemClass,
        linkItemClass,
        depth > 1 && highlightItemClass,
        'w-full',
        className,
      )}
      style={{
        paddingInlineStart: getItemOffset(depth - 1),
        ...style,
      }}
      {...props}
    />
  );
}

function SidebarFolderContent({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseSidebarFolderContent>) {
  const depth = useFolderDepth();
  return (
    <BaseSidebarFolderContent
      className={(state) =>
        cx(
          'relative flex flex-col gap-0.5 pt-0.5',
          depth === 1 &&
            "before:content-[''] before:absolute before:w-px before:inset-y-1 before:bg-fd-border before:inset-s-2.5",
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </BaseSidebarFolderContent>
  );
}

const SidebarPageTree = createPageTreeRenderer({
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
  SidebarSeparator,
});

function SidebarContent({
  ref: refProp,
  className,
  children,
  ...props
}: ComponentProps<'aside'>) {
  const ref = useRef<HTMLElement | null>(null);

  return (
    <BaseSidebarContent>
      {({ collapsed, hovered, ref: asideRef, ...rest }) => (
        <>
          <div
            data-sidebar-placeholder=""
            className="sticky top-(--fd-docs-row-1) z-20 [grid-area:sidebar] pointer-events-none *:pointer-events-auto h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] md:layout:[--fd-sidebar-width:268px] max-md:hidden"
          >
            {collapsed && <div className="absolute inset-s-0 inset-y-0 w-4" {...rest} />}
            <aside
              id="nd-sidebar"
              ref={mergeRefs(ref, refProp, asideRef)}
              data-collapsed={collapsed}
              data-hovered={collapsed && hovered}
              inert={collapsed && !hovered}
              className={cx(
                'absolute flex flex-col inset-s-0 bg-fd-card text-sm duration-250 *:w-(--fd-sidebar-width)',
                collapsed
                  ? cx(
                      'w-(--fd-sidebar-width) inset-y-2 items-stretch rounded-sm border transition-transform',
                      hovered
                        ? 'shadow-lg translate-x-2 rtl:-translate-x-2'
                        : '-translate-x-full rtl:translate-x-full pointer-events-none',
                    )
                  : 'w-full inset-y-0 items-end border-e',
                ref.current &&
                  (ref.current.getAttribute('data-collapsed') === 'true') !== collapsed &&
                  'transition-[width,inset-block,translate,background-color]',
                className,
              )}
              {...props}
              {...rest}
            >
              {children}
            </aside>
          </div>
          <div
            data-sidebar-panel=""
            className={cx(
              'fixed flex top-[calc(--spacing(4)+var(--fd-docs-row-3))] inset-s-4 shadow-lg transition-opacity rounded-sm p-0.5 border bg-fd-muted text-fd-muted-foreground z-30',
              (!collapsed || hovered) && 'pointer-events-none opacity-0',
            )}
            inert={!collapsed || hovered}
          >
            <BaseSidebarCollapseTrigger
              className={buttonVariants({
                variant: 'ghost',
                size: 'icon-sm',
                className: 'rounded-sm',
              })}
            >
              <PanelLeftIcon />
            </BaseSidebarCollapseTrigger>
            <SearchTrigger className="rounded-sm" hideIfDisabled />
          </div>
        </>
      )}
    </BaseSidebarContent>
  );
}

function SidebarDrawer({ children, className, ...props }: ComponentProps<'aside'>) {
  return (
    <>
      <SidebarDrawerOverlay className="fixed z-40 inset-0 backdrop-blur-xs data-[state=open]:animate-fd-fade-in data-[state=closed]:animate-fd-fade-out" />
      <SidebarDrawerContent
        className={cx(
          'fixed text-[0.9375rem] flex flex-col shadow-lg border-s inset-e-0 inset-y-0 w-[85%] max-w-[380px] z-40 bg-fd-background data-[state=open]:animate-fd-sidebar-in data-[state=closed]:animate-fd-sidebar-out',
          className,
        )}
        {...props}
      >
        {children}
      </SidebarDrawerContent>
    </>
  );
}

function ExternalSidebarLinks() {
  const { locale: rawLocale } = useI18n();
  const locale = resolveLocale(rawLocale);
  const isZh = locale === 'zh';

  const items = [
    {
      label: isZh ? '模块目录' : 'Module Catalog',
      href: localePath(locale, '/plugins'),
      icon: <CatalogIcon className="size-4 shrink-0 text-fd-muted-foreground" />,
    },
    {
      label: isZh ? '社区' : 'Community',
      href: linksConfig.community,
      icon: <CommunityIcon className="size-4 shrink-0 text-fd-muted-foreground" />,
    },
  ];

  return (
    <div className="flex flex-col gap-0.5 border-t border-fd-border px-3 py-2.5">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          className="group flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-fd-muted-foreground transition-colors hover:bg-fd-accent/70 hover:text-fd-accent-foreground"
        >
          {item.icon}
          <span className="truncate">{item.label}</span>
          <ExternalLinkIcon className="ms-auto size-3.5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
        </a>
      ))}
    </div>
  );
}

export function DocsSidebar({
  footer,
  banner,
  collapsible = true,
  components,
  ...rest
}: SidebarProps) {
  const {
    menuItems,
    slots,
    props: { tabs, nav, tabMode },
  } = useDocsLayout();
  const iconLinks = menuItems.filter((item) => item.type === 'icon');

  const desktopTabs =
    tabMode === 'auto' ? tabs : tabs.filter((tab) => typeof tab.$folder?.root === 'string');

  const viewport = (
    <SidebarViewport>
      <SidebarPageTree {...components} />
    </SidebarViewport>
  );

  return (
    <>
      <SidebarContent {...rest}>
        <div className="flex flex-col gap-3 p-4 pb-2">
          <div className="flex items-center">
            {slots.navTitle && (
              <slots.navTitle className="inline-flex text-[0.9375rem] items-center gap-2.5 font-medium me-auto" />
            )}
            {nav?.children}
            {collapsible && (
              <BaseSidebarCollapseTrigger
                className={buttonVariants({
                  variant: 'ghost',
                  size: 'icon-sm',
                  className: 'mb-auto text-fd-muted-foreground',
                })}
              >
                <PanelLeftIcon />
              </BaseSidebarCollapseTrigger>
            )}
          </div>
          {slots.searchTrigger && <slots.searchTrigger.full hideIfDisabled />}
          {desktopTabs.length > 0 && <SidebarTabsDropdown options={desktopTabs} />}
          {banner}
        </div>

        {viewport}

        <ExternalSidebarLinks />

        {(slots.languageSelect || iconLinks.length > 0 || slots.themeSwitch || footer) && (
          <div className="flex flex-col gap-2 border-t border-fd-border px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-fd-muted-foreground">
              {slots.languageSelect && (
                <slots.languageSelect.root
                  variant="secondary"
                  className="h-8 flex-1 min-w-0 justify-start gap-1.5 px-2 text-xs text-fd-muted-foreground bg-fd-secondary/70 hover:text-fd-accent-foreground"
                >
                  <LanguagesIcon className="size-3.5 shrink-0" />
                  <slots.languageSelect.text className="truncate" />
                  <ChevronDownIcon className="ms-auto size-3 shrink-0 opacity-70" />
                </slots.languageSelect.root>
              )}
              <div className="flex items-center gap-1.5 shrink-0 ms-auto">
                {iconLinks.map((item, i) => (
                  <LinkItem
                    key={i}
                    item={item}
                    className={buttonVariants({
                      size: 'icon-sm',
                      variant: 'secondary',
                      className:
                        'size-8 bg-fd-secondary/70 text-fd-muted-foreground hover:text-fd-accent-foreground [&_svg]:size-4',
                    })}
                    aria-label={item.label}
                  >
                    {item.icon}
                  </LinkItem>
                ))}
                {slots.themeSwitch && (
                  <slots.themeSwitch className="h-8 rounded-sm border bg-fd-secondary/70 p-0.5 *:rounded-sm" />
                )}
              </div>
            </div>
            {footer}
          </div>
        )}
      </SidebarContent>

      <SidebarDrawer>
        <div className="flex flex-col gap-3 p-4 pb-2">
          <div className="flex text-fd-muted-foreground items-center gap-1.5">
            <div className="flex items-center gap-1 flex-1 min-w-0">
              {iconLinks.map((item, i) => (
                <LinkItem
                  key={i}
                  item={item}
                  className={buttonVariants({
                    size: 'icon-sm',
                    variant: 'ghost',
                    className: 'p-2',
                  })}
                  aria-label={item.label}
                >
                  {item.icon}
                </LinkItem>
              ))}
            </div>
            {slots.languageSelect && (
              <slots.languageSelect.root className="h-8 px-2 text-xs gap-1.5">
                <LanguagesIcon className="size-4" />
                <slots.languageSelect.text />
              </slots.languageSelect.root>
            )}
            {slots.themeSwitch && (
              <slots.themeSwitch className="h-8 rounded-sm p-0.5 *:rounded-sm" />
            )}
            <SidebarTrigger
              className={buttonVariants({
                variant: 'ghost',
                size: 'icon-sm',
                className: 'p-2',
              })}
            >
              <PanelLeftIcon />
            </SidebarTrigger>
          </div>
          {tabs.length > 0 && <SidebarTabsDropdown options={tabs} />}
          {banner}
        </div>

        {viewport}

        <ExternalSidebarLinks />

        {footer && <div className="flex flex-col border-t border-fd-border p-3">{footer}</div>}
      </SidebarDrawer>
    </>
  );
}

export const docsSidebarSlot = {
  provider: SidebarProvider,
  root: DocsSidebar,
  trigger: SidebarTrigger,
  useSidebar,
};
