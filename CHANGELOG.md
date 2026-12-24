# Changelog

## 0.4.14
- Security: updated fastify, ws, cross-spawn and brace-expansion; the application image now ships only the server's runtime libraries (no build tools, no npm) and installs the available Debian updates.

## 0.4.13
- Licences: THIRD_PARTY_NOTICES.md, and the licence texts of the JavaScript libraries generated into both images; the application image also lists its Debian source packages. No change to how the application works.

## 0.4.12
- Studio page: an "Open session" button on each session shows its recordings and exports without entering the studio.

## 0.4.11
- Live room, Devices panel: microphone VU meter and an "Automatic gain" switch (on by default). With it off, - and + set the microphone volume in 15 steps; the result goes into the recording and the call. The system volume is not changed.
- Live room: the host has an "Invite" button that copies the guest link.

## 0.4.10
- Live room: the Devices panel can choose the audio output (speakers or headphones) for the other participants' voices, in browsers that support it. The choice is not saved across page reloads.

## 0.4.9
- Live room: webcams are placed side by side only when that makes them larger, otherwise stacked (tall narrow windows no longer get two small tiles). Control bar is icons only below 1280 px, with labels on one row from 1280 px up.

## 0.4.8
- Before joining, new defaults: webcam quality 480p, "I'm wearing headphones" off (echo cancellation and noise suppression on), "Record audio only" on.

## 0.4.7
- Settings: two separate switches, for the TURN/ICE servers and for LiveKit. A switched off feature keeps its saved values.

## 0.4.6
- LiveKit mode: received webcams no longer get stuck on a low quality layer (adaptive stream turned off, since the app never told LiveKit the tile size). Uses more bandwidth; lower "Webcam quality" to save it.

## 0.4.5
- Live room: new "Hide me" / "Show me" button to stop seeing your own preview (local only: the camera stays on and is still recorded).
- The QEMU module test now runs only when started by hand.

## 0.4.4
- Webcam quality: two new choices before joining, 480p and 360p (the selector, formerly "Recording quality", now says "Webcam quality"). Each participant picks their own. In some browsers/cameras the recorded video file can stay at the camera's native resolution, only with a lower bitrate.

## 0.4.3
- Live room: on wide, short windows the webcams (and a shared screen) now shrink to fit the height of the stage instead of taking the full width and being cut at the bottom.

## 0.4.2
- Live room layout, tested on phone (portrait and landscape), tablet and desktop from 800 to 1920 px, with up to 4 people, with and without recording, and with the People/Chat/Script panels open: controls always inside the screen, webcams never cut, panels on phones cover only the webcam area (the buttons stay usable) and have a bigger close button, compact bar on landscape phones.

## 0.4.1
- Live room on phones: the controls at the bottom are always on screen (icon-only, wrapping), the page no longer gets wider than the screen, the webcams are stacked (one column up to 3 people, two beyond) and never cut at the top or cropped, the header wraps, and People/Chat/Script open full screen. Uses the dynamic viewport height so the browser bar no longer hides the buttons. Desktop layout is unchanged.

## 0.4.0
- Optional LiveKit mode: new settings (URL, API key, API secret). When set, the live call goes through LiveKit (SFU) instead of direct browser-to-browser connections, which fixes black tiles and failed connections between remote guests. Recording is unchanged (local, per participant). The secret is stored in the protected env file, never shown again, and an empty field keeps the saved one. Backup, restore and clone keep these settings.

## 0.3.2
- Fix: the Opus backup download is now a proper Ogg Opus file (same audio, no re-encoding), so players show the duration and can seek. The browser's own file had no duration or index.

## 0.3.1
- Studio page: free disk space read from the node and a bar with the recordings against a soft limit (default 10 GB, editable in the module settings; 0 disables it). It only warns, it never blocks recording.
- Session page: only two downloads are left, the 48 kHz studio WAV and the compressed Opus backup. "Original" and "Enhance audio" are gone.

## 0.3.0
- Lobby option "Record audio only (keep video for the call)": webcam in the call, only the microphone is recorded.
- Deleting a live session now ends it first (no more "End the session before deleting it").
- Transcription disabled: the button is gone, the API refuses requests, leftovers are parked at restart.
- Session page: clearer track names, a single WAV per participant, "Original" instead of "Raw", explained "Enhance audio".
