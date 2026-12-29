# greeting - GaaS

Greeting as a Service

## Getting Started

Set the environment variables in `.env.local`:

| Variable                        | Purpose                                                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `SECRET_PASSPHRASE`             | Encrypts greeting links. Required. Generate with `openssl rand -base64 32`. Changing it breaks every link already shared. |
| `NEXT_PUBLIC_PROJECTS_LIST_URL` | JSON list shown in the app menu. Its origin is added to the Content Security Policy at build time.                        |

Then run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/lib/pages/home/index.tsx`. The page auto-updates as you edit the file.

## Greeting links

`POST /api/encrypt` validates the form and returns one AES-256-GCM token holding the occasion, name, message and sender. The link is `/greetings?g=<token>`. A missing, altered or truncated token returns 404.

## Checks

```bash
pnpm biome:check
pnpm type:check
pnpm test
pnpm test:e2e      # Chromium
pnpm test:e2e:all  # also Firefox and WebKit (Safari)
```

The end-to-end tests in `tests/` use [e2e](https://e2e.com). They build the app, serve it on port 4173 with their own secret, and stop it afterwards. A failed run leaves screenshots and traces in `.e2e/`.

## References

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Chakra UI](https://chakra-ui.com)
- [TypeScript](https://typescriptlang.org)
