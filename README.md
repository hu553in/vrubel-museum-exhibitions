# Omsk Regional M. A. Vrubel Museum of Fine Arts exhibitions

[![CI](https://github.com/hu553in/vrubel-museum-exhibitions/actions/workflows/ci.yml/badge.svg)](https://github.com/hu553in/vrubel-museum-exhibitions/actions/workflows/ci.yml)
[![Vercel Deploy](https://deploy-badge.vercel.app/vercel/vrubel-museum-exhibitions)](https://vrubel-museum-exhibitions.vercel.app/)

A website showcasing exhibitions of
[the Omsk Regional M. A. Vrubel Museum of Fine Arts](https://vrubel.ru/), live at
[vrubel-museum-exhibitions.vercel.app](https://vrubel-museum-exhibitions.vercel.app).

This project was developed as part of a group diploma project at
[Omsk State Technical University](https://omgtu.ru/english/). The website is available in Russian
only.

## Setup

Requires Bun, plus `actionlint` and `cog` for local checks.

```bash
bun ci
bun dev
```

Open <http://localhost:5173>.

## Development

```bash
bun check:all
```

Use `bun check:fix` to apply supported fixes before the full check, or `bun check:static` for
offline static checks. `bun run build` writes the production build to `build/`.

## Co-authors

- Website design - Kristina Kalnitskaya ([Kristormy@gmail.com](mailto:Kristormy@gmail.com))
- Videos - Anastasia Khasanshina
  ([sergienkoanastasiia@gmail.com](mailto:sergienkoanastasiia@gmail.com))

## License

[MIT](LICENSE)
