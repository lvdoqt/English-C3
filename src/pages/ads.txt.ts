import { adsenseClient, adsenseEnabled } from '@/lib/adsense';

export function GET() {
  const text = adsenseEnabled
    ? `google.com, ${adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
    : '# AdSense is not configured.\n';
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
