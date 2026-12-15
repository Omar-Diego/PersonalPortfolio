import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;

  // English is now the default locale at /; keep legacy /en/* links working.
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const target = pathname.replace(/^\/en/, '') || '/';
    return context.redirect(target + search, 302);
  }

  return next();
});
