import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// Tailwind's `lg` breakpoint. Below it the lists render as accordions.
const DESKTOP_QUERY = '(min-width: 1024px)';

// Leaves room for the fixed dark-mode toggle when scrolling a button into view.
const TOP_OFFSET = 80;

const subscribeToDesktop = (onChange) => {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
};

const getIsDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

export const useIsDesktop = () => useSyncExternalStore(subscribeToDesktop, getIsDesktop);

/**
 * Selection state shared by the Experience and Projects lists.
 *
 * On desktop one item is always selected and shown in the side panel.
 * Below `lg` the selected item opens under its own button and can be
 * closed again by activating the same button.
 */
export const useDisclosureList = () => {
  const isDesktop = useIsDesktop();
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(true);
  const buttonRefs = useRef([]);
  const pendingScroll = useRef(null);

  const toggle = (index) => {
    if (isDesktop) {
      setSelected(index);
      setOpen(true);
      return;
    }
    if (index === selected && open) {
      setOpen(false);
      return;
    }
    setSelected(index);
    setOpen(true);
    pendingScroll.current = index;
  };

  // Opening an item closes the one above it, which can pull the tapped
  // button off screen. Bring it back once the new layout is in place.
  useEffect(() => {
    const index = pendingScroll.current;
    if (index === null) return;
    pendingScroll.current = null;
    const button = buttonRefs.current[index];
    if (!button) return;
    const { top, bottom } = button.getBoundingClientRect();
    if (top < TOP_OFFSET || bottom > window.innerHeight) {
      window.scrollTo({ top: window.scrollY + top - TOP_OFFSET, behavior: 'instant' });
    }
  });

  const isOpen = (index) => index === selected && (isDesktop || open);

  return { isDesktop, selected, isOpen, toggle, buttonRefs };
};
