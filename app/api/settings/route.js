import { SITE } from '../../../lib/data';

export async function GET() {
  return Response.json({
    ok: true,
    settings: {
      site_name: SITE.name,
      site_name_bn: SITE.nameBn,
      tagline_bn: SITE.taglineBn,
      facebook: SITE.facebook,
      url: SITE.url,
      language: 'bn',
      theme: 'blue-teal',
    },
  });
}
