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

You can start editing the page by modifying `src/pages/index.tsx`. The page auto-updates as you edit the file.

## Greeting links

`POST /api/encrypt` validates the form and returns one AES-256-GCM token holding the name, message and sender. The link is `/greetings/enc/<occasion>?g=<token>`. Any other query, including the older `?name=&message=&from=` format, returns 404.

## Checks

```bash
pnpm biome:check
pnpm type:check
pnpm test
```

## References

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Chakra UI](https://chakra-ui.com)
- [TypeScript](https://typescriptlang.org)
