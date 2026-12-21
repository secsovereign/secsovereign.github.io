# Who Controls Bitcoin

## Merge authority is capturable architecture

*A reference document for analytical reasoning about Bitcoin governance*

**Note on “one codebase” and node counts.** Reachable-node surveys in the 2025 to mid-2026 window often split clients (e.g. Bitcoin Core vs Knots; percentages shift with time and methodology). This document uses **99%** and **single lineage** to mean software traceable to the **Bitcoin Core codebase** (the Core project plus Core-derived forks that remain on Bitcoin), not a claim about every machine running the branded “bitcoind” binary. The structural claim is near-monoculture of that lineage and concentrated merge authority over its upstream. On 12 November 2026 the same lineage was about 90% Core and about 9.5% Knots family.

---

## Contents

- [I. The Premise](#i-the-premise)
  - [Developers set the default](#developers-set-the-default)
  - [Exchanges and custodians decide which chain gets the name](#exchanges-and-custodians-decide-which-chain-gets-the-name)
  - [Miners decide what goes into blocks](#miners-decide-what-goes-into-blocks)
  - [Each group can block the others, so consensus freezes](#each-group-can-block-the-others-so-consensus-freezes)
  - [The three groups are tied together by money and ownership](#the-three-groups-are-tied-together-by-money-and-ownership)
  - [Everyone else holds keys under rules they don't set](#everyone-else-holds-keys-under-rules-they-don-t-set)
  - [A crisis lets a few people decide quickly](#a-crisis-lets-a-few-people-decide-quickly)
- [II. The Governance Reality](#ii-the-governance-reality)
- [III. The Funding Map](#iii-the-funding-map)
- [IV. The Personnel Revolving Door](#iv-the-personnel-revolving-door)
- [V. The Adversarial Layer: When Conflicts Become Visible](#v-the-adversarial-layer-when-conflicts-become-visible)
- [VI. The No-Spec Moat and Why It Matters](#vi-the-no-spec-moat-and-why-it-matters)
- [VII. The Structural Argument in Summary](#vii-the-structural-argument-in-summary)

---

## I. The Premise

Three small groups can move Bitcoin, and only one of them writes the default. Developers write the software that nearly every node runs, and so far the other two have followed it. Exchanges, custodians and fund sponsors decide which chain carries the name and the liquidity in a split. A majority of miners can enforce a stricter rule on everyone else. They decide what goes into each block, and they cannot loosen the rules.

None of the three can stop the other two without risking a chain split, so contested changes to the consensus rules stall. The power that does get used moves to places where one group can act alone, in relay policy, block templates and what custodians let their customers do. That standoff only checks anyone while the three groups stay separate, and the money and ownership running between them keeps growing. Everyone else holds keys under rules they did not set, with no independently written client in wide use to switch to.

### Developers set the default

Developers control what ships, and what ships is what almost everyone runs. Bitcoin Core runs on about 90% of reachable nodes (*[Bitcoin Decentralization: The Dependency Graph](/articles/bitcoin-decentralization-dependency-graph)*), and five people hold its merge keys. Section II has the merge concentration, and Section III has the funding behind it.

The network has never adopted a written specification of the consensus rules, so the dominant program defines them by default. An alternative client cannot prove it follows the same rules without matching Core's behavior, and every earlier serious attempt, btcd among them, was eventually caught diverging. That makes Core's choices the network's starting point, including which proposals reach review and which sit unmerged for years.

The limit on this power is that nobody is forced to upgrade. In May 2026 only about 16% of nodes ran Core v30, the release that raised the `OP_RETURN` limit ([Clark Moody](https://bitcoin.clarkmoody.com/dashboard/)). Operators can lag or pick a different policy fork, but in 2025 the fork they picked, Knots, was still Core's code. They can refuse a release, and no separately written client is yet in wide enough use to switch to.

### Exchanges and custodians decide which chain gets the name

When chains split, the businesses holding users' coins decide which one is called Bitcoin and which one gets liquidity. Developers can refuse to merge a change, but they cannot stop those businesses from running other code and calling it Bitcoin.

In the March 2013 split the deciding weight was where the economy ran. Most users and the services built on bitcoind were still on version 0.7. Developers backed that chain. BTCGuild and Slush downgraded their pools by hand ([BIP 50](https://github.com/bitcoin/bips/blob/master/bip-0050.mediawiki)). The split lasted about six hours ([Bitcoin Magazine](https://bitcoinmagazine.com/articles/bitcoin-network-shaken-by-blockchain-fork-1363144448/)). In 2017 miners and businesses signed the New York Agreement, a private deal outside Core's process, to activate SegWit and then double the block size by hard fork on separate code called btc1. SegWit activated. On November 8, 2017 the signers suspended the hard fork ([Digital Currency Group](https://dcgco.medium.com/bitcoin-scaling-agreement-at-consensus-2017-133521fe9a77)). When Luke's BLAKE2b fork launched in 2026, no major exchange listed it (*[Bitcoin Has Governance](/articles/bitcoin-has-governance)*).

These businesses often choose to hand the decision to someone else. Bitfinex's 2017 terms for the SegWit2x split defined the real Bitcoin as the chain following the rules "set out from time to time in the repository https://github.com/bitcoin/bitcoin" ([terms as posted](https://www.reddit.com/r/Bitcoin/comments/74jd9k/in_the_case_of_two_chains_bitfinex_will_list_the/)). The Winklevoss ETF filing that year handed it to hashrate, the chain with the most cumulative difficulty over 48 hours ([filing excerpt](https://www.reddit.com/r/Bitcoin/comments/75rjuk/etf_coin_support_criteria_in_a_fork/)). BlackRock's IBIT prospectus says "the Sponsor shall determine" which network counts, with no guarantee it picks the most valuable fork ([Protos](https://protos.com/if-bitcoin-forks-the-spot-etfs-could-choose-the-winner/)). US spot ETFs held $111.09 billion in net assets on October 8, 2026 ([edgeX](https://pro.edgex.exchange/en-US/news/article/us-bitcoin-etf-assets-inflows-2026)), and Coinbase is custodian for more than 80% of US spot bitcoin ETF assets ([CryptoSlate](https://cryptoslate.com/?p=528753)). A handful of sponsors and one custodian now carry most of the weight on the name.

### Miners decide what goes into blocks

A majority of hashrate can add a rule to Bitcoin without asking anyone. A soft fork only tightens the rules, so nodes that never upgraded still accept the resulting blocks ([Mastering Bitcoin](https://github.com/bitcoinbook/bitcoinbook)). If pools holding most of the hashrate orphan every block containing some kind of transaction, that transaction is effectively banned, and no node operator has to agree. Mike Hearn made the point in 2014. Node operators believed miners only decide the order of transactions, and a soft fork breaks that guarantee ([PR #5000](https://github.com/bitcoin/bitcoin/pull/5000)).

Few hands hold that lever. In the seven days ending November 28, 2026, Foundry mined about 24.7% of blocks and AntPool about 23.1%, and the top five pools mined about 80%. Under Stratum V1, which still carries most hashrate, the pool picks every transaction. F2Pool has already filtered transactions once and reversed only after public pressure.

Miners also move the default from below. In 2025 PR #33106 cut Core's minimum relay fee tenfold to 0.1 sat/vB ([PR #33106](https://github.com/bitcoin/bitcoin/pull/33106)). The stated reason was the exchange rate, and reviewers backed it because pools were already mining those transactions. One commenter warned that the five or six pool operators involved "might enforce a blacklist under duress." Miners cannot loosen the rules, since nodes reject blocks that break them, and they declined to back BIP-110. Inside those limits they shape both the blocks and the software that relays transactions to them.

### Each group can block the others, so consensus freezes

A consensus change that needs new software to validate needs all three groups, and any one of them can stop it. Developers stop it by keeping it out of the default, which leaves its backers to split off on other code. Miners stop a soft fork by refusing to signal or mine it, which left BIP-110's backers on a minority chain after signaling peaked at 2.53% against a 55% threshold. Exchanges and custodians stop a fork by refusing to list it or credit it. A stricter rule enforced by a hashrate majority is the one change that needs nobody's software, and the economy's only answer to it is to fork away from that hashrate, the costliest move any group has.

The blocksize war showed what happens when they disagree. It took 2015 to 2017, and every option was blocked except SegWit. The capacity hard fork was dropped and Bitcoin Cash left. Taproot shipped in 2021 because nobody with a veto opposed it, and even then the activation method was settled through pull requests inside Core. Changes that pass are the ones none of the three groups objects to.

With consensus frozen, the changes that do happen are ones a single group can make alone. Developers changed relay policy in 2025 by raising the `OP_RETURN` default and cutting the minimum relay fee. Pools choose what goes into each template. Custodians decide what customers can withdraw, and fund sponsors decide which chain the shares will track. None of these needs the other two groups to agree.

### The three groups are tied together by money and ownership

The standoff only protects anyone while the three groups have separate interests, and the ties between them are growing. Section III maps developer funding in full. Three ties cross between the groups. None of them shows coordination, and none is needed for the check to weaken.

**Fund money pays for the developer pipeline.** VanEck gives Brink 5% of its spot ETF profits, and Coinbase has given Brink $3.6 million while custodying most US spot ETF bitcoin. Brink funded the maintainer who merged 56% of Core changes in 2025, and nearly every developer who became a maintainer after 2022 went through Brink first.

**The largest pool shares an owner with a fund sponsor.** Digital Currency Group owns Foundry and Grayscale, and DCG convened the 2017 New York Agreement, the industry deal that tried to change consensus outside Core.

**The sponsor keeps the fork choice.** IBIT's prospectus gives its sponsor the call on which chain counts in a hard fork.

The people who pay for the default and the people who would choose the chain in a split increasingly overlap. Bitcoin is capturable rather than captured, and the line between the two is whether these groups stay independent of each other. Each tie above moves them closer.

### Everyone else holds keys under rules they don't set

A private key controls coins only for as long as the rules keep honoring it, and holders do not set the rules. BIP-361, assigned a number in February 2026, would first stop payments to quantum-vulnerable addresses and then, two years later, restrict spending from them ([BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)). It counts keys that never migrate and stay unspendable as a benefit, calling the result supply discipline. Chaincode estimates 4 to 10 million BTC is potentially exposed ([Chaincode report](https://chaincode.com/bitcoin-post-quantum.pdf)).

Running a node does not change that. A node checks every block, but a soft fork tightens the rules without asking it, and the node keeps following the chain. Refusing a release only moves an operator to another build of Core's code, as the move to Knots showed. Core's June 2025 relay statement names the freedom to run any software as the network's main safeguard against coercion ([Bitcoin Core](https://bitcoincore.org/en/2025/06/06/relay-statement/)). No independently written client is in wide use to make that freedom real, and the only exit dissenters have found is a new proof of work that no major exchange listed.

Holders with coins at an exchange or in an ETF have less. They cannot refuse a release, and in a split the sponsor or custodian chooses their chain.

### A crisis lets a few people decide quickly

The standoff holds until an emergency makes waiting look more dangerous than acting. Then the decisions are made by whoever can act fastest, which is the concentrated part of each group.

CVE-2018-17144 shows how small that room is. On September 17, 2018 an outside developer reported a crash bug to three Core developers and two people at other projects. Within three hours Matt Corallo found it could also create bitcoin from nothing. He reached Slush Pool's CEO and CTO, and the pool upgraded before the patch was public. Mara van der Laan, then known as Wladimir, merged the fix about eight and a half hours after the report, and the inflation half was withheld while miners and businesses upgraded ([Bitcoin Core disclosure](https://bitcoincore.org/en/2018/09/20/notice/)). The response worked, and about a dozen people made it. The 2013 split was settled the same way within about six hours, in what a Princeton analysis called centralized decision-making that saved the day.

Quantum risk is the next candidate for that room. On December 7, 2026, ten developers posted a backup signature design on Delving Bitcoin with P-521 and SHRINCS spending paths ([TheStreet](https://www.thestreet.com/crypto/markets/bitcoin-developers-unveil-plan-b-amid-ai-quantum-fears)). Bitcoin had fallen below $50,000, and theoretical papers on lattice cryptography were circulating. No attack on Bitcoin's signatures has been shown. Nine firms, including BlackRock, Coinbase, Fidelity, Strategy and Galaxy, pledged to help fund, review and test the design. The design leaves existing coins where they are. Developers drafting a consensus change three days after a price drop, with the largest fund sponsor and custodian pledging to fund the review, is the alignment that removes the standoff's check. Whether a freeze like BIP-361 follows, and on what timeline, would be settled by the people in that room.

The fixes for each group are in *[Bitcoin Decentralization: The Dependency Graph](/articles/bitcoin-decentralization-dependency-graph)* and *[What Has to Happen, and in What Order](/articles/making-core-irrelevant)*. The sections below start with the developer group, because its default is the one the other two groups have so far chosen to follow.

---

## II. The Governance Reality

### The Implementation Monopoly

When the same upstream lineage supplies almost all economically relevant consensus nodes, **the distinction between Bitcoin the network and “whatever Bitcoin Core’s maintainers ship” becomes practically meaningless for what operators run.** The money rules are still what every node enforces. The program that holds those rules is still what that lineage releases. This is not a theoretical concern. CVE-2018-17144, an inflation bug that could have allowed Bitcoin to be created out of thin air, was in releases from 0.15.0 through 0.16.2, about a year. It sat unused on the chain. Another implementation replaying those blocks would have matched Core. Someone had to read the code to find it. The bug was in Core. **Core's monopoly is what made it dangerous.** Common defenses of that monopoly are addressed in *[Bitcoin Core: The Biggest Fallacies](/articles/bitcoin-core-the-biggest-fallacies)*.

A common objection points to miners: they may run any consensus-compatible software and need not adopt every release. That permission is real; the practiced behavior is not a distributed audit. Industrial mining largely follows operational defaults: pool infrastructure, hosting providers, and routine upgrades to stay compatible with peers and with the dominant client, rather than a deliberate, release-by-release review of consensus changes by the majority of hash rate. **A veto almost no one pays the cost to exercise is not the same as decentralized control over what merges.**

Bitcoin Core has never produced a formal mathematical specification of its consensus rules, and the network has never adopted one. Producing one inside Core's process has been attempted for years without meaningful progress toward an adopted specification. Without a specification, every alternative implementation must reverse-engineer undocumented behavior from Core itself, which means treating Core as the source of the rules even when the other program is built differently. That is not an accident. **Unspecified behavior creates a structural barrier to competition** that cannot be resolved without an independent mathematical specification. The absence of a spec is the mechanism that makes the implementation monopoly self-perpetuating. For the case for a human-readable formal specification, see *[Why Bitcoin Needs a Specification](/articles/why-bitcoin-needs-a-specification)*.

### The Merge Authority Structure

Seventeen years of Bitcoin Core governance data in [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research) document a **PR-weighted contribution Gini coefficient of ~0.851** historical / **~0.834** recent (and similarly extreme concentration in reviews, Gini ~0.92), with the **top three merger roles accounting for 81.1% of all-time historical merges** in the full-history rollup ([`findings/EXECUTIVE_SUMMARY.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/EXECUTIVE_SUMMARY.md), [`findings/GINI_COEFFICIENT_EXPLANATION.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/GINI_COEFFICIENT_EXPLANATION.md)). **Merge and commit permissions on [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) are authoritative;** the live roster is currently **five** merge holders. The structural point is unchanged: **a small, fixed-capacity set** of people can land code in the reference implementation, and **their institutional ties overlap the funding map**, including Chaincode employment, Brink grants, Spiral (Block’s Bitcoin arm), Localhost-style hosts, and similar channels. These are not anonymous volunteers in the aggregate; they are employees and grantees of a **small, identifiable** set of institutions, and those institutions have financial entanglements with commercial operations that benefit from specific protocol directions.

The informal merge authority structure means there is no formal process, no published criteria, and no accountability mechanism for what gets merged and what does not. Core developers disclaim ownership and authority over Bitcoin while exercising exactly that authority through PR closure and moderation. When critics name conflicts of interest on GitHub, they get moderated off. **That is not the behavior of a commons with no governance. That is governance defending itself.** Section V traces one contested change end to end.

Brink's own [Engineering Impact Report 2025](https://brink.dev/blog/2026/03/26/engineering-impact-report-2025/) documents that Michael Ford ("fanquake") merged **half of all pull requests in calendar year 2025** and led every major release from v28.1 through v30.0, published by the institution paying his salary as a funding success. The **2022+ window (5,747 merged PRs)** in [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research) shows the same shape (**50.2%** top-1, **70.4%** top-two, **82.2%** top-3; [`findings/GOVERNANCE_FRAMES.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/GOVERNANCE_FRAMES.md)). Those three percentages are not interchangeable. All-time top-three is 81.1%. 2022+ top-1 is 50.2%. Brink 2025 is half of all pull requests.

Fanquake also nominated Gloria Zhao for maintainership in June 2022, six months after Zhao had publicly endorsed expanding his GitHub owner permissions, including the ability to block accounts.

Since 2022 the named merger counts are fanquake 2,884, achow101 1,162, maflcko 676, glozow 313, sedited 262. Merge data keys on GitHub logins, which are unique.

Share of each author's merged work, since 2022, that passed through fanquake: theuni 73.3%, hebasto 72.7%, fanquake (self) 68.3%, willcl-ark 62.7%, maflcko 62.6%, sedited 53.7%, achow101 52.3%, glozow 52.0%. These are observational counts. Nobody is an appointed deputy. The MAINTAINERS file is a roster. The merge graph is the org chart.

Self-merge is **25.5%** of maintainer-authored merges. **45.1%** of those carry zero review, which is **11.6%** of all maintainer merges. Non-maintainers self-merge at 0%, being unable to. The spread is the argument. laanwj 77.1%, fanquake 50.4%, maflcko 35.0%. Five maintainers with over 1,200 merges between them have never self-merged. The "ordinary workflow" defense has to explain why most maintainers decline.

Merge authority decides what enters the codebase. Signing authority decides what users install. Of 339 releases, 286 were signed and 53 were unsigned. The source report does not explain the 53. Signing data keys on free-text names rather than logins, so three UID strings for the same person have to be collapsed. On the 282 published signer rows, Wladimir van der Laan 146 (51.8%), fanquake 55 (19.5%), Gavin Andresen 53 (18.8%), collapsed top-3 90.1%, top-5 98.6%. Four signed releases are unaccounted for in those rows, so the shares use 282 as the denominator. A previously published signer Gini of 0.545 used the unjoined name strings and does not apply to these collapsed counts.

First-PR outsider merge rate is about 29% all-time and about 16% since 2022. Established outsiders with five or more prior merges merge at about 69%. Median merge wait is 93.3 hours for maintainers and 145.4 hours for non-maintainers (1.41x). First review time is 12.3 hours versus 12.4 hours. Raw merge rates of about 80% maintainer against about 55% non-maintainer overstate the gap, because most of it is self-merge privilege rather than differential judgment. Peer-merge rates, excluding self-merges, are about 59% against 54% all-time, widening to about 63% against 51% since 2022.

### What the Quantitative Record Shows

The same research finds extreme merge concentration (authorship Gini ~0.851 historical / ~0.834 recent), high contributor churn (**90.7%** of **7,827** contributors inactive in the last year of the dump), and a pattern of governance paralysis on major protocol improvements that would have reduced dependence on the current institutional infrastructure.

That 90.7% is selection into a thin continuing core, not a dying project. Participants who never authored a PR exit at 95.3%, one-time contributors at 92.9%, PR authors at 81.6%, established authors at 58.1%, maintainers among the established set at 23.8%. High-merge-rate authors still exit at 83.0%, so quality does not retain.

Line authorship is a different ranking from merge share. On Bitcoin Core 32.1, Pieter Wuille last touched 44.2% of the non-blank lines in the consensus-rule files, and the median of those lines was last touched in 2017. The count is *[The Rules Are 7% of the Program](/articles/the-rules-are-7-percent)*.

Pair-level reviewer cohesion exists, but the joint-appearance counts are too small to treat as a voting machine ([`findings/CONFLICT_RESOLUTION_ANALYSIS.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/CONFLICT_RESOLUTION_ANALYSIS.md), [`findings/EXECUTIVE_SUMMARY.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/EXECUTIVE_SUMMARY.md)). Informal channels put topics on the table and GitHub finalizes. That flow was ~0.55 in the SegWit and Taproot years and **0.002** after 2022 ([`findings/GOVERNANCE_FRAMES.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/GOVERNANCE_FRAMES.md)). BIP-repo merge power is not Core merge power: **443** unique BIP mergers versus **23** on Core, and only **two** people sit in both top tens. For how paralysis became the durable outcome of the blocksize war, see *[Governance Paralysis Was The Victory](/articles/governance-paralysis-was-the-victory)*; for the stalled-proposals evidence list, see *[What Bitcoin's Stalled Proposals Tell You](/articles/what-bitcoins-stalled-proposals-tell-you)*. Review activity Gini sits near **0.92**. Many people review; almost nobody merges. Contributor accounts in Section III describe how funding dependency and institutional geography further narrow who sustains engagement in that dataset.


<figure class="article-chart chart-stackbar">
<div class="chart-heading">Historical merge share (Bitcoin Core, full-history rollup)</div>
<div class="stackbar" role="img" aria-label="Top three merger roles accounted for 81 percent of merges; all other contributors 19 percent">
<span class="stack-seg stack-major" style="width:81%">81%</span>
<span class="stack-seg stack-minor" style="width:19%">19%</span>
</div>
<div class="stackbar-legend">
<span><strong style="color:var(--primary)">■</strong> Top 3 merger roles</span>
<span><strong style="color:var(--border)">■</strong> All other contributors</span>
</div>
<dl class="chart-stats">
<div><dt>PR-weighted Gini</dt><dd>~0.851</dd></div>
<div><dt>Merge holders today</dt><dd>5 on bitcoin/bitcoin</dd></div>
</dl>
<figcaption>Merge concentration from <a href="https://github.com/secsovereign/bitcoin-governance-research">Bitcoin Governance Research</a>. A handful of accounts land most code in the reference client.</figcaption>
</figure>

<figure class="article-chart chart-intensity">
<div class="chart-heading">L1 protocol funding per $1T native market cap (approx.)</div>
<div class="intensity-row">
<span class="intensity-name">Bitcoin</span>
<div class="intensity-wrap">
<div class="intensity-track" aria-hidden="true"><span class="intensity-fill" style="width:3.4%"></span></div>
<span class="intensity-value">$4.2M</span>
</div>
</div>
<div class="intensity-row">
<span class="intensity-name">Polkadot</span>
<div class="intensity-wrap">
<div class="intensity-track" aria-hidden="true"><span class="intensity-fill intensity-alt" style="width:0.6%"></span></div>
<span class="intensity-value">~$0.7M</span>
</div>
</div>
<div class="intensity-row">
<span class="intensity-name">Ethereum</span>
<div class="intensity-wrap">
<div class="intensity-track" aria-hidden="true"><span class="intensity-fill" style="width:100%"></span></div>
<span class="intensity-value">~$125M</span>
</div>
</div>
<figcaption>Protocol-layer grants only. Bitcoin ~$8.4M (2023) on ~$2T cap; Polkadot ~$16.8M (2024) on ~$24B cap; Ethereum ~$50M (2024) on ~$400B cap. Normalized for apples-to-apples comparison.</figcaption>
</figure>

<figure class="article-chart chart-gini">
<div class="chart-heading">Concentration indexes (0 = equal share, 1 = one actor)</div>
<div class="intensity-row">
<span class="intensity-name">PR contribution</span>
<div class="intensity-wrap">
<div class="intensity-track" aria-hidden="true"><span class="intensity-fill" style="width:85.1%"></span></div>
<span class="intensity-value">0.851</span>
</div>
</div>
<div class="intensity-row">
<span class="intensity-name">PR reviews</span>
<div class="intensity-wrap">
<div class="intensity-track" aria-hidden="true"><span class="intensity-fill intensity-review" style="width:92%"></span></div>
<span class="intensity-value">~0.92</span>
</div>
</div>
<figcaption>PR-weighted Gini from <a href="https://github.com/secsovereign/bitcoin-governance-research">Bitcoin Governance Research</a>. Review activity concentrates even more than authorship.</figcaption>
</figure>

<figure class="article-chart chart-stackbar">
<div class="chart-heading">Qualifying contributors: sustained engagement</div>
<div class="stackbar" role="img" aria-label="41 active contributors and 91 inactive of 132 qualifying contributors">
<span class="stack-seg stack-active" style="width:31%">41 active</span>
<span class="stack-seg stack-minor" style="width:69%">91 inactive</span>
</div>
<div class="stackbar-legend">
<span><strong style="color:var(--primary)">■</strong> Active in pipeline</span>
<span><strong style="color:var(--border)">■</strong> Inactive</span>
</div>
<dl class="chart-stats">
<div><dt>Qualifying pool</dt><dd>132 authors</dd></div>
<div><dt>Threshold</dt><dd>≥5 PRs · quality ≥0.3</dd></div>
</dl>
<figcaption>From <a href="https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/CONTRIBUTOR_TIMELINE_ANALYSIS.md"><code>findings/CONTRIBUTOR_TIMELINE_ANALYSIS.md</code></a>. High churn: most participants with meaningful PR history do not stay active.</figcaption>
</figure>

> The oligarchic structure is not a theoretical concern. It is documented across seventeen years of governance data. Reality overrides theory.

---

## III. The Funding Map

### Chaincode Labs

Founded in 2014 by Alex Morcos and Suhas Daftuar, both co-founders of Hudson River Trading, one of the world's largest high-frequency trading firms. Chaincode is self-funded by HRT trading wealth, meaning there are no external investors to disclose, but the entire operation flows from two algorithmic trading billionaires who decided to bankroll the gatekeeper layer of Bitcoin protocol development. Chaincode funds several Bitcoin Core contributors and runs the residency programs that serve as the primary pipeline into Core development.

Alex Morcos sits on the board of Coin Center, the D.C.-based cryptocurrency policy advocacy organization, giving Chaincode direct representation in the regulatory lobbying apparatus. Coin Center was itself seeded with funding from Andreessen Horowitz, Coinbase, Hudson River Trading, and Union Square Ventures. The same wealth that funds Chaincode also seeded the primary Bitcoin policy advocacy arm in Washington.

The Epstein connection is documented in the 2026 document release. A September 2014 email shows Jeremy Rubin introducing Joi Ito and Alex Morcos to Jeffrey Epstein, with Rubin writing that Morcos was a primary donor who helped organize fundraising. A 2016 email shows Rubin explicitly positioning Chaincode to Epstein as a prime example of innovative crypto R&D, with plans for a face-to-face meeting in New York. Epstein's web of influence extended through MIT's Digital Currency Initiative, which in 2015 became the institutional home for Bitcoin Core developers after the Bitcoin Foundation's collapse, with Epstein having donated $525,000 specifically earmarked for the DCI. The rescue of Bitcoin Core's institutional infrastructure after the Foundation's bankruptcy ran through an institution Epstein had directly funded.

Adam Jonas, Chaincode's current CEO, is documented as the intellectual architect of Brink, not merely a parallel figure. On October 16, 2020 (38 days before Brink's public launch), Jonas published a post arguing for a trusted nonprofit intermediary to fund Core developers, followed two days later by a detailed operational blueprint including IRS process, approval timelines, and template filings. His closing line was "Please do this." On launch day, Newbery acknowledged Jonas publicly: "Your initial research was what got the whole thing started." That acknowledgment does not appear in any Brink public materials, its IRS filings, or its launch press coverage. Jonas had also been hired into Chaincode by Newbery, his prior professional background being educational program design at the Flatiron School, not Bitcoin development. Newbery's stated reason for hiring him: "Jonas's background is in education. He was working in the Flatiron School and managing teams and projects there." The developer pipeline's chief architect was selected for program design expertise, not technical Bitcoin knowledge.

### Blockstream

Founded in 2014 by Bitcoin Core developers Gregory Maxwell, Pieter Wuille, Matt Corallo, Jorge Timon, and Mark Friedenbach, alongside Adam Back and venture capitalist Austin Hill. The founding team is literally drawn from the Bitcoin Core maintainer class, creating direct corporate interest in Core's technical direction from day one. Blockstream has raised $651 million at a $3.2 billion valuation across eight rounds, with investors including Reid Hoffman as a board member, Horizons Ventures (Li Ka-shing's fund), AXA Strategic Ventures, Digital Currency Group, Baillie Gifford, and Bitfinex. Jeffrey Epstein appears in investor databases as a Blockstream backer from the 2014 seed round, with that stake later divested due to, in the words of Adam Back, "potential conflict of interest and other concerns."

Blockstream directly employs Bitcoin Core developers. The personnel flow between Blockstream and Chaincode is continuous. Pieter Wuille co-founded Blockstream before moving to Chaincode as a full-time maintainer. Matt Corallo was an early Lightning developer at Blockstream before moving to Chaincode. Brink co-founder Mike Schmidt came from a product manager role at Blockstream. Brink's Director of Operations previously worked at Chaincode. These are not coincidences. They are the personnel structure of a tightly integrated institutional network.

### Brink

Founded in 2020 by John Newbery, who came out of Chaincode Labs, and Mike Schmidt, who came from Blockstream. Seeded by John Pfeffer and Wences Casares. Major subsequent donors include Coinbase ($3.6 million), Jack Dorsey's StartSmall initiative ($5 million over five years), and VanEck (5% of spot Bitcoin ETF profits). **Several** sitting Bitcoin Core maintainers have been funded through Brink. Nearly every developer who has entered the Core maintainer class since 2022 passed through Brink's fellowship or grant programs first. Brink is the primary selection filter for who gets to maintain Bitcoin's reference implementation.

Brink's Executive Director cited an independent grant committee as the governance safeguard for funding decisions, naming its members publicly on multiple occasions including Mike Schmidt, Gloria Zhao, Christian Decker, and David Harding. Zhao sat on the grant committee from March 2023 to March 2025 while simultaneously receiving Brink funding (a documented conflict of interest that was never formally managed. The committee's existence is contradicted by Brink's own federal filings: Schedule O of every IRS Form 990 from FY2020 through FY2023 states "The Organization did not have committees." The FY2023 filing carrying that declaration was submitted to the IRS in November 2024, ten months after Schmidt had publicly named the committee's members. Schmidt's explanation) that the committee is "Non-Governing" and therefore outside the 990's reporting requirement, is accompanied by the confirmation from Brink board member Jonathan Bier that no grant committee recommendation has ever been rejected.

Brink's founding decision, the selection of Gloria Zhao as its first fellow in December 2020, was made by a three-person board: Newbery, Schmidt, and Harding. Newbery had recruited Zhao, introduced her to the network, arranged her first meetings, and mentored her through nine months of development work before casting one of the three votes that made her Brink's first fellow. No conflict-of-interest process was followed. Two board members confirmed independently that no recusal was suggested or occurred. Harding, the third board member, had five months later co-designed the campaign to remove Luke Dashjr as BIP editor, a campaign Newbery publicly ACKed on the mailing list.

In December 2021, Newbery departed from both Brink and Bitcoin Core. According to two independent sources, the departure was not voluntary. Brink's IRS filing for FY2021 records the anomaly: Newbery received $359,044 in compensation that year (the largest single payment in Brink's documented history) compared to $0 the prior year. Schmidt's explanation is that this was deferred founding compensation. Whether any portion constitutes severance for an involuntary departure has not been confirmed or denied on the record.

John Pfeffer, one of Brink's founding donors, also invested in Alpen Labs, a ZK rollup project building on Bitcoin. Wences Casares, the other founding donor, also invested in Alpen Labs and is a founding donor to Localhost Research, the organization now housing two Bitcoin Core maintainers. These are people simultaneously funding the developers who govern the base layer and investing in commercial operations whose success depends on how those developers govern it.

Brink documents the first tier. In a later return appearance on The Bitcoin Infinity Show (2026), Jon Atack said he asked a South African contributor how he had become maintainer without a fixed desk at Chaincode, Brink, or Blockstream. Atack quoted the reply: the contributor had rotated through Core-affiliated offices on a roughly three month cycle, visiting every institution and every key person in turn. Nothing in Core's published process requires office rotation. Developers who will not relocate or stay on the road continuously are filtered out by geography and institutional access before technical merit gets a full hearing.

Contributors outside the funded pipeline describe a parallel filter: grant renewal pressure, inferred editorial lines, and decline after raising objections the institutions find inconvenient. See [§V](#suppression-and-exclusion) for documented cases.

### OpenSats and the Dorsey Concentration Problem

OpenSats operates with a nine-person volunteer board and presents itself as a decentralized funding vehicle. In 2024 it received $23.6 million in donations, of which $21 million, roughly 90%, came from Jack Dorsey's StartSmall initiative alone.


<figure class="article-chart chart-stackbar">
<div class="chart-heading">OpenSats 2024 donations by source</div>
<div class="stackbar" role="img" aria-label="90 percent from StartSmall, 10 percent from all other donors">
<span class="stack-seg stack-major" style="width:90%">StartSmall 90%</span>
<span class="stack-seg stack-minor" style="width:10%">Other 10%</span>
</div>
<dl class="chart-stats">
<div><dt>StartSmall (Dorsey)</dt><dd>~$21M</dd></div>
<div><dt>Total raised</dt><dd>$23.6M</dd></div>
</dl>
<figcaption>Single-donor concentration in the primary public grant channel.</figcaption>
</figure>

Dorsey's footprint across Bitcoin's governance infrastructure is wider than any other single actor. He is the dominant funder of OpenSats, a major donor to Brink, and the founder of Spiral, which **directly employs at least one Bitcoin Core maintainer with merge access**. He has also donated tens of millions to the Human Rights Foundation's Bitcoin Development Fund and Btrust. That means Dorsey's money touches a sitting maintainer directly through Spiral, the primary developer grant organization at 90% of its funding, and multiple secondary grant channels simultaneously. A single donor with that reach across the governance infrastructure represents a structural concentration of influence that has no parallel in Bitcoin's development history.

The 2140 Foundation, another organization appearing on "decentralization" slides, adds a further data point. Its co-founder thanked OpenSats, HRF, and Schmidt personally by name at its launch event: "as a personal shoutout I also want to mention Mike Schmidt from Brink." The organization cited as evidence of funding diversification credited Brink's director for its existence. Its primary sponsor is OKX, which also funds Brink, Vinteum, and direct grants to individual developers including Amiti Uttarwar and Marco Falke. One exchange funder; multiple logos on the same slide.

### Localhost Research

Launched in late 2024 with founding donors Mark Casey and Wences Casares and board members Matt Corallo and Denise Terry. Casares is simultaneously a founding donor to Brink, an investor in Alpen Labs (a ZK-rollup project), and now a founding donor to Localhost (the same funder appearing at both ends of the funding pipeline across multiple institutions. Casey is also a founding donor to Brink. Two logos on any decentralization slide; two funders behind both. Corallo, who sits on Localhost's board, previously co-founded Chaincode's developer residency before handing it to Newbery, worked at Blockstream, and is now a Spiral employee) connecting Localhost's governance directly into the full institutional chain. Localhost co-founder Ava Chow held Bitcoin Core merge access while housed there; Localhost co-founder Mark Erhardt ("Murch") co-hosts the Bitcoin Optech weekly podcast with Brink's Executive Director Mike Schmidt.


<figure class="article-chart">
<div class="chart-heading">Funding and hosting institutions (§III)</div>
<table class="chart-matrix">
<thead>
<tr><th>Institution</th><th>Founded</th><th>Role in Core governance</th><th>Headline figures / ties</th></tr>
</thead>
<tbody>
<tr><td>Chaincode Labs</td><td>2014</td><td>Funds Core contributors; residency pipeline</td><td>HRT self-funded; Morcos on Coin Center board</td></tr>
<tr><td>Blockstream</td><td>2014</td><td>Employs Core developers; L2 commercial interests</td><td>$651M raised; founding team from maintainer class</td></tr>
<tr><td>Brink</td><td>2020</td><td>Grants, fellowships; maintainer selection filter</td><td>Coinbase $3.6M; StartSmall $5M/5yr; VanEck ETF share</td></tr>
<tr><td>OpenSats</td><td>2020</td><td>Primary public grant channel</td><td>$23.6M raised (2024); ~90% StartSmall (Dorsey)</td></tr>
<tr><td>Spiral (Block)</td><td>2021</td><td>Direct employer of Core maintainer(s)</td><td>Dorsey; merge access on payroll</td></tr>
<tr><td>Localhost Research</td><td>2024</td><td>Hosts Core maintainers</td><td>Casares, Casey donors; Chow merge access while housed</td></tr>
</tbody>
</table>
<figcaption>Funding and hosting institutions (§III). Narrative detail and primary sources in subsections above.</figcaption>
</figure>

### The Connective Tissue

Bitcoin Optech serves a function the institutional table does not fully capture. Founded in 2018 and seeded by Wences Casares, John Pfeffer, and Alex Morcos (the same funders who would later seed Brink), Optech operates as the primary technical communication infrastructure of the network. Its weekly newsletter and recap podcast are co-hosted by Mike Schmidt (Brink's Executive Director) and Mark Erhardt ("Murch," Chaincode employee and Localhost co-founder). Steve Lee, Optech's co-founder, described its political function explicitly at founding: it was built in part to facilitate the "post-SegWit2X healing process." It is simultaneously a technical newsletter and an institutional bridge. The same two people who appear across the most consequential governance decisions (Schmidt at Brink, Murch at Chaincode and Localhost) share a microphone every week, framing the development narrative for the broader ecosystem. When the OP_RETURN uncap direction was set at the May 1, 2025 IRC meeting, Murch offered Optech as the communications vehicle before the meeting had ended. Schmidt hosted the Optech podcast the following week, presenting the change as a neutral technical correction. The communications infrastructure and the governance infrastructure are operated by the same personnel.

---

## IV. The Personnel Revolving Door


<figure class="article-chart chart-network">
<div class="chart-heading">Institutional funding map (schematic)</div>
<ul class="fund-network" aria-label="Funding institutions with overlapping personnel and grant paths to Bitcoin Core maintainers">
<li class="net-tier">
<span class="net-node">Chaincode</span>
<span class="net-conn" aria-hidden="true">↔</span>
<span class="net-node">Blockstream</span>
</li>
<li class="net-tier net-tier-bridge"><span class="net-bridge">shared founders · cross-employment</span></li>
<li class="net-tier">
<span class="net-node">Brink</span>
<span class="net-conn" aria-hidden="true">·</span>
<span class="net-node">OpenSats <span class="net-tag">~90% Dorsey</span></span>
</li>
<li class="net-tier net-tier-bridge"><span class="net-bridge">grants · fellowships · board overlap</span></li>
<li class="net-tier">
<span class="net-node">Spiral</span>
<span class="net-conn" aria-hidden="true">·</span>
<span class="net-node">Localhost</span>
</li>
<li class="net-tier net-tier-target">
<span class="net-node net-node-target">Core maintainers · merge access</span>
</li>
</ul>
<figcaption>Schematic, not exhaustive. Shows documented employment, grant, hosting, and donor concentration described in §III–IV.</figcaption>
</figure>

The pattern is not incidental. The people who fund Bitcoin Core development circulate through the same small set of institutions. Blockstream founders become Chaincode employees. Chaincode alumni found Brink. Brink's co-founder came from Blockstream. Brink's operations director came from Chaincode. **Current** merge holders map onto that same map (**Chaincode payroll, Localhost-style hosting, Spiral, Brink-funded paths**) in combinations that shift over time but **do not** dissolve the concentration. The governance research underlying these findings is published in [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research). The people deciding what ships in Bitcoin Core are employees and grantees of institutions whose founders and funders have direct financial interests in specific protocol directions. Contributor accounts of grant pressure and geographic filtering in Section III describe how that map operates from inside the pipeline.

The mechanism operating behind the revolving door is documented in primary sources with unusual specificity. The Optech dinner series, co-founded and organized by Newbery, functioned as a recruitment venue. Amiti Uttarwar met Newbery at an Optech dinner in early 2019, she had previously applied to Chaincode's residency and been rejected. After the dinner, she applied again and was accepted, to a cohort Newbery himself co-organized. Her first grant from Xapo was, by her own account, arranged by Newbery and Jonas. Her Chaincode mentor during the residency, AJ Towns, was simultaneously her manager at Xapo. The mentorship relationship converted directly into an employment relationship at the same institution.

Gloria Zhao's recruitment followed a parallel track. She had applied to Chaincode in 2019 and been rejected. By the end of 2019 she had decided to leave the blockchain space entirely and was planning to remove any mention of blockchain from her resume. In January 2020, Jonas cold-emailed her. Her initial response was "nah, nah, I'm good. I'm done." Jonas followed up by phone. She told him directly she was not interested. He arranged a Stanford meeting anyway. She agreed to attend partly out of curiosity. At that meeting she met Newbery and Uttarwar. Nine months of mentorship from Newbery followed, conducted in the same city. In December 2020, Newbery cast one of three votes to make her Brink's first fellow, without recusal despite recruiting and mentoring her. She became a Bitcoin Core maintainer nineteen months later.

Matt Corallo articulated the pipeline's governing principle publicly in April 2018, calling for Bitcoin community outreach to underrepresented groups, framing it as evidence-based quality improvement. He explicitly blocked a critic who called this "social-Marxist ideology." The same year he launched Chaincode's developer residency, he described recruitment as finding "alignment socially over time." When challenged in March 2026 about whether DEI had ever influenced a funding decision, he stated the criteria were intelligence, commitment, and contribution history. Both female residents of the 2019 Chaincode residency had full-time funding within weeks of completing it. No male resident did, except one who was offered a position at Chaincode directly.

[Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research) quantifies the outsider side of that pipeline: first-PR contributors merge roughly **16%** of the time since 2022, while established outsiders with five or more prior merges merge roughly **68%** ([`findings/MAINTAINER_PREMIUM_REPORT.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/MAINTAINER_PREMIUM_REPORT.md)). The gate is entry and large novel work, not a blanket block on outside contribution once established.

This network is not assembled by explicit coordination but by the normal operation of financial incentives, social trust, and institutional gravity. People fund what they understand. They hire from networks they trust. They develop intellectual frameworks that align with the interests of the institutions they work for. No individual needs to be corrupt for the architecture to be capturable. The mechanism is structural, not conspiratorial.

> Power without a name is the most dangerous kind. "Bitcoin isn't governable" is the claim that protects the people who already govern it from being held accountable. It is a capturable structure that learned to call itself freedom.

---

## V. The Adversarial Layer: When Conflicts Become Visible

The funding map in Section III is not a static diagram. When a protocol change would benefit institutions already on that map, the same personnel, communication channels, and informal merge authority can move faster than the structure moves on improvements that threaten those interests. The 2025–2026 OP_RETURN controversy is the clearest documented case: a relay-policy change that benefited VC-backed base-layer data businesses, traced from a 2023 documentation amendment through merge over broad opposition. For PR-level chronology, see [hodlonaut's CAPTURE series](https://www.citadel21.com/the-merge) and [Antoine Poinsot's account](https://antoinep.com/posts/relay_policy_drama/). For measured blockspace impact, see *[The Achievable Floor, §VI](/articles/the-achievable-floor#vi-the-actual-floor)*. For what that burden costs node operators in dollars, see *[Full Cost of Running a Bitcoin Node](/articles/full-cost-of-running-a-bitcoin-node)*.

### The OP_RETURN Arc

**Documentation and framing (2023).** In June 2023, Marco Falke (newly funded by OKCoin and Paradigm) filed PR #27832, clarifying that `-datacarriersize` measures serialized `scriptPubKey` size. The PR body does not mention inscriptions. Witness and script-path inscription fields falling outside the setting is the effect. Falke filed it; AJ Towns and Greg Sanders ACKed; Gloria Zhao reviewed it; fanquake merged it over a NACK from Peter Todd. The change was not surfaced in Bitcoin Optech's recap podcast the week it merged, hosted by Brink's Executive Director. That same month, Zhao and Murch published an Optech series arguing that on-chain data publication cannot be prevented and should not live permanently in the UTXO set. The rhetorical frame deployed against Luke Dashjr's filter patch in 2024 was published before the patch existed.

**Filter patch and CVE (2023–2024).** Dashjr filed PR #28408 in September 2023 to extend `-datacarriersize` to witness and script-path data. He was not told the documentation had been narrowed four months earlier. The bypass was assigned [CVE-2023-50428](https://nvd.nist.gov/vuln/detail/CVE-2023-50428) in December 2023. When an external contributor filed a revert in January 2024, Towns, Falke, and Zhao closed it the same day. Zhao, Murch, and Towns then rejected Dashjr's filter patch using the post-amendment definition as baseline, without disclosing that the definition had changed. GitHub Issue #29187, Core's formal record of the CVE, remained open until October 2024, when Ava Chow closed it as "completed" without fixing the underlying code.

**Administrative sweep (October 2024).** The day Antoine Poinsot joined Chaincode Labs, he posted that the CVE record was being abused and should close. The next day, at a closed CoreDev PR session, Chow closed fourteen PRs in one afternoon, including inscription-related filter patches and Issue #29187. A Chaincode engineer banned an external critic within minutes. The NIST classification was extinguished administratively, not technically.

**Commission and advocacy (spring 2025).** Poinsot proposed dropping OP_RETURN limits on bitcoin-dev in April 2025, naming a ZK rollup project in the founding footnote. Peter Todd filed PR #32359 at Poinsot's request without payment disclosure. Prominent advocates for the change held disclosed financial ties to base-layer data businesses; comments requesting disclosure on the PR thread were marked ABUSE or OFF-TOPIC and hidden.

**Merge (May–June 2025).** The May 1 IRC meeting set direction toward uncap. Sanders filed PR #32406 the next day and had it locked to collaborators within seconds of announcement. A letter signed by 31 Core contributors reframed the existing 83-byte limit as "censorship" three days before merge. Gloria Zhao (who had rejoined Chaincode on March 31) merged PR #32406 on June 9 over 21 Concept NACKs. That ratio is not an anomaly in the research corpus: **2,671** conflicts across **20,166** PRs (**13.2%**), with disagreement often resolving by merge rather than acting as a veto ([`findings/CONFLICT_RESOLUTION_ANALYSIS.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/CONFLICT_RESOLUTION_ANALYSIS.md), [`findings/TEMPORAL_ANALYSIS_REPORT.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/TEMPORAL_ANALYSIS_REPORT.md)). Non-standard OP_RETURNs on chain jumped from roughly thirty in the four months before the public campaign to over thirteen thousand in May 2025 alone, showing the prior relay rule had real deterrence effect until the campaign announced its removal.

### Conflicted Advocacy on Blockspace Policy

The OP_RETURN fight exposed a recurring pattern, not a one-off. Figures with equity in base-layer data businesses publicly opposed consensus proposals that would restrict arbitrary embedding, while promoting capacity-expansion proposals such as dynamic block size schemes that would give those businesses more headroom. Testnet and early-mainnet rollup usage had already demonstrated that data-availability demand can consume a significant fraction of Bitcoin bandwidth before full adoption. Policy positions aligned with portfolio exposure without requiring explicit coordination. For the technical taxonomy of embedding channels and what consensus can close, see *[The Achievable Floor](/articles/the-achievable-floor)*. For why treating Bitcoin as general-purpose storage is a category error regardless of governance, see *[Bitcoin Is Not a Hard Drive](/articles/bitcoin-not-a-hard-drive)*. The consensus response specified as pre-proposals: *[Permanent Data Channel Closure](/bips/permanent-data-channel-closure)*, *[Static Per-Output Miner Fee](/bips/static-per-output-miner-fee)*, and *[Dynamic Escalation of the Per-Output Miner Fee](/bips/dynamic-escalation-per-output-fee)*.

### The Dual Positioning of Brink's Founders

John Pfeffer seeded Brink at founding and invested in Alpen Labs, a competing ZK rollup building on Bitcoin. Wences Casares seeded Brink at founding, invested in Alpen Labs, and is now a founding donor to Localhost Research, which **has housed multiple** Bitcoin Core maintainers. These are people on both sides of the funding-to-grantee pipeline simultaneously, with commercial interests in protocol directions that the grantees they fund are positioned to influence. The conflict of interest is not alleged. It is structural and documented.

### Suppression and Exclusion

The suppression mechanism used in the OP_RETURN controversy had a documented origin. In May 2024, Chaincode CEO Adam Jonas authored Bitcoin Core's moderation guidelines, confirmed by IRC logs where maintainer Ava Chow told the weekly developer meeting: "ajonas wrote some moderation guidelines as a place for us to start thinking about this topic." In the same meeting, a contributor named pinheadmz revealed he had already tested the guidelines against comments from the datacarrier size policy debate using ChatGPT. Jonas published a governance framework in October 2024 codifying the principle that "those with 'skin in the game' should ultimately have the loudest voices," endorsing Signal groups as preferred coordination and dismissing public IRC as having "showed limited utility and were eventually abandoned."

[Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research) finds that closed-unmerged PRs most often die from **non-engagement**, not explicit NACK: the plurality close with **no formal review**, and in a high-prep outsider sample roughly **45%** never received one ([`findings/MAINTAINER_PREMIUM_REPORT.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/MAINTAINER_PREMIUM_REPORT.md), [`findings/EXECUTIVE_SUMMARY.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/EXECUTIVE_SUMMARY.md)). Silence is a governance outcome.

Three independent contributors who raised concerns the network found inconvenient experienced the same sequence: dismissal, sidelining, and a decline from which none fully recovered.

Jon Atack was among the five most prolific Bitcoin Core contributors globally by commit count in 2020 and 2021, despite contributing without affiliation to Chaincode, Brink, or any network institution. On [BIS #195](https://www.bitcoininfinityshow.com/bitcoin-core-from-the-inside-jon-atack-bis-195/), he explained withdrawing from co-authorship credit while pursuing Square Crypto funding to keep a low-controversy profile. In a later return appearance on The Bitcoin Infinity Show (2026), he described self-censoring for seven years while grant renewal sat in the background, Spiral declining to renew after four years, and a maintainer and senior developer going to the OpenSats board about his funding without telling him. His Brink grant application in June 2021 was rejected by phone two days after he raised a substantive objection to a PR Newbery had co-authored, an objection later vindicated. His contributions fell from top-four globally to near-silence. He described the result as "permanent doghouse status" extending to contributors who appeared friendly to him.

Vasil Dimov proposed himself as P2P and Networking maintainer in August 2022. He had built Bitcoin Core's privacy networking infrastructure including BIP155, Tor v3, and I2P support. Broad concept ACKs followed; his PR sat open for five months without comment from fanquake or Gloria Zhao despite direct public requests by name. In January 2023, achow101 switched from Concept ACK to NACK after consulting unnamed contributors privately. A cascade of retractions followed. Zhao posted her first substantive comment (five months in) framing opposition as a Brink conflict-of-interest concern, while herself a Brink grantee. Dimov closed the PR himself. The area he proposed to maintain has had no dedicated maintainer since.

Luke Dashjr has been Bitcoin's longest-serving BIP editor since 2012. In April 2021, Brink founding board member David Harding posted a formal plan including a call for Dashjr's resignation; Newbery ACKed within hours despite the motivating dispute already being resolved. Harding stated he would "continue to bring it up in every appropriate venue for years, if need be." On the OP_RETURN PRs in 2024 and 2025, Dashjr was muted. When he named a conflict of interest in a GitHub discussion thread, the commenter who supported his disclosure request was banned.

Atack summarized the pattern at PlanB Forum in early 2026: maintainerships are "practically pre-decided" by existing maintainers, and contributors who question the process get "moved out of the project."

---

## VI. The No-Spec Moat and Why It Matters

The most important structural element of the implementation monopoly is the one least discussed. Bitcoin Core has never produced a formal mathematical specification of its consensus rules. This is not an oversight but the mechanism that makes the monopoly permanent. Without a specification, any alternative implementation must reverse-engineer undocumented behavior from Core itself. This means Core remains what everyone else has to match, even for clients with a different architecture. Independent implementations are risky because a single validation bug can cause a chain split. So in practice, alternatives stay close to Core's codebase. Serious non-Core consensus implementations remain a **negligible fraction of deployed nodes** in public crawls, not enough to constitute real implementation competition, while everyone still validates against Core-shaped behavior without an independent spec. The market did not freely choose Core-derived code. It converged on the only option safe enough to run without a specification to validate against.

The "you can just fork it" response to governance critique is a non-answer in this context. A Core fork inherits the same monolithic architecture, the same implementation measured in *[The Rules Are 7% of the Program](/articles/the-rules-are-7-percent)*, the same undocumented consensus behavior, and the same governance capture vectors. New maintainers on the same throne are not a structural fix. The fix is multiple independent implementations with proven consensus compatibility and genuinely different governance structures. That requires a formal specification as the independent standard against which consensus compatibility can be proven. The absence of that specification, over seventeen years, is the structural condition that makes everything else in this document stable. See *[The Social Layer Is the Attack Surface](/articles/bitcoin-social-capture#vi-the-no-spec-moat-as-predictable-output)* for why the moat persists and *[Argument Map, Part XV](/articles/bitcoin-governance-argument-map#part-xv-what-alternatives-actually-require)* for what genuine alternatives require.

> Without a formal specification, the "you can fork it" response concedes the governance critique rather than refuting it. It acknowledges the enormous switching cost while offering it as proof that no governance problem exists.

---

## VII. The Structural Argument in Summary

Bitcoin's governance problem is not that bad people made bad decisions. **It is that the architecture is capturable regardless of who occupies the seats.** The record above is the developer group, because that default is what the other two have followed. Four components interlock inside it. Named conflicts are moderated, one class of change stalls, and another moves fast.

The no-spec moat makes implementation monopoly permanent by design. Without a formal specification, alternatives cannot prove consensus compatibility without depending on Core itself, which means the monopoly is structurally self-perpetuating.

Concentrated merge authority creates a small, identifiable group whose judgments determine what ships in the software that most of the network runs. Those judgments are not made in a vacuum. They are made by people whose salaries come from institutions with financial interests in specific outcomes.

The funding map creates layered conflicts of interest that are rarely disclosed and never institutionally managed. The same small group of funders appears on both sides of the governance relationship simultaneously, funding the developers who govern the base layer and investing in commercial operations whose success depends on how those developers govern it.

When these conflicts are named in public forums, critics are moderated off. That is not incidental but the behavior of a power structure defending itself. The combination of undisclosed conflicts, concentrated authority, and active suppression of critics is what a capturable architecture looks like in use.

The consequence is paralysis and, when paralysis fails to protect institutional interests, directed action. When the governance structure cannot process improvements that threaten the interests of the institutions funding it, those improvements die in review. [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research) documents the pattern in named dossiers: Erlay's full-protocol implementation set shows **0/7** matched PRs merged (scaffolding merges are not delivery; the open thread is a measurement fight, not silence); Dandelion's Core implementation PR closed unmerged after roughly eleven months because stem routing collided with the wallet's own RBF/CPFP and DOS surface ([`findings/STALLED_PROPOSALS_REPORT.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/STALLED_PROPOSALS_REPORT.md), [`findings/ARCHIVE_GEMS.md`](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/ARCHIVE_GEMS.md)). When the governance structure can be moved to serve those interests (as in the OP_RETURN uncap, commissioned without disclosure by a Chaincode engineer and merged by a Chaincode employee over 21 Concept NACKs) it moves in weeks. **The same structure that stalled a qualified contributor's maintainer nomination for five months through undisclosed private consultations merged the OP_RETURN uncap in 38 days from mailing list post to merge.** The half-of-pull-requests merge concentration is no longer an estimate. It is published by Brink in its own Engineering Impact Report.

Stagnation on throughput, node cost, and payment-layer competitiveness created space centralized alternatives were happy to fill. Stablecoin transaction volume now exceeds Visa annually. Those are use cases Bitcoin should own. The governance structure left Bitcoin effectively unable to compete for them.

Implementation diversity is the structural fix for that default, not a personnel change at Core. **Swapping one small maintainer cohort for another** without changing the monopoly implementation reproduces the same capture vector. For why that shape reconstructs itself from professional habit rather than from who occupies the seats, see *[The Vertical Layer Problem](/articles/the-vertical-layer-problem)*. The fix requires multiple independent implementations with proven consensus compatibility and different governance models, built from formal specifications that make the no-spec moat obsolete. That is not a small ask but exactly as hard as the governance problem predicts it would be. That fix covers the default. A sponsor still chooses which chain the shares track, and a hashrate majority can still enforce a stricter rule without new software. The ties in Section I are how one interest comes to hold more than one of those powers.

---

## Further Reading

### On secsov.com

- *[The Vertical Layer Problem](/articles/the-vertical-layer-problem)*: the consensus layer is horizontal, the software that implements it is not
- *[Bitcoin Core: The Biggest Fallacies](/articles/bitcoin-core-the-biggest-fallacies)*: refutations of common monopoly defenses
- *[Governance Paralysis Was The Victory](/articles/governance-paralysis-was-the-victory)*: blocksize war outcome and implementation diversity path
- *[The Adversarial Default](/articles/the-adversarial-default)*: defense of toxic maximalism as immune system under capturable architecture
- *[What Bitcoin's Stalled Proposals Tell You](/articles/what-bitcoins-stalled-proposals-tell-you)*: research-complete improvements that never shipped
- *[Why Bitcoin Needs a Specification](/articles/why-bitcoin-needs-a-specification)*: human-readable spec as governance infrastructure
- *[What Has to Happen, and in What Order](/articles/making-core-irrelevant)*: sequencing across the three groups that can move Bitcoin, floor/mid/ceiling through 2028
- *[Bitcoin Decentralization: The Dependency Graph](/articles/bitcoin-decentralization-dependency-graph)*: how the concentrations depend on each other, and the order that makes each next fix cheaper
- *[The Coordination Gap](/articles/bitcoins-hidden-crisis)*: social coordination vs technical consensus

### External

- [hodlonaut, "CAPTURE Article 1: The Network," Citadel21](https://www.citadel21.com/the-network), March 27, 2026
- [hodlonaut, "CAPTURE Article 2: The Lever," Citadel21](https://www.citadel21.com/the-lever), April 29, 2026
- [hodlonaut, "CAPTURE Article 3: The Merge," Citadel21](https://www.citadel21.com/the-merge), June 15, 2026
- [hodlonaut, X thread on Mike Schmidt's decentralization slide](https://x.com/hodlonaut/status/2079539699106943365), July 21, 2026
- [Bitcoin Governance Research, How to cut this corpus](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/GOVERNANCE_FRAMES.md)
- [Bitcoin Governance Research, Archive gems](https://github.com/secsovereign/bitcoin-governance-research/blob/master/findings/ARCHIVE_GEMS.md)
- [Brink Engineering Impact Report 2025](https://brink.dev/blog/2026/03/26/engineering-impact-report-2025/), March 26, 2026
- [Adam Jonas, "Evolution of Bitcoin Core Priority Projects"](https://adamjonas.com/bitcoin-core-priority-projects), October 31, 2024
- [Antoine Poinsot, "Relay policy drama"](https://antoinep.com/posts/relay_policy_drama/)
- [Renaud Cuny, "Three Years of Spam," Blockspace Weekly](https://blockspaceweekly.substack.com/p/issue-3-three-years-of-spam), December 2025
- [CVE-2023-50428, National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2023-50428)

*This document reflects analysis grounded in 17 years of Bitcoin Core governance data, public funding disclosures, documented personnel history, and primary source materials including GitHub records, funding announcements, and the 2026 Epstein document release.* Claims about specific individuals reflect documented institutional affiliations, not allegations of individual misconduct. For parallel failures where contributor reputation substituted for independent audit (hardware wallets and Core itself), see [Don't Trust, Verify](/articles/dont-trust-verify).*
