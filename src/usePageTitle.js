import { useEffect } from 'react';

const SITE = 'Lufam Business Group PLC';
const DEFAULT_DESCRIPTION =
  'Lufam Business Group PLC: your trusted partner for premium building materials and construction solutions. Pipes and fittings, ceramic and tiles, sanitary ware, WPC and PVC profiles, paints and finishes.';

/** Sets the browser tab title and meta description for the current page. */
export default function usePageTitle(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Quality Products. Stronger Future.`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
