# Lesson 8.3 — RAG finance: actual results / Kết quả thực tế

## Kết quả đọc nhanh / Key findings

Corpus: **5 reports**, 800 extracted pages. Gold QA: **60 questions** (18 verified indicator cells, 8 multi-hop, 8 trick, 8 out-of-scope).

Embedding model: `dangvantuan/vietnamese-embedding`. Generation mode: **GEMINI**. API/cache/fallback calls: `{'real': 0, 'mock': 0, 'total': 0}`. Runtime: **0.5 minutes**.

## Retrieval

| system    |   chunks |   n |   recall_1 |   recall_3 |   recall_5 |   recall_10 |         rr |
|:----------|---------:|----:|-----------:|-----------:|-----------:|------------:|-----------:|
| TF-IDF    |      500 |  52 |  0.0384615 |  0.0769231 |   0.115385 |   0.211538  | 0.075206   |
| Embedding |      500 |  52 |  0         |  0         |   0        |   0.0384615 | 0.00405983 |

## H1–H9: honest verdicts / Kết luận không che giấu

| hypothesis   | comparison                                                                   |   n |      delta |    p_value | verdict       |
|:-------------|:-----------------------------------------------------------------------------|----:|-----------:|-----------:|:--------------|
| H1           | Embedding recall@5 > TF-IDF recall@5                                         |  58 | -0.115385  | 1          | Not supported |
| H2a          | RAG accuracy > no-context LLM accuracy                                       |  32 |  0         | 1          | Not supported |
| H2b          | RAG factual errors < no-context LLM errors                                   |  32 |  0         | 1          | Not supported |
| H3a          | 500 > 200 accuracy                                                           |  16 |  0         | 1          | Not supported |
| H3b          | 500 > 1200 accuracy                                                          |  16 | -0.0714286 | 1          | Not supported |
| H4           | Explicit abstention increases out-of-scope abstention                        |   4 |  1         | 0.00049975 | Supported     |
| H5           | k=15 vs k=5: top-5 is sufficient within 3 percentage points                  |  14 |  0         | 1          | Supported     |
| H6a          | Lexical reranking improves recall@1                                          |  58 |  0.0192308 | 0.127936   | Not supported |
| H6b          | Lexical reranking improves answer accuracy                                   |  32 |  0.125     | 0.0625     | Not supported |
| H7           | Hybrid RRF improves exact page recall@5 over E5 dense                        |  52 |  0.192308  | 0.00049975 | Supported     |
| H8           | Cross-encoder on hybrid improves exact page recall@5 over hybrid             |  52 |  0.0576923 | 0.155422   | Not supported |
| H8b          | Cross-encoder on hybrid puts the gold number in context@5 more often than E5 |  52 |  0.0961538 | 0.0294853  | Not supported |
| H9           | Hybrid+CE industry accuracy (value+cited) > E5 industry accuracy             |  32 |  0.125     | 0.0625     | Not supported |
| H3c          | 500 > both 200 and 1200 accuracy                                             |  16 | -0.0625    | 1          | Not supported |

## Chấm điểm: ba lăng kính / Three scoring lenses (32 fact questions)

| system                   |   n |   legacy_number |   value_only |   industry_value_cited |   grounded_cited |
|:-------------------------|----:|----------------:|-------------:|-----------------------:|-----------------:|
| E5+CE RAG                |  32 |           0.062 |        0.062 |                  0.062 |                0 |
| Hybrid RAG               |  32 |           0.219 |        0.219 |                  0.219 |                0 |
| Hybrid+CE RAG            |  32 |           0.125 |        0.125 |                  0.125 |                0 |
| No context               |  32 |           0     |        0     |                  0     |                0 |
| RAG (E5/Vietnamese, 500) |  32 |           0     |        0     |                  0     |                0 |
| TF-IDF RAG               |  32 |           0.062 |        0.062 |                  0.062 |                0 |

## Hybrid BM25 + embedding và cross-encoder / Hybrid retrieval (52 grounded questions)

| system    |   n |   page_recall1 |   page_recall5 |   evidence5 |   company_year5 |   median_latency_ms |
|:----------|----:|---------------:|---------------:|------------:|----------------:|--------------------:|
| tfidf     |  52 |          0.038 |          0.115 |       0.154 |           0.865 |              10.706 |
| embedding |  52 |          0     |          0     |       0.173 |           0.981 |               0.272 |
| hybrid    |  52 |          0.019 |          0.192 |       0.25  |           1     |               1.628 |
| e5_ce     |  52 |          0.019 |          0.096 |       0.212 |           0.981 |               0.515 |
| hybrid_ce |  52 |          0.038 |          0.25  |       0.269 |           1     |               1.871 |

