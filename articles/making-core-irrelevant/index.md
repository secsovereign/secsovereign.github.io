# What Has to Happen, and in What Order

## Contents

- [I. The Problem Statement](#i-the-problem-statement)
- [II. The Actual Terrain](#ii-the-actual-terrain)
- [III. Why Miner-First Strategies Fail](#iii-why-miner-first-strategies-fail)
- [IV. The Two Tracks and Why Both Are Required](#iv-the-two-tracks-and-why-both-are-required)
- [V. The Scenario Map](#v-the-scenario-map)
- [Cost, Effort, and Timeline](#cost-effort-and-timeline)
- [Key Uncertainties](#key-uncertainties)
- [VI. The Timeline and External Variables](#vi-the-timeline-and-external-variables)
- [VII. What Actually Has to Happen](#vii-what-actually-has-to-happen)
- [VIII. What Failure Looks Like](#viii-what-failure-looks-like)
- [IX. Conclusion](#ix-conclusion)
- [Sources](#sources)

---

Same chain, same 21 million, same proof of work, not a new coin and not a campaign to leave Bitcoin. Bitcoin has an engineering problem. One implementation controls the default that nearly every node runs. That implementation's undocumented behavior is the target every alternative has to chase. That is a single point of failure dressed as decentralization.

Bitcoin Core's review culture, release engineering, and reluctance to rush consensus changes are why the money rules have held. That record is not the dispute. The dispute is informal merge authority on a capturable architecture, concentrated funding, and an exit so costly it does not constrain who merges.

The diagnosis of the implementation monopoly and the no-spec moat is in *[Who Controls Bitcoin](/articles/bitcoin-governance)* and the *[Argument Map](/articles/bitcoin-governance-argument-map)*. The verification work is in *[Why Bitcoin Needs a Specification](/articles/why-bitcoin-needs-a-specification)*. The map of how the concentrations depend on each other is *[Bitcoin Decentralization: The Dependency Graph](/articles/bitcoin-decentralization-dependency-graph)*. This article is what has to happen, in what order, and what failure looks like.

---

## I. The Problem Statement

The numbers are public. Seventeen years of Bitcoin Core git history show a PR-weighted authorship Gini of about 0.851 historical / 0.834 recent. The top three merger accounts have executed 81.1% of all-time historical merges (50.2% / 82.2% top-1 / top-3 in the 2022+ window of 5,747 PRs). In calendar year 2025, Brink merged half of all pull requests ([Engineering Impact Report](https://brink.dev/blog/2026/03/26/engineering-impact-report-2025/)). Five people hold merge access. They are fanquake, achow101, ryanofsky, hebasto, and sedited. sedited was added on January 8, 2026, and glozow was removed on January 28, 2026. Core development drew $8.4 million in 2023 against a two trillion dollar market cap. The tables are in [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research) and *[Who Controls Bitcoin](/articles/bitcoin-governance)*.

None of this requires a conspiracy. People fund what they understand, hire from networks they trust, and select for demonstrated alignment. The architecture is capturable. Concentration is structural, not a meeting. That makes it harder to argue against and harder to fix. You cannot swap out maintainers and solve the problem. The problem is the monoculture. What keeps the monoculture in place is the absence of a formal consensus specification. That mechanism is [the no-spec moat](/articles/bitcoin-governance#vi-the-no-spec-moat-and-why-it-matters).

Without a spec, any alternative has to reverse-engineer undocumented behavior from Core itself. That ties every alternative to Core by definition. The no-spec moat is not an oversight but the thing that makes the monopoly rebuild itself every time someone tries to compete. The moat dissolves when a credible formal specification exists, and not before.

---

## II. The Actual Terrain

In the 7-day window ending November 28, 2026, Foundry held about 24.7% and AntPool about 23.1%. The top two held about 48% and the top five about 80%. Binance Pool is shutting down in November 2026. Those shares move week to week. The structure does not. A single pool in the high twenties is already large enough that a further swing matters.

The concentration that matters more is who builds the block, not who hashes it. Under Stratum V1, which still carries most of the network, the pool picks the transactions. Hashrate numbers describe who mines blocks. Template control describes who decides what goes in them. Those are different concentrations, and the second one is the censorship risk. Every miner pointing hashrate at Foundry, AntPool, F2Pool, or ViaBTC is handing transaction selection to a US or Chinese entity with its own regulators and its own business.

Stratum V2 with Job Declaration lets a miner build the template while staying in a pool so payouts stay even. The first live Job Declaration block was mined June 25, 2026 (block 955,318, DMND pool, GoMining template). In May 2026, pools with roughly three quarters of hashrate joined the Stratum V2 Working Group while general access lagged. Joining the working group is not the same as turning Job Declaration on. Job declaration is in production at DMND, Braiins, and ckpool. MARA mined its first SV2 block in November 2026. Most of the network is still on V1 with the pool picking the transactions.

The nodes tell the same story. As of May 2026, only about 16% of nodes were running Core v30 with the higher OP_RETURN limits, which is the version Core actually shipped (source: [Clark Moody dashboard](https://bitcoin.clarkmoody.com/dashboard/), May 2026). More nodes were running pre-v30 software or Knots than were running Core's own controversial change. Knots peaked at 25.45% of reachable nodes on September 14, 2025 ([Coin Dance](https://coin.dance/)). That is demand for a policy alternative, not implementation diversity. In 2025 that client was Knots, still Core's lineage on Bitcoin. Luke's Knots followed a BLAKE2b proof-of-work hard fork off Bitcoin around August 30, 2026. Core-derived forks that stayed on Bitcoin are still that lineage, which is why *[Who Controls Bitcoin](/articles/bitcoin-governance)* treats reachable-node splits as demand, not as a break in the monoculture. In late November 2026, Core was about 90% of reachable nodes and Knots about 9%. The missing piece is not demand but a separately written client that an exchange or payment processor can actually run, and a clear answer to who is liable if that client splits the chain.

Fees were about 0.63% of miner revenue in 2026. Miners earned 912 BTC in fees through November 18, 2026, against 1,720 BTC in all of 2025 ([Crypto Briefing](https://cryptobriefing.com/bitcoin-miners-lowest-transaction-fees-since-2011/)). Cluster mempool shipped in Bitcoin Core 31.0 in April 2026, so a better node offers almost no margin from template construction. The margin is in payout terms. AntPool and F2Pool list 4% on FPPS, Foundry builds its fee into the rate, and Ocean charges 2% or 1% with DATUM.

Public miners sold more than 32,000 BTC in the first quarter of 2026, more than in all of 2025. MARA sold about 13,597 BTC in the third quarter of 2026 and holds about 20,415. Core Scientific and Hut 8 have moved away from holding BTC. The few miners still holding treasuries can bridge hashrate and economic weight, and the class as a whole is leaving that role.

DCG owns Foundry, the largest pool, and also owns Grayscale, the largest Bitcoin asset manager. Fortitude Mining is trying to go public under that same roof. There is no documented funding tie between DCG and the organizations that pay Core developers. There does not have to be. Hashrate, asset management, and mining infrastructure already sit in one parent company.

---

## III. Why Miner-First Strategies Fail

Miner campaigns without the entities that actually hold value show preference. A campaign without majority hashrate does not move the protocol. SegWit activated through BIP148 pressure, the New York Agreement among miners and businesses, and BIP91 miner signaling together. Economic pressure was one of three levers. A hashrate campaign that never reaches a majority fails even when the technical case is sound. People read those failures as hashrate problems. A campaign without that majority only shows preference.

Hashrate matters. Pool decentralization matters. A hashrate majority can enforce a stricter rule without any node adopting it. Miners cannot loosen the rules, and a campaign without majority hashrate, like BIP-110, only shows preference. Push miners first, short of that majority, and you get a preference poll, not a rule change.

Implementation diversity is the precondition. Everything else waits on it. Consensus is the small part of a node. Close to 90% is not consensus. Wallet, policy, networking, index, RPC, and mempool sit in that remainder. A Core-derived client can change what it forwards. Knots did. It does not rewrite wallet, networking, and the rest of that surface as a separately designed program. A separately written client can, but only if it can prove it still enforces the same money rules. That proof is what the spec makes possible. That is why the moat dissolves when the spec exists.

---

## IV. The Two Tracks and Why Both Are Required

There are two problems. The order between them is the strategy.

The implementation problem is a specification problem first. Without a formal consensus specification, an alternative cannot prove it enforces the same rules as Core. Every serious alternative in Bitcoin's history has eventually been found to diverge. btcd accumulated documented consensus bugs across 2022-2024 after years as a clean-room Go client. Each bug was a case where the two programs would have accepted or rejected blocks differently. The point of a second implementation is to catch exactly those gaps. btcd kept being the thing that diverged. That record is in *[Governance Paralysis Was The Victory](/articles/governance-paralysis-was-the-victory)*. What a genuine alternative actually requires is in *[Argument Map, Part XV](/articles/bitcoin-governance-argument-map#part-xv-what-alternatives-actually-require)*.

Satoshi warned against a second compatible implementation and called it a menace to the network. Take that warning seriously. The risk he named was a quiet consensus mismatch that splits the chain. Formal verification alone does not close that risk. You need formal verification, fuzzing, differential testing, and property tests. That stack is the engineering answer, not a dismissal of the warning.

Bitcoin Commons is the specification and the governance model for that path. The [Orange Paper](https://thebitcoincommons.org/spec.html) is the consensus specification, Bitcoin's rules written as mathematics a person can read. Signature checks, UTXO accounting, script, and block structure are defined as objects with precise rules instead of as whatever Bitcoin Core happens to do. Any implementation can check itself against that document. That is why the Orange Paper is a public good even if BLVM is slow to reach operators. The no-spec moat dissolves when the spec exists, for the whole ecosystem, not only for nodes under Bitcoin Commons.

BLVM is the from-scratch Rust node written separately from Core, not copied from it. The BLVM consensus layer is the code that implements those rules, a bounded set of deterministic functions. Wallet, networking, and policy are not mixed into it. That isolation is what makes a proof about the money rules tractable.

The Specification Lock uses Z3 to ask whether the Rust still satisfies the contracts taken from the Orange Paper. The spec does not write the code. People write the code. The check is not required before a commit lands, and a passing check is not a proof of every function.

BLVM has replayed more than 900,000 blocks against Core with zero divergence ([differential testing record](https://docs.btcdecoded.org/blvm/development/differential-testing.html)). The usual objections about proofs and tests are answered in *[Why Bitcoin Needs a Specification](/articles/why-bitcoin-needs-a-specification)*.

Cryptographic merge authorization is the Bitcoin Commons governance rule for landing a change. It is designed and stays off until security review, key management, and community validation. The software carries explicit unreleased warnings. What exists is that foundation. Getting an exchange or payment processor to run it still takes independent security audits, extended mainnet operation, operational hardening, and legal review. That work is ahead, not behind. First institutional adoption is more likely 2028-2029 than late 2027 on an optimistic calendar.

The first question a board will ask is liability. If a formally verified alternative and Core disagree, and the chain splits, who pays? Formal verification lowers the odds of that split. It does not tell counsel who is on the hook if it happens anyway. The founders of Samourai Wallet pleaded guilty to conspiracy to operate an unlicensed money transmitting business and were sentenced in November 2025 to five years and four years ([SDNY](https://www.justice.gov/usao-sdny/pr/founders-samourai-wallet-cryptocurrency-mixing-service-sentenced-five-and-four-years)). That prosecution is the reason the liability answer has to be in hand before the first institutional meeting. The likely package is an independent audit, insurance, a staged rollout with a fallback to Core, and a contract that names the split case. None of that exists yet, and all of it takes time. BlackRock's IBIT prospectus says the sponsor determines which network counts in a hard fork, and Bitwise's prospectus carries similar language ([Protos](https://protos.com/if-bitcoin-forks-the-spot-etfs-could-choose-the-winner/)). US spot ETFs hold about 6% of supply. Coinbase custodies about 85% of US spot ETF bitcoin.

The mining problem is simpler in one way. The product already worked. Ocean showed that miners will move for honest payouts, non-custodial architecture, and miner template control. Luke Dashjr left in August 2026. Bob Burnett became chairman. DATUM still runs at Ocean with a 1% fee tier. Ocean remains the lesson that an operator-run pool depends on the people at the top.

[GridPool](https://gridpool.net) is the block-production entry point. It is a reward-sharing protocol for miners who build their own templates. There is no sharechain and no pool wallet. Miners submit high-difficulty proofs. Each block found by a participant pays out from its coinbase across the current top proofs, and the finder takes the first slot. DATUM is the preferred connection, and each miner runs DATUM against its own GridPool node. A native SV2 beta exists. The status is a public beta with a mainnet soft launch and no published network hashrate. Grid Labs built it. Coinbase payouts need no reserve.

A pool on this path can build templates with an independent node and broadcast only blocks Core also accepts. Core keeps a veto in that stage, so the arrangement is a transition step and the hashrate has not left Core. Each block passes two independently written rule checks.

DMND offers V2-native job declaration in production. Braiins has run V2 with job declaration since before the working group existed. DMND does not have coinbase payouts across a set of proofs. Braiins is not non-custodial. GridPool is the protocol that puts template construction and coinbase payout in the miner's hands without a pool wallet.

The two tracks only work together. A verified alternative gives exchanges and payment processors an answer when the board asks why they are not running Core. Without that answer, a more decentralized pool is an ideology that institutions will not touch. With it, economically significant nodes can run non-Core software, and miner campaigns can actually move the protocol. Parallel work is what produces force that neither track produces alone.

---

## V. The Scenario Map

Three scenarios cover the next three to five years.

**Floor.** BLVM or a comparable formal-spec implementation is running on at least one economically significant node by 2029. GridPool holds 3-5% of hashrate before the April 2028 halving. Stratum V2 Job Declaration reaches 10-15% of hashrate by the end of 2027, mostly because new ASIC firmware starts shipping it on. Core still dominates, but the claim that no credible alternative exists is gone. Making Core irrelevant is the destination. The floor is just the first proof that the alternative can be run.

**Mid.** One or two exchanges or payment processors are running a formally verified alternative by 2029. GridPool holds 8-12% of hashrate. Implementation diversity then has real economic weight, pool share has real weight on what gets built into blocks, and Core's hold on protocol decisions is constrained for the first time.

**Ceiling.** A genuine multi-implementation Bitcoin by 2030-2031. Several exchanges running formally verified alternatives. No single pool near 25% of hashrate. Stratum V2 Job Declaration the default on new ASIC firmware. That is a decade of work, not a three-to-five year one.

## Cost, Effort, and Timeline

The floor, mid, and ceiling dates above stay the dates. The figures in this table are estimates.

| Item | Estimate |
| --- | --- |
| Core engineering team, 5 to 8 senior protocol engineers | $1.2M to $2M per year |
| Independent security audits, consensus and P2P, two firms | $0.5M to $1.5M one-time, plus a smaller repeat |
| Differential replay and test infrastructure | $0.1M to $0.2M per year |
| Block-production track, operator-less, no reserve | $0.3M to $0.6M per year |
| Institutional packet, legal opinion, split insurance, business development | $0.4M to $1M per year |
| Total over four years | about $10M to $20M |

Core development drew $8.4 million in 2023, so the whole plan costs about one to two years of Core's funding. People are the tighter constraint. The work needs 8 to 12 people across engineering, operations, legal, and sales, and senior consensus engineers are scarce.

---

### Key Uncertainties

Five open questions decide which scenario shows up, and when.

**How fast institutions adopt.** A verified implementation that no exchange runs produces nothing. Selling node software into an exchange or payment processor takes quarters, not weeks. It needs an independent audit, legal review, insurance for a split, and board sign-off. The liability question lives inside that cycle. Formal verification lowers the odds of a split. It does not tell a board who pays if one happens. The software has to be ready before that cycle starts, and the cycle has to start well before the next protocol fight.

**Cash for unlucky streaks.** GridPool pays miners from the coinbase of blocks its participants find. Coinbase payouts need no reserve. Ocean's $6.2 million seed covered an operator-run launch, and that capital bar does not apply to this protocol.

**When firmware actually ships Job Declaration.** That depends on Foundry and AntPool turning the feature on, not on joining a working group. The large pools have a reason to take V2's encryption and efficiency and leave template control where it is. Watch for Foundry turning Job Declaration on. Working group membership is not that signal.

**Whether Core writes a spec of its own.** A credible formal-spec alternative with institutional backing could push Core-funded work to write more of the consensus rules down. If Core or a Core-funded organization publishes a competing spec, the ground changes. The no-spec moat dissolves no matter who dissolves it, which is good for Bitcoin. It also takes away the advantage of having the spec first.

**Where Ocean's hashrate and Tether went.** Tether committed hashrate to Ocean in April 2025 and has said nothing public about where that hashrate went after Luke Dashjr left in August 2026. Do not count that volume for GridPool until someone documents it.

---

## VI. The Timeline and External Variables

The April 2028 halving is the largest external date. Block subsidy drops from 3.125 to 1.5625 BTC. Daily issuance falls from roughly 450 to roughly 225 BTC. Post-halving production cost lower bounds are modeled near $93,000 against mid-2026 break-even estimates near $65,000 (source: [D-Central H1 2026](https://d-central.tech/reports/state-of-bitcoin-mining-2026-h1/)). About 20% of miners are already unprofitable at current prices and difficulty. The efficient machines are hydro-cooled S23-class hardware at about 9.5 J/TH. Anything much worse than that is under shutdown pressure. Hashrate fell about a third from October 2025 by August 2026 while public miners shifted capital to AI.

History is against a new small pool after a halving. Smaller pools have lost share every previous time, because the capital bar went up and only the well-reserved operators survived. GridPool does not carry that bar. Payouts come from the coinbase of blocks participants find, so a dry streak does not have to be covered from a reserve. FPPS insurance gets more expensive when margins compress and luck hits harder. The gap between a guaranteed daily payout and what the blocks actually produce is not free. The pool eats it. When block rewards are smaller, that gap matters more to a miner on the edge. A coinbase payout without that insurance overhead pays better expected returns to miners who will take variance. That relative advantage is widest in the 12 to 18 months after the halving, so GridPool has to be running and trusted before the halving.

F2Pool has a documented history of filtering. Foundry's compliance posture is institutional by design. Non-custodial template control gets more valuable as US-domiciled pools filter more, because it is the architecture that does not depend on the operator staying brave.

Implementation diversity is not only an engineering problem. Core's maintainers and funders have a tight network and a loud story. An alternative needs its own money, a review culture people trust, and a way not to be framed as an attack on Bitcoin. The capturable-architecture critique is correct, and it is also the story Core's defenders will use against any alternative. The answer is not a louder governance argument but a running alternative with a clean audit trail and no chain splits.

---

## VII. What Actually Has to Happen

Implementation work comes first. Nothing else has force without it.

The formal-spec path needs a release an exchange or payment processor can run. That means an independent security audit, extended mainnet operation without incident, operational hardening, and a prepared answer on liability before the first institutional meeting. The pitch is not a philosophy. A board would need the differential record it can actually read, the Specification Lock that checks the code against the Orange Paper, fuzzing and property-test results, the audit, the insurance, and why this lowers their risk instead of raising it. That packet is not in hand. Finding the people who can have that conversation is a different job from writing the software, and both have to run at once.

Do not start with the largest exchanges. Their legal overhead makes them the slowest. Start with mid-size exchanges and payment processors that have technical leadership, a reason to care about sovereignty, and a reason to stop waiting on Core's release cycle. The first one or two matter because they show that institutions can move.

On mining, the entry point is GridPool. Miners build their own templates and run DATUM against their own GridPool node. Payouts come from the coinbase, so the protocol needs no reserve. A native SV2 beta sits beside that DATUM path. Grid Labs built the protocol, and the public beta has a mainnet soft launch with no published network hashrate.

---

## VIII. What Failure Looks Like

It can fail in four places.

It fails on implementation if the verification stack exists and no economically significant node adopts the alternative before the next protocol fight. A clean implementation with no exchange running it has no weight. The governance critique can be right, the tests can be clean, and none of it matters if the economic majority never enforced anything.

It fails on mining if GridPool is not standing before the April 2028 halving. After the halving, large institutional pools with deep reserves take share. The window for miners to move to coinbase payouts is widest before the halving raises switching costs.

It fails as an organization if GridPool does not reach meaningful hashrate before the April 2028 halving. An operator-less protocol removes founder risk, and the risk that remains is gathering enough hashrate before that date.

It fails on the pitch if the campaign leads with ideology. The people who control economically significant nodes have boards, lawyers, and fiduciary duties. The argument that wins is risk management, with the verification stack and a direct answer on liability. Lead with Bitcoin philosophy and they will treat you as someone whose job they do not have.

---

## IX. Conclusion

The implementation monopoly is a solvable engineering problem. The Orange Paper exists. The Specification Lock checks annotated paths. BLVM has replayed more than 900,000 blocks against Core with zero divergence. Formal verification, fuzzing, differential testing, and property tests are what make a second client safe enough to run. That foundation has not existed before in Bitcoin. What remains is adoption, the liability answer, the audit, and the time those things take inside institutions.

The mining problem has a product that already worked at Ocean and a protocol, GridPool, that pays from the coinbase without a pool wallet. That opening will not stay open. The halving closes it from one side. Regulatory pressure on US-domiciled pools opens it from the other.

The path is two tracks at once. Implementation diversity gives institutions an answer they can defend. Pools that do not hold keys and let miners build their own templates give miners a reason to move that is about money, not politics. When both exist, miner pressure on protocol questions has economic weight again for the first time since the blocksize war. The work is to get both in place before the next major protocol fight.

---

*Related: [Who Controls Bitcoin](/articles/bitcoin-governance), [The Vertical Layer Problem](/articles/the-vertical-layer-problem), [Why Bitcoin Needs a Specification](/articles/why-bitcoin-needs-a-specification), [Governance Paralysis Was The Victory](/articles/governance-paralysis-was-the-victory), [Bitcoin Decentralization: The Dependency Graph](/articles/bitcoin-decentralization-dependency-graph).*

---

## Sources

- [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research). PR-weighted Gini, merge concentration, stalled-proposal dossiers
- [Brink Engineering Impact Report 2025](https://brink.dev/blog/2026/03/26/engineering-impact-report-2025/), March 26, 2026. Brink merged half of all pull requests in 2025
- [GridPool](https://gridpool.net). Reward-sharing protocol, public beta
- [BLVM differential testing record](https://docs.btcdecoded.org/blvm/development/differential-testing.html). More than 900,000 blocks against Core
- [Crypto Briefing, miner fees](https://cryptobriefing.com/bitcoin-miners-lowest-transaction-fees-since-2011/). 912 BTC in fees through November 18, 2026
- [Protos, ETF fork choice](https://protos.com/if-bitcoin-forks-the-spot-etfs-could-choose-the-winner/)
- [SDNY, Samourai sentences](https://www.justice.gov/usao-sdny/pr/founders-samourai-wallet-cryptocurrency-mixing-service-sentenced-five-and-four-years), November 2025
- [mempool.space mining pools](https://mempool.space/graphs/mining/pools). Hashrate share
- [D-Central, The State of Bitcoin Mining, H1 2026](https://d-central.tech/reports/state-of-bitcoin-mining-2026-h1/). Network hashrate, post-halving cost bounds
- [Clark Moody Bitcoin dashboard](https://bitcoin.clarkmoody.com/dashboard/). Core v30 node share
- [Coin Dance](https://coin.dance/). Knots node share
- Stratum V2 Working Group announcements, May 2026. Pool membership vs Job Declaration activation
- [ocean.xyz](https://ocean.xyz/). TIDES payouts, DATUM template control
- [TFTC, first Stratum V2 Job Declaration block](https://www.tftc.io/stratum-v2-job-declaration-first-block-dmnd-gomining/), June 25, 2026. Block 955,318
- [Bitcoin Commons documentation](https://docs.thebitcoincommons.org). Orange Paper, Specification Lock, differential testing record
- [Orange Paper / Bitcoin Commons consensus spec](https://thebitcoincommons.org/spec.html)
