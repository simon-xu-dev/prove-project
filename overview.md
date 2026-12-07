# PROVE: paper overview

English narration and on-screen captions.

[Project page](https://simon-xu-dev.github.io/prove-project/) · [Code and experiments](https://github.com/chery-nextai/PROVE)

## 00:00 — SQL runs. Does it answer the question?

A SQL query can run successfully and still answer the wrong question. PROVE progressively repairs generated SQL using question requirements and verifiable database evidence.

## 00:12 — Why SQL repair matters

This query runs successfully. But the question asks for each high schooler, and two students are missing. PROVE starts with one requirement: one row per student. A database probe finds sixteen students. The missing students are John and Brittany. Both have no friends, so the inner join leaves them out. What if we only change the join? Their rows come back, but count-star reports one friend for each. PROVE changes the join and the count together. Counting non-null friend keys gives both students the correct count of zero. The review checks that the repair meets the question requirements. All sixteen students appear, and the other fourteen counts stay the same.

## 00:53 — Start with the question. Then investigate.

Task Grounding extracts requirements without seeing the generated SQL or the schema. The proposal stage checks the current SQL, reads execution feedback, and requests database probes when needed.

## 01:07 — Review the whole change. Continue when needed.

SQL Proposal Review checks the complete repair against the requirements and collected evidence. Only proposals that pass programmatic checks and semantic review update the current SQL. Further repair returns to the proposal stage, sharing the same per-question model and database call budgets.

## 01:26 — Correct SQL needs correct gold SQL.

The official and T S SQL gold queries miss the same two students. A correct repair can therefore be marked wrong. Chery-SQL provides human-reviewed gold SQL and review records.

## 01:39 — Model-assisted review. Human decisions.

First, anonymous model review checks SQL using the question, schema, and execution observations. Query sources and PROVE traces are hidden. Human reviewers then examine every question, with access to SQL sources, execution comparisons, and PROVE traces. They decide whether to keep a query or write a correction. The original questions and databases stay unchanged.

## 02:05 — Improve SQL from leading open-source systems.

Using the same generated SQL, we compare PROVE with MapleDoctor, P V SQL, and Self-Refine. With Qwen three point eight, twenty-seven B, Spider accuracy rises from eighty-one point nine one to eighty-eight point three zero percent. On BIRD SQLite, it rises from fifty-three point six to sixty-one point eight percent. Both comparisons use Chery-SQL gold.

## 02:31 — 27B repair alongside published BIRD baselines.

With official gold, DeepEye-SQL plus PROVE reaches sixty-one point four percent, alongside the best published baseline listed in the paper. This is a comparison across different generation models, prompts, and resources.

## 02:46 — Across datasets, languages, dialects, and models.

The twenty-seven B repair model improves all five Spider-family datasets and all three BIRD dialects. Smaller nine B and fourteen B models improve Spider-family results, but reduce accuracy on BIRD. The evidence supports transfer across benchmarks, with a clear limitation for smaller repair models.

## 03:06 — Evidence matters. Larger budgets are not enough.

Ablations test Task Grounding and verifiable evidence. Removing on-demand probes lowers accuracy on both main benchmarks. The paper also measures calls and latency. Raising the call limits does not consistently improve accuracy.

## 03:21 — From benchmark queries to business definitions.

SalesFlow is a production automotive sales assistant. We validate PROVE offline on two of its generated queries. One repair excludes canceled appointments. The other counts appointment records instead of distinct customers. Both queries had executed successfully. The repairs make their answers follow the approved business definitions.

## 03:43 — From evidence to better SQL.

Explore the repair loop, inspect Chery-SQL, and reproduce the experiments with the released code.

## Sources

Narration follows the manuscript and the corresponding released README. Visuals use the project overview, Spider qid 885 case materials, interactive method explainer, Chery-SQL construction diagram, and published result figures. Gold SQL is used for evaluation, not repair. Human review can consult PROVE traces. The SalesFlow evaluation consists of two offline cases.

Voice: locally synthesized Kokoro `af_heart`. No model endpoint or benchmark experiment was run to make this video.
