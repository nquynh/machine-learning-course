# Machine Learning từ số 0 · Machine Learning from Zero

A free, bilingual (Vietnamese / English) Machine Learning course with interactive simulations and practical finance examples from Vietnam. Vietnamese is the default language; use the VI / EN switch in the header.

Khóa học Machine Learning song ngữ Việt – Anh, miễn phí, có mô phỏng tương tác và ví dụ tài chính Việt Nam. Mặc định tiếng Việt, chuyển đổi bằng nút VI / EN.

**Website / Trang web:** https://nquynh.github.io/machine-learning-course/

## Structure · Cấu trúc

| Unit · Chương | Lessons · Bài học |
|---|---|
| 1. Nền tảng dữ liệu · Data Foundations | 1.1–1.6 (mean, spread, distributions, correlation, ...) |
| 2. Hồi quy · Regression | 2.1–2.6 (scatter, least squares, gradient descent, overfitting, VN-Index case) |
| 3. Phân loại · Classification | 3.1–3.6 (thresholds, logistic regression, confusion matrix, decision trees, k-NN, loan-screening capstone) |

## Edit the course · Chỉnh sửa nội dung

- `assets/data.js` — all lesson texts, steps and quizzes (each text has `{ vi, en }`).
- `assets/sims/<id>.js` — one interactive simulation per lesson (`export default function mount(root, kit)`).
- `assets/kit.js` — shared helpers for the simulations (SVG mapping, sliders, charts).
- `assets/player.js`, `assets/app.js`, `assets/style.css` — page rendering and styling.

No build step: it is plain HTML + ES modules served by GitHub Pages. To preview locally:

```bash
python3 -m http.server
# open http://localhost:8000
```

## License

Content: CC BY 4.0 · Code: MIT.

## Nội dung mở rộng / Extended content

### Chương 4: Gom nhóm & Rừng ngẫu nhiên với ví dụ ngân hàng Việt Nam
6 bài học (4.1–4.6) với mô phỏng tương tác: chuẩn hóa dữ liệu, K-means, chọn k (elbow/silhouette), 4 chân dung khách hàng ngân hàng số VN, Random Forest/OOB, dự đoán rời bỏ (churn).

### Google Colab notebooks
- [Chương 1 – Nền tảng dữ liệu](notebooks/ch01_data_foundations.ipynb)
- [Chương 2 – Hồi quy](notebooks/ch02_regression.ipynb)
- [Chương 3 – Phân loại](notebooks/ch03_classification.ipynb)
- [Chương 4 – Gom nhóm & Random Forest](notebooks/ch04_clustering_random_forest.ipynb)
- [Chương 5 – Dự báo chuỗi thời gian tài chính](notebooks/ch05_time_series.ipynb)
- [Chương 6 – Machine Learning nhân quả (Causal ML)](notebooks/ch06_causal_ml.ipynb)
- [Chương 7 – Deep Learning trong tài chính (PyTorch)](notebooks/ch07_deep_learning.ipynb)
- [Bài 7.3 – LSTM/GRU dự báo USD/VND và VN-Index (dữ liệu thật 2015–2026)](notebooks/ch07_3_lstm_gru_fx_index.ipynb)
- [Chương 8 – LLM và AI tạo sinh trong tài chính](notebooks/ch08_llm_finance.ipynb)
- [Bài 8.3 – RAG trợ lý hỏi đáp trên báo cáo thường niên HOSE (trọng tâm)](notebooks/ch08_3_rag_finance.ipynb)

Mở trên Colab: `https://colab.research.google.com/github/nquynh/machine-learning-course/blob/main/notebooks/<file>.ipynb`. Riêng notebook 7.3 dùng dữ liệu thị trường thật công khai (USDVND=X, ETF E1VFVN30 thay VN-Index); các notebook khác dùng dữ liệu giả lập minh họa.

### Kịch bản video thuyết minh song ngữ VI/EN
Bài 1.1, 1.4, 2.3, 2.5, 3.3, 4.2, 4.4, 5.2, 5.5, 5.6, 6.1, 6.4, 6.6, 7.1, 7.3, 7.5, 8.1, 8.3, 8.6 – xem trong thư mục [narration](narration/), hoặc bấm nút "Kịch bản video / Narration" trên trang bài học.

