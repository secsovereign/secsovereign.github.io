# The Enclosure of Dissent: How Bitcoin Rebuilt the Gatekeeper

Bitcoin's rules have stayed open to dissent only as long as the people who control them wanted them open. The institutions now funding and surrounding those people are rewarded for the opposite.

## Contents

- [The gates](#the-gates)
- [The merge gate](#the-merge-gate)
- [The venue gate](#the-venue-gate)
- [The template gate](#the-template-gate)
- [The economic gate](#the-economic-gate)
- [Why exit is expensive](#why-exit-is-expensive)
- [Psychology](#psychology)
- [Sociology](#sociology)
- [Economics](#economics)
- [Philosophy](#philosophy)
- [History](#history)
- [Where open source did leave](#where-open-source-did-leave)
- [Synthesis](#synthesis)
- [What would make tolerance structural](#what-would-make-tolerance-structural)
- [Sources](#sources)

## The gates

A protocol can tolerate disagreement in two different ways. Structural tolerance means a dissenter can still hold and spend the money, and can still propose a change, even when the people in charge dislike the proposal. Dispositional tolerance means the people in charge happen to be willing to hear it. Bitcoin has the first for holding and spending. It has the second for changing the rules.

Four gates decide whether a change is heard.

| Gate | What it decides | Who holds it | Concentration |
| --- | --- | --- | --- |
| Venue | Whether a proposal is posted, discussed, or assigned a number | Mailing list moderators, BIP editors, forum and GitHub moderators | A handful of moderators and editors |
| Merge | Whether the reference implementation contains the change | Five Bitcoin Core maintainers | The top three mergers account for 81.1% of historical merges |
| Template | Which transactions a block may contain | Mining pools, which build the block template and hand it to hashers | Four pools held over 70% of hashrate in June 2026 (Foundry, AntPool, ViaBTC, F2Pool). "AntPool and friends" held about 40% in 2024 |
| Economic | Whether the change is treated as Bitcoin by the market | Exchanges, custodians, ETF issuers, and large pools | In 2017, 58 firms claiming 83% of hashrate signed the New York Agreement |

## The merge gate

The [governance research](https://github.com/secsovereign/bitcoin-governance-research) measures who merges Bitcoin Core pull requests. The Gini coefficient on merge authority is about 0.85. A Gini coefficient measures how uneven a share is, from 0 (everyone merged the same amount) to 1 (one person merged everything). At 0.85, a few people do almost all of the merges. Of the people who contribute, 90.7% leave within a year. Of 301 contributors who qualified for the activity measure, 72 remain active. The lead maintainer seat has been empty since February 2023.

Maintainers also merge their own work. Of the pull requests written by a maintainer and then merged, 25.5% were merged by the author. Of those self-merges, 45.1% had no GitHub review.

The rate at which a first-time contributor's change is merged has fallen. Historically it was about 29%. Since 2022 it has been about 16%. Outsiders who already have five or more prior merges are merged at 67 to 71% in both periods. The door narrowed for people arriving, not for people already inside.

Public discussion before a pull request opened was more than half of the record from 2015 through 2021. Since 2022 it is 0.2%. The argument now starts inside the repository, after someone with access has already framed it.

## The venue gate

A change that never reaches the list, the BIP process, or the forum is not voted down. It is not heard.

BIP 3 was adopted in January 2026 after about a dozen people replied on the mailing list. In 2023 Bryan Bishop described the list's practice as "100% active moderation and approval of every email." The Bitcoin.org site policy, adopted in 2015, refuses to promote contentious hard-fork software. That policy is reviewed by two domain owners and one maintainer.

Mike Hearn wrote in 2014, on a Core pull request, that there are no non-trivial changes that have consensus. Wladimir van der Laan agreed that requiring everyone to agree means nothing new ever happens. A reviewer in September 2026 told an author to understand the culture before continuing. The culture is the filter.

| When | What happened |
| --- | --- |
| August 2026 | Luke Dashjr removed as a BIP editor |
| January 2026 | BIP 3 adopted |
| 2025 | OP_RETURN critics banned or muted, including Luke Dashjr |
| November 2023 | Moderators describe approving every email |
| May 2016 | Gavin Andresen loses commit access |
| November 2015 | A Mike Hearn post is reported removed |
| August 2015 | r/bitcoin treats Bitcoin XT as an altcoin |
| August 2015 | Coinbase removed from Bitcoin.org |
| June 2015 | Bitcoin.org adopts its hard-fork policy |

## The template gate

Under Stratum V1 the pool builds the block. The hasher finds a nonce for a template it did not choose. In 2024 a single custodian controlled the reward addresses of pools that together held about 47% of hashrate. Those pools were separate names and one payout desk.

Stratum V2 lets a miner declare its own job. It runs on about 3 to 5% of hashrate. The rest of the hash still stamps a template someone else assembled.

Out-of-band acceleration sits beside the public mempool. MARA Slipstream and Mempool Accelerator take transactions the public template would not. Partner pools were about 40% of hashrate at launch. A transaction can be confirmed without ever winning the public auction.

## The economic gate

In May 2017, 58 firms claiming 83% of hashrate signed the New York Agreement. They intended to activate SegWit and then double the base block size. They lost. SegWit2x was called off in November 2017. Developers and node-running users outside that room refused the change, and the economic majority of that year did not override them.

The loss is evidence that the gates once checked each other. It is also evidence of what the check required: a set of users who would run different software, and a market that had not yet concentrated in a few custodians and a few listed products.

## Why exit is expensive

Leaving a software project is cheap when the rules are written down and another implementation can follow them. Bitcoin's consensus rules are the behavior of Bitcoin Core. There is no separate specification that a dissenting client can implement and then check against. A node that disagrees has to fork the social definition of Bitcoin, not only the code.

That is the opposite of the ordinary open-source exit. GCC's dissenters forked the compiler, kept the language, and the fork became the project. XFree86's dissenters did the same with the display server. Both exits were cheap because the artifact and the institution were not the same thing. Here they are.

## Psychology

People who remain in an institution are not a random draw from the people who arrived. The attraction, selection, and attrition model says the workplace selects for a personality and then the mismatch leaves. Zhao and Seibert's meta-analysis finds entrepreneurs higher on openness and lower on agreeableness than managers. Schneider's attraction-selection-attrition framework is the general claim: organizations attract, select, and retain people who fit, and they lose the rest.

Janis described groupthink as the suppression of dissent inside a cohesive group that believes itself moral and invulnerable. Noelle-Neumann's spiral of silence is the public version: people who think they are in the minority go quiet, and the quiet makes the majority look larger. Oakley's account of pathological altruism is the individual version: a person harms the thing they mean to protect because the harm feels like care.

The personality difference is not a Bitcoin finding. In a United States sample of 320,128 people, women scored higher on agreeableness by 0.58 standard deviations. Women hold 68.6% of chief human-resources officer roles. Crypto developers are still about 95% male. The argument does not need the sex of any maintainer. It needs the trait. A process that rewards agreeableness, and a funding and hiring layer staffed by people selected for it, will keep the people who contest and lose the people who accommodate.

## Sociology

Michels's iron law is that organization produces oligarchy. Whoever says organization says oligarchy, because administration concentrates knowledge, and knowledge concentrates power. Weber's routinization of charisma is the same motion over time: the founder's personal authority becomes an office, and the office outlives the reason it was trusted. Greiner's growth model puts a leadership crisis at the point where a company can no longer run on the founder's direct relationships.

Bitcoin's version of that crisis was the blocksize fight of 2015 to 2017. The founders were no longer the room. The room had moderators, maintainers, companies, and a press. The charisma had an office, and the office had a moderation policy.

## Economics

Hirschman separates exit, voice, and loyalty. Voice is how a member changes an organization from inside. Exit is how a member leaves. Loyalty is what keeps a member from leaving while voice still has a chance. Voice works when exit is available and costly enough that the organization would rather listen. Voice fails when exit is impossible, or when the organization can afford to lose the people who leave.

Knots is the recent attempt at voice by exit. Its share of listening nodes went from about 1% in 2024 to about 19% by September 2025. Core shipped the OP_RETURN change in version 30 that October anyway. Knots later passed 21%. Node counts are easy to inflate, so the percentage is a ceiling on the claim, not a floor. The direction is the evidence: a large visible protest did not change the merge.

The iShares Bitcoin Trust's fiscal-year 2025 Form 10-K describes Bitcoin governance as voluntary consensus and open competition. The same filing says core developers informally manage the code. The product sold to the public is open competition. The control disclosed to the regulator is informal management.

Olson's logic of collective action says a concentrated interest out-organizes a diffuse one. Stigler's theory of economic regulation says the regulated industry tends to acquire the regulator. The merge key is not a government office. The demand is the same. A small group that lives on the repository will out-organize the much larger group that only holds the coin.

## Philosophy

Hayek's case for competition among rules is that no one planner knows enough to set them. Mill's case in *On Liberty* is that a silenced opinion might be true, or might contain the part the received opinion lacks, and that an uncontested truth becomes a dead dogma. Ostrom's case for a commons is empirical: the groups that did not exhaust the resource had boundaries, rules matched to local conditions, and collective-choice arrangements in which the people affected by a rule could change it.

Bitcoin Core has none of those three. The affected users do not sit in the merge decision. The rules are not matched to a stated boundary. There is no collective-choice arrangement, because there is no arrangement. There is a repository and the people who can write to it.

## History

| Movement | What the dissenters had | What closed |
| --- | --- | --- |
| Protestant Reformation | A text they could read, and a press that could copy it | The pulpit, the university, and the license to print |
| American Revolution, then the Sedition Act of 1798 | A written constitution and a press | A statute that made criticizing the government a crime, passed by the people who had just won the argument for a free press |
| Medieval craft guilds | A skill that was scarce | The guild's right to decide who could practice it |
| The Royal Society, and Kuhn's account of normal science | An empirical method, *nullius in verba* | A paradigm that decides which questions are worth asking, until the anomalies cost more than the paradigm |

The pattern is not that dissent disappears. It is that the institution which won by dissent then acquires the tools to decide which dissent is legitimate. A press, a guild, a paradigm, a merge key.

## Where open source did leave

GCC and EGCS split from 1997 to 1999. The dissenters kept the language, forked the compiler, and the fork was later adopted as GCC. XFree86 and X.Org split in 2004. The dissenters kept the protocol, forked the server, and the fork became the one people shipped. In both cases the exit was cheap because a second implementation could claim to be the same artifact. The institution did not own the definition.

Bitcoin's definition is the implementation. A second client that diverges is, by the current social rule, not Bitcoin. That rule is what makes the four gates sufficient. Whoever holds them holds the only copy that counts.

## Synthesis

The chain has six steps.

1. **Founding selects for dissent.** Open, disagreeable founders contest by temperament.
2. **Tolerance rests on disposition.** Five maintainers, no specification, and no appeal, so nothing forces a hearing.
3. **Capital makes legitimacy a product.** ETF issuers and custodians need governance that looks settled.
4. **Selection shifts to conflict avoiders.** Funding, hiring, and attrition favor people who keep disputes quiet.
5. **The gate closes its own entrance.** The informal path to a merge, a public argument before the pull request, falls from more than half of the record in 2015 through 2021 to 0.2% after 2022.
6. **Dissent can only exit.** Knots climbs toward a fifth of listening nodes, and the rule change ships anyway.

The chain rests on two facts. Tolerance at the rules layer depends on disposition, and the institutions now funding and surrounding the gate select against dissent. Each step is documented, and none requires bad faith from any individual.

The four gates once checked each other. In 2017 the companies and pools in the New York room lost to developers and node-running users outside it. Institutionalization places the merge, template, and economic gates in one funding and legal environment, which weakens the check that defeated SegWit2x.

The case can be tested. It fails if outsiders' changes were merged more often as institutional money grew. It fails if a fifth of nodes switching clients in protest had changed an outcome. It also fails if institutional-era contributors challenge maintainer decisions as often as the founders did.

## What would make tolerance structural

If tolerance rests on disposition, replacing the people changes nothing, because the next cohort passes through the same filter. Only structure makes dissent bind.

Three changes would do it.

1. A written consensus specification, separate from any one codebase, so a second implementation can claim to be the same rules. That case is made in [Why Bitcoin Needs a Specification That Humans Can Read](/articles/why-bitcoin-needs-a-specification).
2. Multiple independent implementations, proven against each other by differential testing (replaying the same blocks through each program and checking that they agree), so no single repository is the definition of the coin. The [Bitcoin Commons ecosystem map](https://thebitcoincommons.org/ecosystem.html) compares those implementations.
3. Governance rules with stated thresholds and a path to appeal, so a refusal is a decision someone can read rather than a silence. [Bitcoin Has Governance, and It Is an Informal Oligarchy](/articles/bitcoin-has-governance) is the short version of why the current arrangement is not that.

Related writing on the same gates: [Who Governs Bitcoin's Code, and Why Diligence Doesn't Ask](/articles/who-governs-bitcoins-code), [The Vertical Layer Problem](/articles/the-vertical-layer-problem), [The Social Layer Is the Attack Surface](/articles/bitcoin-social-capture), and [Who Controls Bitcoin](/articles/bitcoin-governance).

## Sources

- [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research), on merge concentration, contributor attrition, self-merges, first-time merge rates, and pre-pull-request discussion. The figures are in the [Gini note](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/GINI_COEFFICIENT_EXPLANATION.md), the [executive summary](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/EXECUTIVE_SUMMARY.md), the [governance frames](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/GOVERNANCE_FRAMES.md), and the [maintainer premium report](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/MAINTAINER_PREMIUM_REPORT.md).
- Satoshi Nakamoto, [Bitcoin: A Peer-to-Peer Electronic Cash System](https://bitcoin.org/bitcoin.pdf).
- Zhao and Seibert, 2006, [The Big Five personality dimensions and entrepreneurial status](https://doi.org/10.1037/0021-9010.91.2.259).
- Judge, Livingston, and Hurst, 2012, [Do nice guys and gals really finish last?](https://doi.org/10.1037/a0026021).
- Kajonius and Johnson, 2018, [Sex differences in 30 facets of the five factor model](https://doi.org/10.1016/j.paid.2018.03.026). Falk and Hermle, 2018, [Relationship of gender differences in preferences to economic development and gender equality](https://doi.org/10.1126/science.aas9899). Cerioli and Formozov, 2024, [replicate that result](https://doi.org/10.1515/jbnst-2022-0072).
- SHRM, on the share of chief human-resources officer roles held by women.
- Faife, 2019, on the share of crypto developers who are men.
- iShares Bitcoin Trust, [Form 10-K for the fiscal year ended December 31, 2025](https://www.sec.gov/Archives/edgar/data/1980994/000143774926006058/bit20251231_10k.htm), on voluntary consensus and informal management of the code.
- Cointelegraph, [Jimmy Song on a conservative node client](https://cointelegraph.com/news/jimmy-song-bitcoin-conservative-node-client), which reports Knots above 21.7% of nodes.
- Michels, *Political Parties* (1911). Weber, *Economy and Society* (1922). Greiner, "Evolution and Revolution as Organizations Grow" (1972). Schneider, "The People Make the Place" (1987).
- Hirschman, *Exit, Voice, and Loyalty* (1970). Olson, *The Logic of Collective Action* (1965). Stigler, "The Theory of Economic Regulation" (1971).
- Hayek, ["The Use of Knowledge in Society"](https://www.econlib.org/library/Essays/hykKnw.html) (1945). Mill, [*On Liberty*](https://www.gutenberg.org/ebooks/34901) (1859). Ostrom, *Governing the Commons* (1990). Kuhn, *The Structure of Scientific Revolutions* (1962).
- Janis, *Victims of Groupthink* (1972). Noelle-Neumann, "The Spiral of Silence" (1974). Oakley and others, *Pathological Altruism* (2012).
- [BIP 3, Updated BIP Process](https://github.com/bitcoin/bips/blob/master/bip-0003.md).
- Bryan Bishop, 2023, [Future of the bitcoin-dev mailing list](https://gnusha.org/pi/bitcoindev/CABaSBaz9OTSVa1KNk0GOrH3T-kRF_7OPVu0AtpuaFGVB=zhdwQ@mail.gmail.com/).
- [Bitcoin.org position on hard forks](https://github.com/bitcoin-dot-org/Bitcoin.org/pull/894), pull request 894.
- [Bitcoinist, on Coinbase testing Bitcoin XT and the removal from Bitcoin.org](https://bitcoinist.com/coinbase-tests-bitcoin-xt-removed-bitcoin-org/).
- [Finance Magnates, on r/bitcoin treating Bitcoin XT as an altcoin](https://www.financemagnates.com/cryptocurrency/news/bitcoin-xt-fork-debate-gets-ugly-reddit-mods-accused-of-censorship/).
- [CryptoSlate, on four pools and more than 70% of hashrate](https://cryptoslate.com/bitcoin-mining-pools-in-2026-hashrate-consolidation-is-creating-a-two-tier-market-and-smaller-miners-are-feeling-it/), citing a June 23, 2026 snapshot.
- [b10c, Bitcoin mining centralization in 2025](https://b10c.me/blog/015-bitcoin-mining-centralization/).
- [mainnet.observer, AntPool and friends](https://mainnet.observer/charts/mining-pools-antpool-and-friends/).
- [TFTC, on one custodian across pools](https://www.tftc.io/bitcoin-mining-pool-centralization).
- [Oneminers, on Stratum V2's share of hashrate](https://oneminers.com/blogs/news/bitcoin-mining-pool-centralization-stratum-v2-2026).
- [MARA, Slipstream launch](https://ir.mara.com/news-events/press-releases/detail/1343/marathon-digital-holdings-launches-slipstream).
- [The Block, on Mempool Accelerator](https://www.theblock.co/news/business/2024-07-29-mempool-launches-off-chain-accelerator-bitcoin-transactions-307972).
- The mining-pool latency study.
- [Brave New Coin, on the New York Agreement](https://bravenewcoin.com/insights/segwit2x-the-new-york-agreement).
- [Bitcoin Magazine, on the SegWit2x suspension](https://bitcoinmagazine.com/technical/no2x-hard-fork-suspended-due-lack-consensus).
- [Scenarica, on Knots through September 2025](https://scenarica.substack.com/p/node-fight).
- [Ava Chow, list of people who have had commit access](https://bitcointalk.org/index.php?topic=1774750.0).
- Bitcoin Core [pull request 4351](https://github.com/bitcoin/bitcoin/pull/4351) (2014), [pull request 35569](https://github.com/bitcoin/bitcoin/pull/35569) (2026), and [pull request 25524](https://github.com/bitcoin/bitcoin/pull/25524) (2022).
- [Murch's 2026 motion to remove Luke Dashjr as a BIP editor](https://groups.google.com/g/bitcoindev/c/knbv3MFwlvU).
