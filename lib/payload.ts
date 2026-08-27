import { getPayload, type Payload } from 'payload';
import config from '@/payload.config';

let client: Promise<Payload> | null = null;

export function getPayloadClient(): Promise<Payload> {
  if (!client) {
    client = getPayload({ config });
  }
  return client;
}
