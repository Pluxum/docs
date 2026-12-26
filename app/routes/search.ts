import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

const server = createFromSource(source, {
  language: 'multilingual',
});

export async function loader() {
  return server.staticGET();
}
