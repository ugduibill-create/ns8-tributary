# ns8-tributary

[NethServer 8](https://github.com/NethServer/ns8-core) module for Tributary, a self-hosted
remote recording studio with separate tracks per participant (MIT, by Bailey Mullens;
built from the [sergio-fry fork](https://github.com/sergio-fry/tributary) at `0fab9fe`).

## Install

    add-module ghcr.io/ugduibill-create/tributary:0.4.14 1

Update an existing instance to a new version:

    api-cli run update-module --data '{"module_url":"ghcr.io/ugduibill-create/tributary:0.4.14","instances":["tributary1"]}'

## Configure

    api-cli run module/tributary1/configure-module --data '{"host":"studio.example.org","lets_encrypt":true,"allow_registration":false}'

**Create your account right after configuring**: the first sign-up is always allowed,
the following ones only if `allow_registration` is true.

`ice_servers` (optional): JSON array with STUN/TURN servers. Without TURN, guests behind
strict NATs may not join the live call.

## Audio-only recording

The lobby has an extra option, **Record audio only (keep video for the call)**: guests still see
each other through the webcam, but only the microphone is recorded and uploaded (no video files).
This is a patch on top of upstream (`app/audio-only.patch`).

## Limitations

- Transcription is disabled (whisper.cpp is not in the image, and its model download could stall the job queue).
- Recordings live in the `tributary-data` volume and are included in backups.

## Uninstall

    remove-module --no-preserve tributary1

## LiveKit (optional)

By default guests connect directly to each other (mesh WebRTC). From remote networks this can fail
(black tiles, missing video). In the module settings you can enter a LiveKit server instead:

- **LiveKit URL**: `wss://<your-project>.livekit.cloud` (or your own LiveKit server)
- **API key** and **API secret**: from the LiveKit project settings

Leave the three fields empty to go back to direct connections. Recording stays local to each browser.

## Licences and sources

This module is GPL-3.0-or-later ([LICENSE](LICENSE)). It packages
[Tributary](https://github.com/sergio-fry/tributary) (MIT) with the changes in [`app/`](app),
plus third-party libraries and Debian packages. Components, licences and where to get the
sources are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
