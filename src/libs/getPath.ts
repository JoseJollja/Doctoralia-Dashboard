import { headers } from 'next/headers';

export async function getPath() {
  const headerList = await headers();
  return headerList.get('x-current-path') || '/';
}
