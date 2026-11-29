/* PostHog analytics + session replay, shared by every page.
   1. Replace YOUR_PROJECT_API_KEY with your key (starts with phc_, safe to be public).
   2. Requests go through /ingest (see vercel.json) so ad blockers are less likely to block them.
   3. If your PostHog project is on EU Cloud, change both us. and us-assets. hosts in vercel.json
      to eu. / eu-assets., and ui_host below to https://eu.posthog.com. */
import posthog from 'https://esm.sh/posthog-js@1.455.4';

posthog.init('phc_td5rEXhFaK4v9BnpvXWFRVEXkh6zZbsbUbWkY4QKicvE', {
  api_host: '/ingest',
  ui_host: 'https://us.posthog.com',
  person_profiles: 'identified_only',
  capture_pageview: true,
  capture_pageleave: true
});
