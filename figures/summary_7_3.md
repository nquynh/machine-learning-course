# Lesson 7.3 — Actual execution summary / Tóm tắt kết quả thực tế

**Synthetic / Giả lập:** False. Runtime / Thời gian: **410.89 seconds**. PyTorch 2.16.0+cu132; CPU threads / luồng CPU = 2. Seed = 703. Expanding refit every / refit mở rộng mỗi: 30 sessions; L_main = 20.

**Sources:** USD/VND `USDVND=X`; ETF `E1VFVN30.VN` is a VN30 proxy, not the official VN-Index. `^VNINDEX` and `VNINDEX` are attempted after the primary symbol. Cache is authoritative when available. ETF missing dates remain missing; the next adjacent-row return may span a multi-day gap.

## Coverage / Phạm vi

| asset | train_rows | test_rows | test_start | test_end | source |
| --- | --- | --- | --- | --- | --- |
| USDVND | 2086 | 1034 | 2023-01-02 | 2026-12-24 | Yahoo Finance; local CSV cache |
| VN30_ETF | 869 | 373 | 2025-07-21 | 2026-12-25 | Yahoo Finance; local CSV cache |

## H1 — Main return forecasts

| asset | model | MAE_return | RMSE_return | R2_return | directional_accuracy | implied_price_MAE | implied_price_RMSE | dm_p_vs_naive | parameters | best_epoch | mean_epoch_seconds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| USDVND | Naive | 0.00107922 | 0.0016889 | 0 | nan | 27.2166 | 42.5349 | 1 | 0 | 0 | 0 |
| USDVND | ARIMA(1,1,1) | 0.00517105 | 0.00762841 | -19.4674 | 0.476757 | 129.459 | 190.694 | 3.27678e-10 | 2 | nan | nan |
| USDVND | MLP | 0.00109653 | 0.00169904 | -0.0153197 | 0.509189 | 27.6395 | 42.7769 | 0.1467 | 1761 | 10 | 0.0397937 |
| USDVND | LSTM | 0.00108741 | 0.00169462 | -0.0100477 | 0.497297 | 27.423 | 42.6711 | 0.15847 | 4513 | 1 | 0.200531 |
| USDVND | GRU | 0.00109612 | 0.00170768 | -0.0256712 | 0.484324 | 27.6389 | 43.0049 | 0.0244757 | 3393 | 1 | 0.244788 |
| VN30_ETF | Naive | 0.00761895 | 0.0116107 | 0 | nan | 256.682 | 389.462 | 1 | 0 | 0 | 0 |
| VN30_ETF | ARIMA(1,1,1) | 0.0367322 | 0.0500298 | -17.5711 | 0.440994 | 1226.77 | 1649.87 | 6.08036e-07 | 2 | nan | nan |
| VN30_ETF | MLP | 0.00777085 | 0.0116471 | -0.00650815 | 0.47205 | 262.004 | 391.063 | 0.510677 | 1761 | 5 | 0.0171265 |
| VN30_ETF | LSTM | 0.007689 | 0.011611 | -0.000270496 | 0.512422 | 259.267 | 389.847 | 0.995189 | 4513 | 1 | 0.077018 |
| VN30_ETF | GRU | 0.00768146 | 0.0116002 | 0.0015893 | 0.512422 | 258.983 | 389.378 | 0.799787 | 3393 | 1 | 0.110629 |

## H1 decision: lower RMSE and DM p<0.05 / Thấp hơn naïve và DM p<0.05

| asset | model | RMSE_improvement_pct | DM_p | supports_H1 |
| --- | --- | --- | --- | --- |
| USDVND | LSTM | -0.338997 | 0.15847 | False |
| USDVND | GRU | -1.11204 | 0.0244757 | False |
| VN30_ETF | LSTM | -0.00257634 | 0.995189 | False |
| VN30_ETF | GRU | 0.0904342 | 0.799787 | False |

## H2 — Parameter and accuracy comparison / So sánh tham số và sai số

