# Third-party notices

This repository builds two images. Both contain work by others, under their own licences.

## Application image (`tributary-app`)

| Component | Licence | Source |
|---|---|---|
| Tributary, by Bailey Mullens (sergio-fry fork at `0fab9fe`), modified by the patches in `app/` | MIT | https://github.com/sergio-fry/tributary |
| LiveKit client and server SDK | Apache-2.0 | https://github.com/livekit |
| Other JavaScript libraries (React, Fastify, hls.js, better-sqlite3, ...) | mostly MIT, ISC, BSD, Apache-2.0 | listed one by one in the file below |
| Lightning CSS (build tool left in the image, unmodified) | MPL-2.0 | https://github.com/parcel-bundler/lightningcss |
| Node.js, from the `node:22-bookworm-slim` image | MIT, with bundled components | https://github.com/nodejs/node |
| FFmpeg, from Debian | GPL / LGPL | https://sources.debian.org/src/ffmpeg/ |
| DejaVu fonts, from Debian | Bitstream Vera and public domain | https://sources.debian.org/src/fonts-dejavu/ |
| Debian bookworm base system | various, including GPL and LGPL | https://sources.debian.org |

Inside the image:

- `/app/web/dist/THIRD_PARTY_LICENSES.txt`: licence texts of the JavaScript libraries, also served
  by a running instance at `/THIRD_PARTY_LICENSES.txt`.
- `/usr/share/doc/DEBIAN_SOURCES.txt`: exact source package and version of every Debian package.
  Sources of a given version: `https://snapshot.debian.org/package/<package>/<version>/`.
- `/usr/share/doc/<package>/copyright`: licence of each Debian package.

## Module image (`tributary`)

| Component | Licence | Source |
|---|---|---|
| NethServer module template and this module, Copyright Nethesis S.r.l. and contributors | GPL-3.0-or-later | https://github.com/NethServer/ns8-kickstart and this repository |
| `@nethserver/ns8-ui-lib` | GPL-3.0-or-later | https://github.com/NethServer/ns8-ui-lib |
| Carbon components and icons | Apache-2.0 | https://github.com/carbon-design-system |
| Vue and other JavaScript libraries | mostly MIT | listed one by one in the file below |

Inside the image, `/ui/THIRD_PARTY_LICENSES.txt` holds the licence texts.
