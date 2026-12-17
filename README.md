# Jialu Xu

Personal research and projects website. The public site contains the current
About page, three selected publications, HornSuite, MicSuite, Cosone, The Pack, and the
University of Waterloo Audio Technology Club.

Projects includes a compact For Fun entry. Its gallery at `#/for-fun` links to Blue Hour and twelve
standalone browser audio experiments under `for-fun/`. Blue Hour is a standalone WebGL 2 jazz stage under `for-fun/blue-hour/`. Its score and sample credits are in the on-stage guide. Only the playable HTML
pages are included from the supplied collection; working notes are excluded.
The experiments use Web Audio and Canvas/WebGL, with Google Fonts and, for the
3D views, a pinned Three.js module from jsDelivr. Audio starts only on interaction.

The LABO Acoustics showcase links to [labo-acoustics.com](https://labo-acoustics.com/)
and includes the Cosone demo with its supplied poster and English captions.

## Local development

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Deployment

The GitHub Pages version is [edjx22.github.io/jialu-xu/](https://edjx22.github.io/jialu-xu/).
Pushing to `main` builds and publishes it automatically with GitHub Actions.

The primary site is [jialu-xu.pages.dev](https://jialu-xu.pages.dev/), a
Cloudflare Pages Direct Upload project with no Git provider. To publish a local
change, use an authenticated Cloudflare Wrangler session:

```sh
pnpm build
npx --yes wrangler@latest pages deploy dist --project-name=jialu-xu --branch=main
```

Cloudflare is published separately by Direct Upload. The site uses hash routes
`#/` and `#/projects`.

## Attribution

The navigation adapts the WebGL shader and renderer from
[Liquid Glass Studio](https://github.com/iyinchao/liquid-glass-studio).
Its MIT license is retained in [LICENSE](LICENSE). Site text and media are
specific to Jialu Xu. The University of Waterloo logo is the unmodified
horizontal colour version from the university's [official logo kit](https://uwaterloo.ca/brand/uw-logos/university-logos/all).
