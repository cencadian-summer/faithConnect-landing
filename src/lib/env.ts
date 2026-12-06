import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

export const env = createEnv({
  clientPrefix: 'VITE_',
  client: {
    VITE_GRACENEXA_API_URL: z.url().default('https://api.gracenexa.com'),
    VITE_GTM_CONTAINER_ID: z
      .string()
      .regex(/^GTM-[A-Z0-9]+$/)
      .optional(),
    VITE_SENTRY_DSN: z.url().optional(),
  },
  runtimeEnv: import.meta.env,
  emptyStringAsUndefined: true,
})
