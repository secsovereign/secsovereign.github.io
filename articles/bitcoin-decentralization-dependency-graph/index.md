# Bitcoin Decentralization: The Dependency Graph

*Every layer of Bitcoin has one dominant player. Those concentrations depend on each other, which means they have to be fixed in order.*

---

## Contents

- [I. The Claim](#i-the-claim)
- [II. One Dominant Player Per Layer](#ii-one-dominant-player-per-layer)
- [III. The Graph](#iii-the-graph)
- [IV. Where the Fix Starts](#iv-where-the-fix-starts)
- [V. The 50% Line](#v-the-50-line)
- [VI. The Case Against Plurality](#vi-the-case-against-plurality)
- [VII. What Comes Later](#vii-what-comes-later)
- [VIII. What to Measure](#viii-what-to-measure)
- [IX. At Every Scale](#ix-at-every-scale)
- [Further Reading](#further-reading)
- [Sources](#sources)

---

## I. The Claim

Bitcoin's centralization problems are usually listed as separate complaints about pools, custodians, Core, ASICs, and Lightning hubs. Most of them behave as a graph. Each concentration rests on another one beneath it, and a fix applied at the wrong layer drifts back toward the default because the layer underneath keeps producing it.

Bitcoin's product is agreement. The only layer everyone has to share is consensus, defined by a formal specification, and everything above it should be able to compete and fork. Bitcoin is capturable through its chokepoints, and I treat the dependency graph as the order in which those chokepoints get removed.

The graph has an entry point. Bitcoin has no formal consensus specification adopted by the network, so the behavior of one codebase defines the rules, and every other concentration on the rule-making side inherits that fact. Block production is a second front, where miners can move on economics today. Fixing the entry point first makes each later fix cheaper. Fixes applied downstream while the entry point stands tend to fade. Knots, a Core-derived client, peaked near a quarter of reachable nodes in September 2025. When its dispute with Core escalated, the only exit its maintainer had left was a proof-of-work hard fork off Bitcoin, and Knots now runs under a tenth of reachable Bitcoin nodes.

This piece is the map. The execution plan, with sequence, cost, and timeline, is in *[What Has to Happen, and in What Order](/articles/making-core-irrelevant)*.

---

## II. One Dominant Player Per Layer

| Layer | Dominant player | Share | What is measured |
|---|---|---|---|
| Node software | Bitcoin Core | ~90% | Reachable nodes, November 2026 |
| Merging | One of five key holders, Brink-funded | Half of all PRs | 2025, per Brink's own report |
| ASIC manufacturing | Bitmain, on TSMC fabs | ~82% | Cambridge survey, 2024 data |
| US spot ETF custody | Coinbase | ~85% | Share of ETF-held bitcoin |
| Lightning | LND | ~84% | Public nodes and capacity |
| Hashrate | Foundry and AntPool | ~48% | Top two pools, 7-day window |

Several of these numbers need care. Reachable-node share is the only node figure anyone publishes. Nobody measures what exchanges, custodians, and payment processors actually run, and that economic-node share is the figure that matters in a fork. The Bitmain share comes from 2024 survey data, and the competitors have mostly shrunk since. US spot ETFs hold roughly 6% of supply, so Coinbase's custody share describes a concentrated slice of the economy. The fork decision for that slice sits with the fund sponsors. BlackRock's IBIT prospectus says that in a hard fork the sponsor shall determine which network counts, and Bitwise's prospectus carries similar language. Coinbase holds the keys for most of those funds, and a few sponsors hold the choice.

None of this needs coordination to happen. Defaults, economies of scale, and the cost of being different produce one dominant player per layer whenever nothing pushes back. The structural logic is in *[The Social Layer Is the Attack Surface](/articles/bitcoin-social-capture)*, and the merge and funding evidence is in *[Who Controls Bitcoin](/articles/bitcoin-governance)* and *[Bitcoin Has Governance, and It Is an Informal Oligarchy](/articles/bitcoin-has-governance)*.

---

## III. The Graph

Two tracks run through it.

```
IMPLEMENTATION TRACK
No adopted spec
  → Core's behavior defines the rules
    → near-monoculture of one lineage
      → five merge keys carry network-wide weight
        → defaults that custodians and exchanges run
          → fork-choice weight concentrated by default

BLOCK-PRODUCTION TRACK
Stratum V1 and custodial FPPS payouts
  → pool operators choose every transaction
    → two pools near half of hashrate
      → template filtering reachable by regulators

BOTH TRACKS MEET AT
Economically significant nodes
  → funding, reviewer pool, upgrade governance, Lightning
```

**The implementation track.** The March 2013 chain split shows the entry point working. Bitcoin 0.8 switched databases, and nodes still running 0.7 rejected a large block the new version accepted. Gavin Andresen's post-mortem in BIP 50 found that the Berkeley DB lock configuration in older versions "implicitly had become a network consensus rule." Nobody had written that rule down or decided on it. It was a database setting, and because the software was the only definition of Bitcoin, the setting became Bitcoin. The consensus rules are a small part of that software, about 7% of Core 32.1 by line count according to *[The Rules Are 7% of the Program](/articles/the-rules-are-7-percent)*, and the rest of the program carries the same authority by default.

The inflation bug, CVE-2018-17144, shows the price of that arrangement. An optimization in Core 0.14.0 skipped a check that was thought redundant. A rewrite in 0.15.0 changed what happened when that check would have fired, and nodes could have accepted coins created from nothing. It affected 0.15.x through 0.16.2, about a year of releases, until it was reported on September 17, 2018 and fixed in 0.16.3 the next day. No block ever exploited it, so finding it took someone reading the code. The danger lay in what an exploit would have done. Every node would have accepted the inflating block, because every node ran the same code. An independently written implementation without the same defect would have rejected that block, and a split between the two would have exposed the exploit at once. A monoculture has one codebase, one review pool, one merge queue, and nothing to catch what all three miss.

The same keys reach further than most operators notice. Core ships hardcoded `assumevalid` and `assumeutxo` values that let new nodes skip parts of historical validation. Trusting those values means trusting the release process that chose them, the developers who proposed them, the reviewers who checked them, and the signatures on the binary. *[Don't Trust, Verify](/articles/dont-trust-verify)* covers the same failure mode in hardware wallets, where reputation stood in for an audit. Five people can merge the change that sets them, and they live in a handful of jurisdictions. The Samourai prosecution, which ended in prison sentences for the founders of a non-custodial wallet, showed that US prosecutors will charge the people who write Bitcoin software. Replacing those five would not change the shape, for reasons laid out in *[The Vertical Layer Problem](/articles/the-vertical-layer-problem)*.

**The block-production track.** Under Stratum V1, which most hashrate still uses, the pool operator builds the block template and the miner only hashes it. Under FPPS, the pool also holds the miner's earnings. Foundry and AntPool together hold close to half of hashrate. An operator that can be reached by a regulator can be told which transactions to leave out, and F2Pool has already filtered transactions once before reversing under public pressure.

**Where they meet.** Both tracks lead to the same place. Protocol changes that need new software to validate stick when economically significant nodes enforce them. Economic nodes choose to follow the default. Bitfinex's 2017 terms tied the name to Core's repository by contract, and that choice can be withdrawn. Downstream of that sit four more concentrations. Funding follows the implementation people run. The reviewer pool shrinks to whoever the dominant project accepts, and *[What Bitcoin's Stalled Proposals Tell You](/articles/what-bitcoins-stalled-proposals-tell-you)* lists the research-complete work that never cleared it. Upgrade governance runs through one merge process, which matters most for decisions like the BIP-361 draft to freeze quantum-vulnerable coins, the subject of *[Getting a Quantum Upgrade Adopted Is a Security Problem](/proposals/quantum-adoption)*. Lightning repeats the pattern one layer up, with LND at about 84%.

---

## IV. Where the Fix Starts

**A specification.** The [Orange Paper](https://thebitcoincommons.org/spec.html) is a mathematical specification of Bitcoin's consensus rules, written to be implementation-agnostic. Its purpose is to let any implementation be checked for equivalence against a definition that no single codebase owns. Bitcoin Commons is that specification and the governance model for implementations that follow it. The case for a readable specification as governance infrastructure is in *[Why Bitcoin Needs a Specification That Humans Can Read](/articles/why-bitcoin-needs-a-specification)*.

**A verified implementation.** BLVM is a from-scratch Rust node built from that specification. It has replayed more than 900,000 blocks against Core with zero divergence ([differential testing record](https://docs.btcdecoded.org/blvm/development/differential-testing.html)), and the Specification Lock uses Z3 to check annotated code paths against the Orange Paper on merge. BLVM is currently the only implementation verified against a formal consensus specification. btcd and libbitcoin are older independent implementations with documented consensus gaps, covered in *[Governance Paralysis Was The Victory](/articles/governance-paralysis-was-the-victory)*. The specification is public, so any implementation, existing or new, can be checked against it, and the network needs more than one that passes. The [Bitcoin Commons ecosystem page](https://thebitcoincommons.org/ecosystem.html) compares node implementations by who governs each one, how far its checks go, and what its code looks like.

With Bitcoin Commons as the specification and the governance model, and with BLVM as the node built against them, an economic coalition can fork the node. Exchanges, payment processors, and credit unions can run those forks under their own governance and their own keys, sharing only the consensus crate and the spec. A coalition that gets captured can be forked away from, so capturing any one of them stops paying. That replaces one monolith with coordinated plurality, and the coalitions stay on one consensus rather than breaking into incompatible networks.

Core's leverage rests on scarce review, because few people can safely reason about a large, unspecified codebase, and whoever funds that pool controls what ships. A formally specified, spec-locked, modular codebase gives AI a bounded surface to work against, so review becomes abundant and checkable. An attacker gets one use of each bug, while every fix, regression test, and proof stays permanent, and defense compounds across that record. The same shift makes independent implementations cheap to build, and coverage of the spec, not age, decides when one is safe to carry economic weight.

**Intersection validation as the way in.** A pool can build templates with an independent node and broadcast only blocks that Core also accepts. Core keeps a veto during that stage, so it counts as a transition step and not as hashrate that has left Core. Each block still has to pass two independently written rule checks before it reaches the network, which stops a block that either one would wrongly accept, and it lets an operator build a record without taking on split risk.

**Block production moves on economics.** Fees are about 0.63% of miner revenue in 2026, and Core 31 already ships cluster mempool, so a better node offers miners almost no margin from template construction. Payout terms are where the money is. AntPool and F2Pool list 4% on FPPS, and Foundry builds its fee into the payout rate. A gap of two or three points is several times the network's entire fee share of miner income.

Template control already exists. Stratum V2 job declaration runs in production at DMND, Braiins, and ckpool, and MARA mined its first Stratum V2 block in November 2026. In May 2026, pools with roughly three quarters of hashrate joined the Stratum V2 Working Group, while general user access lagged behind the announcement. The tools are ready, and adoption is what remains.

Ocean showed that miners want template control and non-custodial payouts. Its founder's departure in August 2026 showed how much an operator-run pool depends on the people at the top.

**GridPool removes the operator.** [GridPool](https://gridpool.net) is a reward-sharing protocol for miners who build their own templates. It runs no sharechain and no pool wallet. Miners submit high-difficulty proofs, each block found by a participant pays out from its coinbase across the current set of top proofs, and the finder takes the first slot. DATUM is the preferred connection, with each miner running DATUM against its own GridPool node. Because payouts come from the coinbase, there is no reserve to fund and no custodian to pressure. GridPool is in public beta with a mainnet soft launch and does not yet publish network hashrate, so its design is ahead of its record.

GridPool's reward sharing, DATUM template control, and an independent node as the template source together multiply both template builders and implementations in a single stack. The order, cost, and timeline for putting that stack in front of the 2028 halving are in *[What Has to Happen, and in What Order](/articles/making-core-irrelevant)*.

---

## V. The 50% Line

In the March 2013 chain split, the bug sat in the minority. Version 0.7 carried the database limit that rejected a valid block, and version 0.8, with about 60% of hashrate, accepted it. A stricter rule never resolves itself, because nodes enforcing it will not reorganize onto a chain they consider invalid, so the split held. Most ordinary users, and the services built on bitcoind, were still on 0.7. The developers chose that side, BTC Guild and Slush downgraded their pools by hand, and the network converged about six hours after the split began. The deciding weight was where the economy ran, and hashrate followed it. A few pool operators could move fast because hashrate was concentrated, and that same concentration showed who held the power to move.

Two kinds of bug set the threshold. A client that accepts an invalid block gets its blocks orphaned when it holds a minority of hashrate, and it takes the longest chain with it when it holds a majority. A client that rejects a valid block splits its own users off onto a separate chain, whatever its share. In both cases a minority client keeps the damage with its own users. Under a monoculture, every bug lands on everyone.

Two targets follow. No implementation should run a majority of hashrate. No implementation should run a majority of economically significant nodes. On the block-production side, a third target is the share of hashrate that builds its own templates.

---

## VI. The Case Against Plurality

The strongest objections deserve answers in the words of the people who made them. Eight more common defenses of the current arrangement are answered in *[Bitcoin Core: The Biggest Fallacies](/articles/bitcoin-core-the-biggest-fallacies)*.

**Satoshi's lockstep warning.** In June 2010, Satoshi doubted that "a second, compatible implementation of Bitcoin will ever be a good idea," because every node has to reach identical results in lockstep. The concern is real, and it is the problem a formal specification and full-chain differential replay exist to solve. The March 2013 chain split also shows that lockstep can fail inside a single codebase, between two of its own versions, when nothing outside the code defines the rules.

**Versions already provide diversity.** In 2022, Ava Chow argued on Bitcointalk that different versions of Core already behave like alternative implementations and have had consensus bugs of their own, so users get diversity by choosing when to upgrade. That supports the diagnosis, since version drift is what caused the March 2013 chain split. It fails as a remedy. Every version comes out of the same merge process with the same keys, so the code varies while the governance does not.

**The kernel library.** Extracting Core's consensus code into a library that other software can link against reduces duplicated work and lowers the chance of divergence. The consensus code still lives in Core's lineage and passes through Core's merge queue, so it addresses the engineering surface and leaves the governance concentration where it was.

**A minority client's bug costs its miners.** Under plurality, a pool running a buggy minority client loses the blocks it mines on the wrong side. That cost is real and falls on the operator who chose the client. Under the current arrangement, the same bug in the only client falls on everyone. Intersection validation covers the transition until a second implementation has a long enough record to run on its own.

---

## VII. What Comes Later

Some concentrations sit outside anything Bitcoin's software or pools can reach.

**Fiat on-ramps.** Regulated exchanges and banking access gate who can enter at all. That is a jurisdictional problem with jurisdictional answers.

**The security budget.** Miners earned 912 BTC in fees in 2026 through mid-November, against 1,720 BTC in all of 2025. The 2028 halving cuts the subsidy in half again. By August 2026, hashrate had fallen about a third from its October 2025 level while public miners shifted capital to AI infrastructure. Whether that exit concentrates the remaining hashrate further is an open question, and pool-share data over the next two years will answer it.

**Lightning.** Lightning has a written specification in the BOLTs and several independent implementations, and LND still holds about 84% of the network. A specification makes plurality possible without producing it. Adoption still depends on economics and defaults, so the block-production track and the institutional work have to run alongside the implementation work.

**Coin distribution.** Early holdings and large treasuries carry economic weight that no protocol change should touch.

**The physical layer.** Bitmain's share and its dependence on TSMC are a hardware supply chain problem. Open firmware and open mining hardware efforts exist, and so far none has changed the share. I place this layer last in the same graph, on a robotics timeline rather than a governance one. If robotics pushes the cost of labor, manufacturing, and chip fabrication down, ASIC concentration loosens over time. Cheaper hardware reaches large miners too, and difficulty absorbs efficiency gains, so home mining wins where energy is cheap or its heat has value, and cheaper hardware widens that niche.

---

## VIII. What to Measure

Progress shows up in a small set of numbers. Implementation share of hashrate and of economically significant nodes, each against the 50% line. The share of hashrate that builds its own templates. Merge keys and independent funders per implementation. The largest custodian's share of institutionally held bitcoin, and the largest Lightning implementation's share of capacity.

Economic-node share has no public measurement today. Exchanges, custodians, and payment processors do not report what they run. Voluntary disclosure, published in a common format, would give the network its first real reading, and building that disclosure is part of the work.

Each group that reads this can move one of those numbers.

- **Node operators** can run an independently written implementation alongside Core and report divergences.
- **Miners** can build their own templates through job declaration or DATUM and point them at a non-custodial payout protocol such as GridPool.
- **Exchanges and payment processors** can run an alternative implementation in intersection mode beside production and disclose what they run. *[Who Governs Bitcoin's Code, and Why Diligence Doesn't Ask](/articles/who-governs-bitcoins-code)* covers the diligence questions their boards are not yet asking.
- **Funders** can split grants across implementations by their share of use, so that money follows adoption and the review pool grows instead of being divided.

Hashrate share and economic-node share can move on separate clocks, and either one crossing a meaningful threshold makes the other cheaper to move.

---

## IX. At Every Scale

The same structure repeats at every scale. One minimal shared agreement holds the layer everyone must share, and everything above it stays forkable.

I call the general model cryptographic polycentrism, overlapping self-governing commons built on Ostrom's principles and enforced by cryptography instead of trust, and Bitcoin Commons is the first working instance of it.

The physical commons that robotics and autonomous production will need to manage, such as energy, materials, manufacturing, compute, and infrastructure, face the same coordination problem, and Bitcoin is the settlement layer they share. Commons is the reference pattern other commons fork, not a central coordinator, because a single coordinator would be a new chokepoint. Because it is operational first, formally specified, and capture-resistant, it becomes the natural focal point when autonomous production needs a way to coordinate.

---

## Further Reading

### On secsov.com

- *[What Has to Happen, and in What Order](/articles/making-core-irrelevant)*: the execution plan, sequence, cost, and timeline through the 2028 halving
- *[Who Controls Bitcoin](/articles/bitcoin-governance)*: merge concentration, funding map, and personnel history
- *[Bitcoin Has Governance, and It Is an Informal Oligarchy](/articles/bitcoin-has-governance)*: who holds merge keys and what the deployment layer can refuse
- *[The Social Layer Is the Attack Surface](/articles/bitcoin-social-capture)*: why concentration needs no coordinated intent
- *[The Vertical Layer Problem](/articles/the-vertical-layer-problem)*: why replacing maintainers rebuilds the same hierarchy
- *[The Rules Are 7% of the Program](/articles/the-rules-are-7-percent)*: consensus as a share of Core's code
- *[Why Bitcoin Needs a Specification That Humans Can Read](/articles/why-bitcoin-needs-a-specification)*: the Orange Paper and verification as governance
- *[Bitcoin Governance: Argument Map](/articles/bitcoin-governance-argument-map)*: numbered arguments for debate
- *[Bitcoin Core: The Biggest Fallacies](/articles/bitcoin-core-the-biggest-fallacies)*: refutations of common monopoly defenses
- *[Governance Paralysis Was The Victory](/articles/governance-paralysis-was-the-victory)*: the blocksize war outcome and prior alternatives
- *[What Bitcoin's Stalled Proposals Tell You](/articles/what-bitcoins-stalled-proposals-tell-you)*: research-complete work that never shipped
- *[Who Governs Bitcoin's Code, and Why Diligence Doesn't Ask](/articles/who-governs-bitcoins-code)*: the institutional diligence gap
- *[Don't Trust, Verify](/articles/dont-trust-verify)*: reputation standing in for audit
- *[Getting a Quantum Upgrade Adopted Is a Security Problem](/proposals/quantum-adoption)*: upgrade governance under a migration deadline

---

## Sources

- [BIP 50: March 2013 Chain Fork Post-Mortem](https://github.com/bitcoin/bips/blob/master/bip-0050.mediawiki)
- [Bitcoin Optech on the inflation bug, CVE-2018-17144](https://bitcoinops.org/en/topics/cve-2018-17144/)
- [Bitcoin Core PR #9484: Introduce assumevalid](https://github.com/bitcoin/bitcoin/pull/9484)
- [Brink Engineering Impact Report 2025](https://brink.dev/blog/2026/03/26/engineering-impact-report-2025/)
- [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research)
- [Stratum V2 Specification](https://github.com/stratum-mining/sv2-spec)
- [GridPool](https://gridpool.net)
- [Bitcoin Commons ecosystem page](https://thebitcoincommons.org/ecosystem.html)
- [BLVM differential testing record](https://docs.btcdecoded.org/blvm/development/differential-testing.html)
- [Crypto Briefing: Bitcoin miners collect lowest yearly transaction fees since 2011](https://cryptobriefing.com/bitcoin-miners-lowest-transaction-fees-since-2011/)
- [Cointelegraph: Bitcoin miners earn under 0.7% of revenue from fees](https://cointelegraph.com/news/bitcoin-miners-earn-under-07-of-revenue-from-fees-in-new-10-year-low)
- [Protos: If Bitcoin forks, spot ETFs could choose the winner](https://protos.com/if-bitcoin-forks-the-spot-etfs-could-choose-the-winner/)
- [US Attorney's Office SDNY: Founders of Samourai Wallet sentenced](https://www.justice.gov/usao-sdny/pr/founders-samourai-wallet-cryptocurrency-mixing-service-sentenced-five-and-four-years)
- [Bitcointalk: Why aren't alternative implementations encouraged? (2022)](https://bitcointalk.org/index.php?topic=5406961.msg60597353#msg60597353)
