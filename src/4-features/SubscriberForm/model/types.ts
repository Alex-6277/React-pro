import { z } from 'zod';
import type { subscriberSchema } from './validator';

export type SubscriberValues = z.infer<typeof subscriberSchema>;
