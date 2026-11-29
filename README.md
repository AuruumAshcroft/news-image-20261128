# news-image-20261128

One image summing up the world's news of Saturday 28 November 2026, for make.fun `news-image-20261128`.

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/AuruumAshcroft/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/AuruumAshcroft/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

The image is a front page drawn programmatically (Python/PIL) from five
verified stories of the day — no photograph or artwork was copied.

## The five stories (all reported on 28 November 2026)

1. **Taiwan votes to bring back nuclear power** — In "nine-in-one" local
   elections across 22 cities and counties, the opposition KMT won 11
   mayor/county posts to the ruling DPP's 10 (plus one independent). The
   KMT held Taipei (Chiang Wan-an re-elected, ~53.7%), New Taipei and
   Taoyuan; the DPP flipped Taichung. Referendum No. 22 passed —
   7,434,677 yes vs 4,557,768 no (~62%, turnout 62.79%) — ending the
   "nuclear-free homeland" policy. China sent 33 warplanes and 8 warships
   around the island on election day.
   Sources: https://www.razonysaber.com/en/2026/world/taiwan-election-results-2026-nuclear-referendum/ ·
   https://foloya.com/taiwan-local-elections-2026-results/

2. **Blast beside a school kills 10 in Afghanistan** — An explosion at a
   mining explosives depot beside a primary and middle school in Asadabad,
   Kunar province, killed 10 people and wounded 110, most of them
   children. Officials blame negligence at the depot.
   Sources: https://www.krvs.org/npr-news/2026-11-28/an-explosion-at-a-school-in-eastern-afghanistan-kills-10-wounds-110 (AP) ·
   https://www.cnn.com/2026/11/28/asia/afghan-school-explosion-intl?cid=external-feeds_iluminar_meta

3. **Russia says it downed 1,246 drones** — Russia's Defence Ministry said
   its air defences shot down 1,246 Ukrainian drones overnight, a
   near-record claim that could not be independently verified; more than
   460 were headed for Moscow, 123 downed near the capital. Ukraine said
   Russia launched 162 drones, 141 of them downed or suppressed. Russian
   strikes killed at least 10 civilians across Ukraine on Saturday.
   Sources: https://www.military.com/at-least-10-reported-killed-across-ukraine-as-russia-downs-near-record-number-of-drones (AP) ·
   https://srnnews.com/russia-says-it-downed-1246-ukrainian-drones-overnight/ (Reuters)

4. **Cult leader guilty of 123 deaths in Kenya** — A Mombasa court
   convicted doomsday cult leader Paul Mackenzie of the manslaughter of
   123 followers who starved to death in Shakahola forest (2021–2023);
   29 co-accused were also convicted. The verdict was delivered on
   27 November and reported worldwide on 28 November.
   Sources: https://www.tbsnews.net/worldbiz/africa/kenyan-starvation-cult-leader-guilty-manslaughter-123-deaths-latest-conviction ·
   https://nairobinews.co.ke/mackenzie-29-others-convicted-of-manslaughter-in-shakahola-saga/

5. **Landslide ends 12 years of Labor in Victoria** — The Liberal–National
   Coalition won the Victorian state election in a landslide on 28
   November, ending 12 years of Labor government. Jess Wilson, 36, is to
   become the state's 51st premier — its first woman popularly elected
   premier — and outgoing premier Ben Carroll lost his own seat.
   Sources: https://en.wikipedia.org/wiki/2026_Victorian_state_election ·
   https://aapnews.aap.com.au/news/blue-wave-as-labor-counts-the-cost-in-victoria

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` byte for byte, so two runs always write
identical bytes. The image is 1024×1024 PNG, under 1 MiB.