## Corpus sources and reuse / Nguồn và tái sử dụng

**FPT-2022**: [https://static2.vietstock.vn/vietstock/2023/3/29/20230329_fpt_230329_annual_report_2022_compressed.pdf](https://static2.vietstock.vn/vietstock/2023/3/29/20230329_fpt_230329_annual_report_2022_compressed.pdf) — 103 physical PDF pages.

**FPT-2023**: [https://file.fpts.com.vn/FileStore2/File/2024/03/28/20240328_FPT_240328_Annual_Report_2023.pdf](https://file.fpts.com.vn/FileStore2/File/2024/03/28/20240328_FPT_240328_Annual_Report_2023.pdf) — 211 physical PDF pages.

**VNM-2022**: [https://www.vinamilk.com.vn/bao-cao-thuong-nien/bao-cao/2022/download-file/vinamilk_annual_report_2022.pdf](https://www.vinamilk.com.vn/bao-cao-thuong-nien/bao-cao/2022/download-file/vinamilk_annual_report_2022.pdf) — 172 physical PDF pages.

**VNM-2023**: [https://www.vinamilk.com.vn/bao-cao-thuong-nien/bao-cao/2023/_astro/VINAMILK-ANNUAL-REPORT-2023.CA8i9BsJ.pdf](https://www.vinamilk.com.vn/bao-cao-thuong-nien/bao-cao/2023/_astro/VINAMILK-ANNUAL-REPORT-2023.CA8i9BsJ.pdf) — 180 physical PDF pages.

**HPG-2023**: [https://file.hoaphat.com.vn/hoaphat-com-vn/2024/04/hpg-annual-report-2023.pdf](https://file.hoaphat.com.vn/hoaphat-com-vn/2024/04/hpg-annual-report-2023.pdf) — 145 physical PDF pages.

Re-downloaded PDFs remain in `data/08_3/pdf/`; extracted text and LLM cache are under `data/08_3/`. The folder-local `.gitignore` excludes PDFs, vectors and Hugging Face weights. Do not commit generated PDFs.

## Limits and next checks / Giới hạn và kiểm tra tiếp theo

- Five company-year reports, not the full HOSE universe.
- Gold derived from verified extracted table excerpts; extraction anchors are selected by an instructor, not fully automated across arbitrary PDF layouts.
- Whitespace tokens are approximate and differ from model tokenizer tokens.
- Vietnamese embedding model successfully loaded within the 15-second test budget; no API used for embeddings.
- The lexical reranker is not a cross-encoder.
- Repeated question forms are not independent company observations.
- MOCK output cannot establish Gemini language-model quality.
- Physical page numbering can differ from printed page numbers.
- Strict scoring floor: an answer counts only if the number is within 1% of gold AND the cited page is a gold page; retrieval recall uses exact (company, year, page) match. Same figures often reappear on summary pages, so accuracy here understates real-world RAG quality. / Strict legacy lens: ±1% number match, no unit or citation check; exact page recall counts only the gold page, although the same figures reappear on summary pages.
- Industry lens = unit-aware value ±1% AND at least one citation; grounded lens additionally requires the cited page to be a gold page. Abstention items are scored by abstention in every lens. / Lăng kính Industry: đúng số và đơn vị, có trích dẫn; Grounded: thêm trích đúng trang gold.
- Cross-encoder reranking costs about 0.3–0.5 s per (question, chunk) pair on CPU (~9 s per question with 20 candidates); scores are cached here, a GPU or hosted reranker is needed for production. Cached latencies in the benchmark are therefore lower bounds. / Cross-encoder chậm trên CPU, đã cache điểm.

## Files / Tệp kết quả

`gold_qa.csv`, `extracted_indicators.csv`, `results_retrieval.csv`, `answer_comparison.csv`, `hypotheses.csv`, `failure_examples.csv`, `scoring_modes.csv`, `hybrid_retrieval.csv`, `hybrid_predictions.csv`, `hypotheses_hybrid.csv`, `actual_results_8_3.json`; figures `08_3_*.png`; shared summary table `figures/tables_8_3.csv`.

