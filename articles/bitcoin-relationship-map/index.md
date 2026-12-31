# The Bitcoin Relationship Map

*The interactive map at [secsov.com/map](/map) draws people, companies, funds, miners, and projects around Bitcoin. This report says what a line means, how a line is drawn, and what the compiled graph actually contains.*

---

## Contents

- [I. What the map is](#i-what-the-map-is)
- [II. What a line means](#ii-what-a-line-means)
- [III. How to read a card](#iii-how-to-read-a-card)
- [IV. Method](#iv-method)
- [V. What this reading contains](#v-what-this-reading-contains)
- [VI. Findings](#vi-findings)
- [VII. Where sources disagree](#vii-where-sources-disagree)
- [VIII. What the map leaves out](#viii-what-the-map-leaves-out)
- [IX. How to use it](#ix-how-to-use-it)
- [Further reading](#further-reading)
- [Sources](#sources)

---

## I. What the map is

Bitcoin's public fights usually name a person, a company, or a fund and then stop. The useful question is the relation: who grants, who employs, who owns, who sits on a board, who merged the pull request. Those relations are scattered across annual reports, Form 990s, company pages, and dated press. The map puts them on one graph so a reader can open a name and see the cited lines that touch it.

The interactive page is the map. This report is the reading of that page. A static image of the graph is at [/map/card.png](/map/card.png).

This reading was compiled on December 1, 2026. BTCDecoded Intelligence was the research index used while compiling it. Each line cites the page or filing it rests on.

The map records the words of the cited page. A citation is not a finding of misconduct. It is not legal, financial, or investment advice. The map is incomplete, and it can be wrong.

---

## II. What a line means

A line joins two names. The arrow runs from the source of the relation to the target. On an open card, a row marked "from" points at the selected name. A row marked "to" leaves it. "Between these" joins two neighbors of the open name.

Each line has a kind:

| Kind on the map | What the cited page is being used for |
|---|---|
| Grants | A grant or other funding transfer |
| Employs or grants | Employment, a fellowship, or a named grant to a person |
| Owns | Ownership of a company, product, or vehicle |
| Invests | An investment |
| Board | A board or advisory seat |
| Merge funnel | A merge or maintainer relation drawn from the governance research |
| Co-review | A named review relation |
| Signed | A signature on a public letter or statement |
| Program or role | A program, partnership, or named role that is not one of the kinds above |

Red lines are funding or investment. Solid lines rest on a primary record or on the author's published analysis. Dashed lines rest on press or secondary research. A loose dotted line is user-stated. A short dotted line is a past tie. The person on a past tie is not marked historical.

A hollow ring with a cross is a historical node. The organization or effort no longer operates. People are not marked that way.

---

## III. How to read a card

Open a name. The card shows the type, the description, any note, and the cited connections. Each connection names the other party, the kind, what the page says, the source, and the tier.

The four tiers are:

| Tier | Meaning |
|---|---|
| P | Primary public record. IRS Form 990 via ProPublica, an MIT DCI page, bitcoincore.org, a funder's own annual report. |
| A | Analysis. The claim's only source is the author's published articles on secsov.com or the Bitcoin Governance Research repository. Check the underlying source. |
| S | Secondary research or press. BitMEX Research, Bitcoin Magazine, spark.money, and similar. Dated. Re-check before use. |
| U | User-stated. From the project owner, not independently sourced. |

A selected name shows a website or a GitHub profile only when a cited page already uses that address. An X profile is shown only when a cited page gives that profile.

Share on an open card copies `https://secsov.com/map?n=` followed by that node's id.

---

## IV. Method

Every edge cites a public source, or the author's published articles on secsov.com, or the Bitcoin Governance Research repository. Edges sourced only from social posts or aggregators are not in the graph.

Merge data comes from [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research), built from GitHub `merged_by` data. Contributor profiles there hold no employer data, so employment edges cite press or company pages.

Git history of `bitcoin/bitcoin` was cloned and counted. Most modern contributors use personal email, so commit domains confirm only a few employers. In this reading those domains are chaincode.com and uab.cat. Funding edges rest on grantee lists, Form 990s, and press.

Form 990 data came from ProPublica Nonprofit Explorer. OpenSats directors in recent filings appear as LLC names.

Edges marked S carry the date of that source. Where two pages disagree, both lines stay, and the conflict is listed on the Method tab.

The Method tab on the map records the layer-by-layer checks used while compiling this reading, including press releases, filings, the Bitcoin Core relay letter, and later passage checks against indexed texts.

---

## V. What this reading contains

Counts below are from the serialized graph that the map page loads, built December 1, 2026.

| Measure | Count |
|---|---:|
| Names | 1,909 |
| Cited lines | 3,079 |
| People | 941 |
| Companies | 321 |
| Projects | 288 |
| Investors or funds | 129 |
| Documents | 127 |
| Nonprofits | 49 |
| Institutions | 28 |
| Mining pools | 26 |
| Historical names | 23 |
| Past ties | 196 |

Line kinds in that same file:

| Kind | Count |
|---|---:|
| Program or role | 1,301 |
| Employs or grants | 735 |
| Grants | 265 |
| Board | 256 |
| Owns | 230 |
| Invests | 211 |
| Signed | 69 |
| Merge funnel | 9 |
| Co-review | 3 |

Source tiers on those lines: 2,579 primary, 445 press or research, 52 author analysis, 3 user-stated.

The most connected names in this reading are OpenSats (128 lines), Human Rights Foundation (115), Bitcoin Core (97), Bitcoin Improvement Proposals (94), Blockstream (60), Brink (59), Lightning Labs (51), and Unchained (51). Connection count is a measure of how often a name appears in the compiled sources. It is not a measure of control.

---

## VI. Findings

The map's Find tab lists nine findings from this reading. They are restated here so the report can be cited without opening the graph. Each finding is a summary of cited lines. It is not a charge.

1. Spiral is his Block subsidiary, and press says it sponsors a sitting maintainer. The author's article puts StartSmall near 90% of OpenSats' 2024 funding. StartSmall gave Brink $5 million in 2023 and $1 million in 2025. The cited OCEAN line says Jack Dorsey led the Mummolin seed that launched the pool.
2. Brink's 2025 report lists eight full-time grantees. Michael Ford, one of the eight, is the top merger since 2022, and Brink says he merged 56% of 2025 pull requests. Hennadii Stepanov is also a grantee and a maintainer.
3. Mike Schmidt runs Brink and coordinates the Bitcoin Security Consortium. Its nine founders include BlackRock, Coinbase, Fidelity Digital Assets, Strategy, Block, and Blockstream, with $15 million pledged over three years.
4. Coinbase appears in four roles. It custodies over 80% of US spot ETF assets, DCG invested in it, it gave Brink $3.6 million, and it is a Consortium founder.
5. DCG owns Foundry, about 31% of hashrate in June 2026, and owns Grayscale, which sponsors GBTC through Grayscale Investments Sponsors, LLC.
6. Employer data from commit email is thin. Most modern Core authors use personal addresses, and only chaincode.com and uab.cat show up. Funding edges rest on grantee lists, Form 990s, and press.
7. Plan B is a Lugano foundation chaired by Mayor Michele Foletti. It carries out the City of Lugano and Tether initiative. Their March 3, 2026 memorandum runs through 2030 and states an indicative contribution of CHF 5 million, which the text says is non-binding. A forum under the same name is set for San Salvador, and the ticket page names ALTKEY ESA as the organizer. Stacy Herbert directs El Salvador's National Bitcoin Office, and Diario El Salvador calls Max Keiser a bitcoin adviser to the Presidency. Tether announced a headquarters move there on January 13, 2025, and Tether International's February 20, 2026 document registers that company in San Salvador.
8. Strategy Inc is the legal name of MicroStrategy since August 11, 2025. Phong Le is president and CEO, and Michael Saylor has been executive chairman since August 2022. The Bitcoin Security Consortium's nine founders are Anchorage, ARK, BlackRock, Block, Blockstream, Coinbase, Fidelity Digital Assets, Galaxy, and Strategy. El Salvador's digital-asset regulator is the CNAD, created in January 2023. Bitcoin Beach in El Zonte is the local project that predates the 2021 law.
9. The Digital Chamber, formerly the Chamber of Digital Commerce, named founder Perianne Boring chair of the board in April 2025 and Cody Carbone chief executive. Its team page puts Anchorage's Rachel Anderika and Binance's Richard Teng on the advisory board, and a Fidelity Digital Assets staffer as a tax task force co-chair.

Finding 3 and finding 8 name different Consortium founder lists. Finding 3 names six of the nine. Finding 8 names all nine. Both lists are on the map. The longer list is the one to use when the question is who founded the Consortium.

---

## VII. Where sources disagree

The Method tab keeps 104 conflicts visible. A conflict means two cited pages do not say the same thing. The map does not pick a winner by silence.

Examples from that list:

- sedited: CriptoNoticias says Spiral sponsors his work, and MIT DCI's people page lists him as an independent contractor. Both edges are shown.
- maflcko: BitMEX (2020) lists Chaincode. MIT DCI's page lists @maflcko now.
- sipa: BitMEX (2020) lists Blockstream. A Crunchbase profile listed Chaincode. That profile was the only source for the Chaincode line, so the line is not drawn.
- Maintainer sets differ. The roster in the Bitcoin Governance Research repository, the trusted-keys list, and GitHub merge keys are three different sets.
- Hashrate shares move by snapshot. Foundry reads 29% to 34% across sources in 2026.

---

## VIII. What the map leaves out

The graph excludes edges sourced only from social posts or aggregators.

Open leads on this reading include employer claims that rest on one social media post, OpenSats Form 990 directors listed as pass-through LLCs, and unmapped layers such as SEC EDGAR filers, Delaware and Wyoming entity records, several exchanges, Casa and Unchained beyond the names already drawn, state-level policy groups, and Coin Center donors beyond press-reported gifts.

A missing line is not evidence that a relation does not exist. It is evidence that this reading did not find a cite that met the method.

---

## IX. How to use it

1. Open [the map](/map).
2. Search a name, or start from a finding on the Find tab.
3. Open the card. Read the kind, the quoted line, the source, and the tier.
4. If the tier is A, S, or U, open the cited page before repeating the claim.
5. If two lines disagree, keep both until a primary record settles them.

The serialized graph is what the page loads. BTCDecoded Intelligence indexes that same reading as one card per name and one cited line at a time, so a search for who funds a named organization can return the line and its source. The customer pin `map` is a different, blocked leftover. The public map is `secsov`.

---

## Further reading

### On secsov.com

- *[The Bitcoin Relationship Map](/map)*: the interactive graph this report describes
- *[Who Controls Bitcoin](/articles/bitcoin-governance)*: merge concentration, funding map, and personnel history
- *[Who Governs Bitcoin's Code, and Why Diligence Doesn't Ask](/articles/who-governs-bitcoins-code)*: the institutional diligence gap
- *[Bitcoin Has Governance, and It Is an Informal Oligarchy](/articles/bitcoin-has-governance)*: who holds merge keys and what the deployment layer can refuse
- *[The Social Layer Is the Attack Surface](/articles/bitcoin-social-capture)*: why concentration needs no coordinated intent
- *[The Enclosure of Dissent](/articles/the-enclosure-of-dissent)*: four gates that decide whether a change is heard
- *[Bitcoin Decentralization: The Dependency Graph](/articles/bitcoin-decentralization-dependency-graph)*: how concentrations depend on each other
- *[What Has to Happen, and in What Order](/articles/making-core-irrelevant)*: sequence, cost, and timeline

---

## Sources

- [Bitcoin Relationship Map](https://secsov.com/map)
- [Brink Annual Report 2025](https://brink.dev)
- [Brink Engineering Impact Report 2025](https://brink.dev/blog/2026/03/26/engineering-impact-report-2025/)
- [Bitcoin Governance Research](https://github.com/secsovereign/bitcoin-governance-research)
- [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/)
- [Who Controls Bitcoin](https://secsov.com/articles/bitcoin-governance)