### Chương 5: Dự báo chuỗi thời gian tài chính
6 bài học (5.1–5.6) với mô phỏng tương tác: giá vàng SJC và độ nhớ (random walk), rò rỉ tương lai khi chia dữ liệu (xáo trộn vs theo thời gian), SMA/EMA/AR(1) trên tỷ giá USD/VND (cú sốc tháng 10/2022), Gradient Boosting dự báo CPI với mùa vụ Tết, backtest chiến lược với phí giao dịch VN và Sharpe, cạm bẫy đa kiểm định với 200 chiến lược ngẫu nhiên. Dữ liệu trong mô phỏng và notebook là giả lập minh họa.

### Chương 6: Machine Learning nhân quả (Causal ML)
6 bài học (6.1–6.6): tương quan không phải nhân quả (do-calculus, DAG, collider); A/B test trên app ngân hàng số (z-test, lực thống kê/MDE, peeking, CUPED); khớp điểm xu hướng cho bảo hiểm tín dụng (SMD, chồng lấn); Double ML (Robinson, cross-fitting) cho hiệu ứng khoản vay lên chi tiêu; Causal Forest (T-learner honest, BLP, tầm quan trọng biến) cho khuyến mãi thẻ tín dụng; uplift modeling cho kích hoạt lại ví điện tử (persuadables / sure things / lost causes / sleeping dogs). Notebook dùng DoWhy, EconML, linearmodels; kèm phân tích tương tự trong repo private `nquynh/ml-course-causal-ml` (bảng CSV, biểu đồ, giả thuyết VI/EN). Khung pháp lý dữ liệu cá nhân: Luật 91/2025/QH15 (hiệu lực 01/01/2026, thay Nghị định 13/2023) và Nghị định 356/2025/NĐ-CP. Dữ liệu là giả lập minh họa.

### Chương 7: Deep Learning trong tài chính và định lượng
6 bài học (7.1–7.6) dùng PyTorch, mỗi bài có mô phỏng tương tác: mạng nơ-ron từ một nơ-ron (logistic vs MLP vẽ ranh giới cong cho điểm tín dụng, backprop viết tay chạy ngay trong trình duyệt); huấn luyện thực chiến cho mô hình rời bỏ khách hàng ngân hàng số (learning rate, dropout, early stopping, mất cân bằng lớp); LSTM/GRU dự báo tỷ giá USD/VND và VN-Index (bài trọng tâm, notebook chuyên sâu riêng); CNN cho ảnh nến HOSE; cảm xúc mạng xã hội TradingView/StockTwits với TF-IDF và transformer; quản trị mô hình (phát hiện gian lận ví điện tử, Luật 91/2025/QH15, EU AI Act). Phân tích tái lập Bài 7.3 và bảng/biểu đồ từng giả thuyết nằm trong repo private `nquynh/ml-course-deep-learning`.

### Chương 8: LLM và AI tạo sinh trong tài chính
6 bài học (8.1–8.6), gọi API Gemini (gemini-2.5-flash, gemini-3.5-flash) và tùy chọn OpenAI: LLM như "máy đoán từ tiếp theo" (token, temperature — mô phỏng bigram ngay trên trình duyệt); prompting trích số liệu từ báo cáo thường niên với đầu ra JSON có trích nguồn; RAG trên báo cáo công khai của doanh nghiệp niêm yết HOSE (bài trọng tâm, notebook chuyên sâu riêng); LLM agent với function calling (trợ lý tính khoản vay, lớp xác nhận OTP); đánh giá ảo giác và hiệu chỉnh (ECE); quản trị AI theo Luật 91/2025/QH15, Nghị định 356/2025/NĐ-CP và EU AI Act. Bài 8.3 có thêm (1) ba lăng kính chấm điểm chạy song song — legacy (±1% số), chuẩn công nghiệp (đúng số + đơn vị + có trích dẫn) và grounded (thêm trích đúng trang gold); (2) so sánh truy hồi TF-IDF, E5 dense, hybrid BM25 + embedding (Reciprocal Rank Fusion) và cross-encoder reranker `BAAI/bge-reranker-base` (H7–H9, có cache điểm để chạy lại nhanh). Phân tích tái lập Bài 8.3 với bảng/biểu đồ từng giả thuyết nằm trong repo private `nquynh/ml-course-rag-finance`. Notebook cần `GEMINI_API_KEY`; không có khóa thì dùng chế độ MOCK.
