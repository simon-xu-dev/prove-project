<p align="center"><a href="https://simon-xu-dev.github.io/prove-project/"><img src="assets/prove-nextai-logo.svg" alt="PROVE and CHERY NEXTAI" width="850"></a></p>

# PROVE · Project Page

**Progressive Repair of Text-to-SQL with On-Demand, Verifiable Evidence**

[Project page](https://simon-xu-dev.github.io/prove-project/) · [Code and experiments](https://github.com/chery-nextai/PROVE) · [Chery-SQL](https://github.com/chery-nextai/PROVE/tree/main/evaluation/gold_sql/chery_sql)

[Weifeng Xu](https://github.com/simon-xu-dev) · [Shiqi Fan](https://github.com/chery-nextai) · [Hai Liu](https://github.com/chery-nextai) · [Hanling Yi](https://github.com/chery-nextai) · [Changwang Zhang](https://github.com/chery-nextai) · [Chuang Dai](https://github.com/chery-nextai)

[NEXTAI Research Institute](https://github.com/chery-nextai), [Chery Group](https://www.chery.cn/)

SQL can execute successfully yet fail to answer the question. **PROVE progressively repairs generated SQL using question requirements and on-demand database evidence, within shared per-question call budgets.** **Chery-SQL** provides human-reviewed gold SQL and review records for five Spider-family datasets and three BIRD Mini-Dev dialects.

## Watch the paper overview

[![PROVE paper overview](assets/overview-poster.jpg)](https://simon-xu-dev.github.io/prove-project/#overview)

The narrated overview follows the paper from motivation to method, Chery-SQL, performance, generalization, ablations and resources, and two offline SalesFlow cases. [Transcript](overview.md) · [MP4](assets/overview.mp4)

## Explore the research

| Section | What you can explore |
| --- | --- |
| [Abstract](https://simon-xu-dev.github.io/prove-project/#abstract) | The paper’s abstract |
| [Motivation case](https://simon-xu-dev.github.io/prove-project/#overview) | The overview embeds the missing-students demo to show why both join and count need repair |
| [Method](https://simon-xu-dev.github.io/prove-project/#method) | Task Grounding, Progressive Evidence-Guided Proposal, and SQL Proposal Review |
| [Chery-SQL](https://simon-xu-dev.github.io/prove-project/#chery-sql) | Anonymous model review and human decisions on gold SQL. [Compare with official gold](https://github.com/chery-nextai/PROVE#chery-sql-changes-across-eight-datasets) |
| [Results](https://simon-xu-dev.github.io/prove-project/#results) | Comparisons, transfer across benchmarks, and model-scale limitations |
| [SalesFlow](https://simon-xu-dev.github.io/prove-project/#salesflow) | Repair interface and two offline business-query cases |

With Qwen3.8 27B for repair, execution accuracy increases from **81.91% to 88.30%** on Spider dev and **53.60% to 61.80%** on BIRD Mini-Dev SQLite, evaluated with Chery-SQL. The 27B repair model improves all five Spider-family datasets and all three BIRD dialects. Smaller 9B and 14B models improve Spider-family results but reduce accuracy on BIRD. SalesFlow validation consists of two offline cases from a production automotive sales assistant.

For installation, benchmark data, live repair, evaluation, and experiment pipelines, use the [main PROVE repository](https://github.com/chery-nextai/PROVE#quickstart).

## Preview and edit this page

This repository contains the static project page. It runs without a build step or external JavaScript dependencies.

```bash
git clone https://github.com/simon-xu-dev/prove-project.git
cd prove-project
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). The page should display its figures and the overview video player, chapter controls, and SalesFlow cases. Stop the server with `Ctrl+C`.

```text
index.html     Abstract and project sections
method.html    Interactive method explainer
style.css      Layout, colors, and mobile styles
site.js        Video chapters and citation controls
overview.md    Overview narration and source notes
assets/        Figures, video, captions, and logo
```

GitHub Pages serves the root of `main` at [simon-xu-dev.github.io/prove-project](https://simon-xu-dev.github.io/prove-project/).

## Page views

The Stars-adjacent eye badge in the [main README](https://github.com/chery-nextai/PROVE) displays cumulative project-page loads. Each production page load sends one request to Count API. Local previews are excluded. The README badge uses the read-only endpoint, so reading the README does not increment the project counter. The counter measures page loads, including repeat visits. Blocked requests can be missed, and GitHub badge caching can delay updates.

## Citation

```bibtex
@unpublished{xu2026prove,
  title={PROVE: Progressive Repair of Text-to-SQL with On-Demand, Verifiable Evidence},
  author={Xu, Weifeng and Fan, Shiqi and Liu, Hai and Yi, Hanling and Zhang, Changwang and Dai, Chuang},
  year={2026},
  note={Manuscript}
}
```
