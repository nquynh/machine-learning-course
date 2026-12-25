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