| asset | GRU_parameter_ratio | LSTM_parameters | GRU_parameters | GRU_RMSE_minus_LSTM_pct | GRU_MAE_minus_LSTM_pct | DM_GRU_vs_LSTM_p | DM_GRU_vs_LSTM_stat | approx_within_5pct | same_seeds | training_rule |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| USDVND | 0.751828 | 4513 | 3393 | 0.770433 | 0.801085 | 0.0234233 | 2.26646 | True | True | same hyperparameters and expanding refit cadence / cùng siêu tham số, refit mở rộng |
| VN30_ETF | 0.751828 | 4513 | 3393 | -0.0930081 | -0.0980834 | 0.63531 | -0.474266 | True | True | same hyperparameters and expanding refit cadence / cùng siêu tham số, refit mở rộng |

## H3 — Longer context and deeper GRU / Ngữ cảnh dài hơn và GRU hai lớp

| asset | architecture | baseline_L | best_L | best_RMSE_return | best_R2_return | best_parameters | improvement_vs_L20_pct | at_least_5pct_improvement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| USDVND | LSTM | 20 | 10 | 0.00169025 | -0.00537969 | 4513 | 0.722523 | False |
| USDVND | GRU | 20 | 60 | 0.00169508 | -0.011134 | 3393 | 0.381751 | False |
| USDVND | GRU_D2 | 20 | 20 | 0.00168867 | -0.00350544 | 9729 | 0 | False |
| VN30_ETF | LSTM | 20 | 5 | 0.0115333 | -0.00848888 | 4513 | 0.15006 | False |
| VN30_ETF | GRU | 20 | 10 | 0.0115543 | -0.0121594 | 3393 | 0.147464 | False |
| VN30_ETF | GRU_D2 | 20 | 10 | 0.0115346 | -0.00871019 | 9729 | 0.0935242 | False |

## H4 — 50-pass predictive intervals / Khoảng dự báo 50 lượt

| asset | nominal | MC_passes | raw_coverage | calibrated_coverage | raw_mean_width | calibrated_mean_width | n_test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| USDVND | 80 | 50 | 0.148936 | 0.649903 | 10.5895 | 81.6639 | 1034 |
| USDVND | 95 | 50 | 0.203095 | 0.90619 | 16.1953 | 217.239 | 1034 |
| VN30_ETF | 80 | 50 | 0.0589812 | 0.613941 | 56.0838 | 784.902 | 373 |
| VN30_ETF | 95 | 50 | 0.107239 | 0.873995 | 85.7728 | 1773.52 | 373 |

**VI — Cách đọc:** RMSE thấp và DM p<0,05 là tiêu chí khóa trước của H1; ngưỡng cải thiện 5% ở H3 chỉ là biên ứng dụng khám phá. DM dùng d_t=MSE_model−MSE_naive, phương sai Newey–West; dương nghĩa mô hình tệ hơn, âm nghĩa tốt hơn. R² âm có thể xuất hiện. Directional accuracy không xác định với naïve dự báo 0. Coverage gần danh nghĩa không xác nhận mọi khoảng từng ngày đều đúng. **EN — Reading the results:** The pre-specified H1 decision is lower RMSE plus DM p<0.05. H3’s 5% margin is exploratory. DM uses the paired squared-loss differential with Newey–West variance. Negative R² is allowed; flat naive forecasts have no direction. Empirical coverage is only one diagnostic of prediction uncertainty.

**Reproducibility caveat:** This run has 3120 FX rows and 1242 ETF rows. A different sandbox/cache may have a different ETF download range or gaps. Do not splice unrelated download windows or interpolate missing prices. The findings are conditional on this cached sample.

## 7.3.6a Kết quả từ lần chạy này · Findings from this execution

