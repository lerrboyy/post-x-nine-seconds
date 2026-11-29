# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/lerrboyy/post-x-nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/lerrboyy/post-x-nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short vertical video about the last nine seconds before a make.fun contest
closes: nine entries land one per second, a live top-5 leaderboard re-sorts
as each one arrives, the board locks at 0:00 — and the last entry in, with
one second to spare, is the very video you are watching, posted by
[@lerrboyy09_](https://x.com/Lerrboyy09_) on X.

## The video

`video/final.mp4` (18.5 s, 1080x1920, 60 fps) was rendered by the agent in
this session: 555 frames drawn with PIL from the design spec, a tick track
synthesized per countdown beat, assembled with ffmpeg, and closed on
make.fun's official 9:16 referral end card from the press pack, with the
referral code `vts8hcwe` typed into the card's field. The stakes are stated
plainly on screen: $100, top 50 share it, 1st takes $20 — and the score is
views plus 10 times likes, reposts, quotes and replies.

The video is posted on X as a native video from the public account
@lerrboyy09_; its address is in `POST.json`.

## This repository

`main.ts` (Node 22, standard library only, no network) copies `POST.json`
from the repository root into the output directory, byte for byte. It
validates that `POST.json` is a JSON object under the 16384-byte cap with a
non-empty string `url`, clears only the contents of the output directory
(never the directory itself), and prints the post address it handed in.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Bounty

[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
on make.fun — $100, top 50 share it, places by the post's views plus 10
times its likes, reposts, quotes and replies. Entries close 1 December 2026.

Optional: earn referral rewards, a second way to make money —
[https://make.fun/r/vts8hcwe](https://make.fun/r/vts8hcwe)