**VI:** H1 **không được ủng hộ trên cả hai tài sản**. Với USD/VND, naïve có RMSE lợi suất 0,00168890; LSTM 0,00169462 (cao hơn 0,339%; DM p=0,15847), GRU 0,00170768 (cao hơn 1,112%; DM p=0,02448). MAE giá suy ra lần lượt là 27,217, 27,423 và 27,639 USD/VND. Với ETF VN30, naïve RMSE 0,01161068; LSTM 0,01161098 (cao hơn 0,00258%; DM p=0,99519), GRU 0,01160018 (thấp hơn 0,09043%; DM p=0,79979). MAE giá lần lượt là 256,682, 259,267 và 258,983. Accuracy hướng của LSTM/GRU: USD/VND 49,73%/48,43%; ETF 51,24%/51,24%. Naïve dự báo 0 nên không có accuracy hướng; R² naïve được xác định đúng bằng 0. **EN:** H1 is unsupported on both assets. LSTM is worse on FX; GRU's FX DM result indicates worse squared loss, not an outperforming forecast. ETF GRU's tiny RMSE reduction is not statistically distinguishable from naive. The sign accuracies near 50% do not establish tradable directional skill.

**VI:** H2 được ủng hộ theo diagnostic ±5%: GRU có **3.393 tham số**, LSTM **4.513** (GRU còn 75,18% số tham số). So với LSTM, RMSE GRU cao hơn 0,770% ở FX và thấp hơn 0,093% ở ETF. DM GRU–LSTM có p=0,02342 ở FX, nghĩa là chênh lỗi tuy nhỏ nhưng có dấu thống kê; p=0,63531 ở ETF. **EN:** H2 is supported under the exploratory ±5% margin, not a formal equivalence test. FX's small GRU accuracy loss is statistically detectable, while the ETF difference is not. GRU is not guaranteed to forecast better just because it has fewer gates.

**VI:** H3 được ủng hộ theo ngưỡng cải thiện **5% tương đối** so với L20 trong thiết kế một fit mở rộng: FX LSTM chọn L=10, cải thiện 0,723%; FX GRU chọn L=60, cải thiện 0,382%. GRU hai lớp tại L=20 có 9.729 tham số và không cải thiện so L20 một lớp. ETF LSTM/GRU chọn L=5/10, cải thiện chỉ 0,150%/0,147%; GRU hai lớp chọn L=10, cải thiện 0,094%. Không cấu hình nào đạt 5%, và sweep L20 không dùng y hệt mốc test của H1. **EN:** H3 is supported under the 5% application margin. Longer contexts or depth can be selected by a few basis points of RMSE without materially improving skill. H3 uses a frozen rolling forecast after one expanding fit; its anchored support differs from H1's 30-session refit sample.

**VI:** H4 **không được ủng hộ**: với 50 lượt MC-Dropout, raw coverage 80%/95% lần lượt chỉ 14,89%/20,31% ở FX và 5,90%/10,72% ở ETF. Hiệu chuẩn dư validation nâng lên 64,99%/90,62% và 61,39%/87,40%, vẫn thấp hơn danh nghĩa. Độ rộng trung bình sau hiệu chuẩn 81,66/217,24 ở FX và 784,90/1.773,52 ở ETF. Độ rộng hẹp hơn không chứng minh dự báo tốt nếu coverage vẫn thấp. **EN:** H4 is unsupported. Raw dropout intervals capture far fewer observations than nominal coverage; residual calibration helps but still falls short. Coverage and sharpness are reported together rather than declaring successful uncertainty quantification.

**VI — Môi trường/mẫu thực tế:** Không dùng fallback giả lập. Snapshot cuối có 3.120 quan sát USD/VND (2015-01-01–2026-12-24) và 1.242 ETF (2020-01-01–2026-12-25); ETF có khoảng trống 812 ngày, nên split 70/30 bắt đầu 2025-07-21. ARIMA có 11 cảnh báo hội tụ ở FX, không ngoại lệ; 0 ở ETF. Runtime mô hình **410,89 giây**, 2 luồng CPU. Số hàng khác bản xác minh ban đầu do snapshot cache và khoảng trống; không nội suy hay nối lấp thời gian. **EN — Actual sample:** No synthetic fallback was used. The executed cache has 3,120 FX rows and 1,242 ETF rows, including an 812-day ETF gap; hence the 70/30 ETF test starts in July 2025. ARIMA produced 11 FX convergence warnings without exceptions and none for the ETF. Compute time was 410.89 seconds on two CPU threads. Findings refer to this snapshot, not an assumed continuous ETF series.
