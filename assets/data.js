// data.js — bilingual course content (Vietnamese is the default language).
export const UNITS = [
  { id: 1, title: { vi: 'Nền tảng dữ liệu', en: 'Data Foundations' },
    sub: { vi: 'Hiểu dữ liệu trước khi học máy', en: 'Understand data before you let machines learn' } },
  { id: 2, title: { vi: 'Hồi quy: dự đoán con số', en: 'Regression: predicting numbers' },
    sub: { vi: 'Từ đường thẳng đơn giản đến cách máy "tự tìm" lời giải', en: 'From a simple line to how machines find a solution by themselves' } },
  { id: 3, title: { vi: 'Phân loại: dự đoán nhãn', en: 'Classification: predicting categories' },
    sub: { vi: 'Vay được duyệt hay không? Email này có phải lừa đảo không?', en: 'Will the loan be approved? Is this email a scam?' } },
  { id: 4, title: { vi: 'Gom nhóm và Rừng ngẫu nhiên', en: 'Clustering and Random Forests' },
    sub: { vi: 'Khách hàng của bạn có bao nhiêu kiểu? Ai sắp rời bỏ?', en: 'How many kinds of customers do you have? Who is about to leave?' } },
  { id: 5, title: { vi: 'Dự báo chuỗi thời gian tài chính', en: 'Financial time-series forecasting' },
    sub: { vi: 'Vàng, tỷ giá, CPI, VN-Index: dự báo được gì, và trung thực đến đâu?', en: 'Gold, FX, CPI, VN-Index: what can we forecast — and how honest are we?' } },
  { id: 6, title: { vi: 'Machine Learning nhân quả', en: 'Causal Machine Learning' },
    sub: { vi: 'Tương quan không phải nhân quả: thử nghiệm, khớp, Double ML, Causal Forest, uplift', en: 'Correlation is not causation: trials, matching, Double ML, Causal Forest, uplift' } },
  { id: 7, title: { vi: 'Deep Learning trong tài chính và định lượng', en: 'Deep Learning for Finance and Quantitative Analysis' },
    sub: { vi: 'Mạng nơ-ron, LSTM/GRU cho tỷ giá và VN-Index, CNN cho nến, NLP cảm xúc và quản trị mô hình', en: 'Neural nets, LSTM/GRU for FX and VN-Index, CNN for candlesticks, sentiment NLP and model governance' } },
  { id: 8, title: { vi: 'LLM và AI tạo sinh trong tài chính', en: 'LLMs and Generative AI in Finance' },
    sub: { vi: 'Prompting, RAG trên báo cáo HOSE, agent, ảo giác và quản trị AI', en: 'Prompting, RAG over HOSE reports, agents, hallucination and AI governance' } }
];

const T = (vi, en) => ({ vi, en });

export const LESSONS = [
  // ───────────── UNIT 1 ─────────────
  {
    id: '1.1', unit: 1, minutes: 6,
    title: T('Machine Learning là gì?', 'What is Machine Learning?'),
    goal: T('Phân biệt "viết luật" với "học từ ví dụ".', 'Tell "writing rules" apart from "learning from examples".'),
    key: T('ML không phải là "ma thuật": nó là cách để máy tự tìm quy luật từ dữ liệu đã có, thay vì ta viết tay từng luật.', 'ML is not magic: it is a way for a machine to find patterns in past data instead of us hand-writing every rule.'),
    steps: [
      T('Tưởng tượng bạn làm ở một ngân hàng số tại TP.HCM. Mỗi ngày có hàng nghìn tin nhắn khách hàng. Bạn cần lọc ra tin nhắn lừa đảo (ví dụ: "Tài khoản bị khóa, bấm vào link này ngay").\n\nCách 1 (lập trình truyền thống): bạn viết luật "nếu có chữ link thì đánh dấu".', 'Imagine you work at a digital bank in Ho Chi Minh City. Thousands of customer messages arrive each day. You must flag the scams (e.g. "Account locked, click this link now").\n\nWay 1 (traditional programming): you write a rule "if it contains a link, flag it".'),
      T('Vấn đề: kẻ lừa đảo thay đổi cách viết liên tục. Hôm nay là "link", mai là "đường dẫn", là "ib ngay". Viết luật tay sẽ không bao giờ theo kịp, và luật quá chặt thì chặn nhầm tin thật của khách.\n\nỞ ô mô phỏng bên cạnh: hãy thử chặn bằng luật, rồi xem luật đó sai bao nhiêu lần.', 'The problem: scammers keep changing their wording. Today "link", tomorrow "url" or "dm me". Hand-written rules never catch up, and strict rules block genuine messages.\n\nIn the simulation: first block by rule, and watch how often the rule fails.'),
      T('Cách 2 (Machine Learning): bạn đưa cho máy 2.000 tin nhắn cũ đã được dán nhãn "lừa đảo" hoặc "thật". Máy tự tìm ra dấu hiệu nào hay đi kèm lừa đảo.\n\nSau đó máy tạo ra một "luật" của riêng nó, thường tốt hơn luật bạn viết tay.', 'Way 2 (Machine Learning): you give the machine 2,000 old messages already labelled "scam" or "real". The machine finds which signals tend to come with scams.\n\nIt then builds its own "rule", often better than the one you wrote by hand.'),
      T('Bấm "Học từ ví dụ" trong mô phỏng: máy đếm từ trong các tin nhắn mẫu, tìm ra từ nào "có mặt nhiều" ở tin lừa đảo, và dùng điều đó để chấm điểm tin mới.\n\nĐộ chính xác của cách học thường cao hơn hẳn cách viết luật.', 'Click "Learn from examples" in the simulation: the machine counts words in the sample messages, finds words that appear more often in scams, and uses that to score new messages.\n\nAccuracy is usually much higher than with hand-written rules.'),
      T('Có hai kiểu học chính:\n• Có nhãn (supervised): ta biết câu trả lời đúng trong quá khứ, ví dụ "tin này là lừa đảo".\n• Không nhãn (unsupervised): ta chỉ có dữ liệu và muốn máy tự nhóm lại, ví dụ gom khách hàng thành các nhóm chi tiêu.\n\nVí dụ tài chính VN: ngân hàng dùng có nhãn để chấm điểm tín dụng (đã trả nợ hay vỡ nợ), và dùng không nhãn để phát hiện hành vi giao dịch "lạ" trên app.', 'There are two main kinds of learning:\n• Supervised: we know the right answers from the past, e.g. "this message was a scam".\n• Unsupervised: we only have data and want the machine to group it, e.g. cluster customers by spending habits.\n\nVietnamese finance example: banks use supervised learning for credit scoring (repaid vs defaulted) and unsupervised learning to spot "odd" app transactions.')
    ],
    quiz: [
      { q: T('Đâu là ví dụ của lập trình truyền thống?', 'Which is an example of traditional programming?'),
        o: [T('Viết luật "nếu lãi suất > 10% thì cảnh báo"', 'Writing the rule "if interest rate > 10% then alert"'),
            T('Đưa máy 5.000 khoản vay cũ và để máy tự tìm quy luật', 'Giving a machine 5,000 past loans so it finds the pattern itself'),
            T('Nhóm khách hàng tự động theo hành vi', 'Automatically grouping customers by behaviour')],
        a: 0, e: T('Viết luật tay = lập trình truyền thống. Hai ý còn lại là ML.', 'Hand-written rules = traditional programming. The other two are ML.') },
      { q: T('Học có nhãn (supervised) cần gì nhất?', 'What does supervised learning need most?'),
        o: [T('Thật nhiều dữ liệu không có câu trả lời', 'Lots of data with no answers'),
            T('Dữ liệu có câu trả lời đúng trong quá khứ', 'Data that includes the correct past answers'),
            T('Một màn hình lớn', 'A big screen')],
        a: 1, e: T('Nhãn = câu trả lời đúng (vd: đã vỡ nợ / không).', 'Labels = the correct answers (e.g. defaulted / not).') },
      { q: T('Phát hiện giao dịch lạ mà không biết trước "lạ" là gì thường dùng:', 'Spotting unusual transactions without knowing in advance what "unusual" is usually uses:'),
        o: [T('Học không nhãn', 'Unsupervised learning'), T('Excel', 'Excel'), T('Học có nhãn', 'Supervised learning')],
        a: 0, e: T('Không có nhãn "gian lận", máy tự tìm điểm bất thường.', 'There is no "fraud" label; the machine finds what stands out.') }
    ]
  },
  {
    id: '1.2', unit: 1, minutes: 6,
    title: T('Dữ liệu dạng bảng: hàng, cột, biến', 'Tabular data: rows, columns, features'),
    goal: T('Đọc hiểu một bảng dữ liệu như một người làm ML.', 'Read a table of data the way an ML practitioner does.'),
    key: T('Mỗi hàng là một "ví dụ", mỗi cột là một "biến". Cột ta muốn dự đoán gọi là biến mục tiêu (y).', 'Each row is one "example", each column is a "variable". The column we want to predict is the target (y).'),
    steps: [
      T('ML gần như luôn bắt đầu với một bảng. Bảng dưới đây là 8 ngày giao dịch trên thị trường chứng khoán VN (số liệu minh họa).\n\nHãy bấm vào một hàng để xem "một ví dụ" là gì.', 'ML almost always starts with a table. Below are 8 trading days on the Vietnamese stock market (illustrative numbers).\n\nClick a row to see what "one example" means.'),
      T('Mỗi hàng là một ngày = một ví dụ. Mỗi cột là một biến (feature).\n\nCác cột như "Lợi nhuận hôm qua", "Khối lượng", "Khối ngoại mua" là đầu vào (X).', 'Each row is one day = one example. Each column is a feature.\n\nColumns like "Yesterday\'s return", "Volume", "Foreign net buy" are inputs (X).'),
      T('Bấm vào cột "Lợi nhuận ngày mai": đó là biến mục tiêu (y).\n\nCâu hỏi ML sẽ là: "Dựa vào X (hôm nay), hãy đoán y (ngày mai)".', 'Click the "Tomorrow\'s return" column: that is the target (y).\n\nThe ML question becomes: "Given today\'s X, predict tomorrow\'s y".'),
      T('Lưu ý quan trọng: "Ngày mai" phải là tương lai so với "Hôm nay". Nếu lỡ dùng thông tin của ngày mai để đoán ngày mai, bạn sẽ ra kết quả đẹp giả tạo. Lỗi này gọi là "rò rỉ dữ liệu" (data leakage), và rất phổ biến trong các báo cáo tài chính.', 'Important: "Tomorrow" must be in the future relative to "Today". If tomorrow\'s information sneaks in, you get beautiful but fake results. This is called "data leakage", and it is very common in finance reports.'),
      T('Trước khi đưa vào máy, dữ liệu thường được "làm sạch": xử lý ô trống, chuẩn hóa đơn vị (triệu/tỷ đồng), chuyển chữ thành số (ví dụ ngành: "Ngân hàng" = 1, "BĐS" = 2).', 'Before going into the machine, data is usually "cleaned": fill empty cells, normalize units (millions/billions of VND), turn words into numbers (e.g. sector: "Banking" = 1, "Real estate" = 2).')
    ],
    quiz: [
      { q: T('Trong bảng dữ liệu ML, "mỗi hàng" là gì?', 'In an ML table, what is "each row"?'),
        o: [T('Một biến', 'One variable'), T('Một ví dụ (một quan sát)', 'One example (one observation)'), T('Một mô hình', 'One model')],
        a: 1, e: T('Hàng = ví dụ; cột = biến.', 'Row = example; column = variable.') },
      { q: T('Biến mục tiêu (y) là gì?', 'What is the target (y)?'),
        o: [T('Biến ta muốn dự đoán', 'The variable we want to predict'), T('Biến số ngày tháng', 'The date column'), T('Tên cột đầu tiên', 'The first column name')],
        a: 0 },
      { q: T('Dùng dữ liệu của ngày mai để đoán lợi nhuận ngày mai là lỗi gì?', 'Using tomorrow\'s data to predict tomorrow\'s return is which mistake?'),
        o: [T('Overfitting', 'Overfitting'), T('Rò rỉ dữ liệu', 'Data leakage'), T('Underfitting', 'Underfitting')],
        a: 1 }
    ]
  },
  {
    id: '1.3', unit: 1, minutes: 6,
    title: T('Trung bình: phần chia công bằng', 'The mean: a fair share'),
    goal: T('Hiểu trung bình như việc "san bằng" các cột.', 'Understand the mean as "levelling" the bars.'),
    key: T('Trung bình = tổng ÷ số lượng. Nó chính là "mực nước" nếu ta đổ hết chiều cao của các cột vào một bể.', 'Mean = total ÷ count. It is the water level if you poured the height of every bar into one tank.'),
    steps: [
      T('Một cửa hàng vàng trên đường Nguyễn Huệ bán được 7 chiếc nhẫn trong một tuần với lợi nhuận (triệu đồng) như các cột bên cạnh. Hãy kéo các cột để "san bằng" chúng.', 'A gold shop on Nguyen Hue street sold 7 rings in a week with the profits (million VND) shown in the bars. Drag the bars to "level" them.'),
      T('Dù bạn dời bao nhiêu qua lại, tổng chiều cao không đổi. Khi tất cả bằng nhau, mỗi cột chính là trung bình.\n\nTrung bình = (10+12+15+18+25+30+30) ÷ 7 = 20.', 'However you move them around, the total height stays the same. When all bars are equal, each one is the mean.\n\nMean = (10+12+15+18+25+30+30) ÷ 7 = 20.'),
      T('Bấm "Thêm giá trị bất thường": một ngày bán được nhẫn cưới cho mùa cưới với lợi nhuận rất cao. Xem trung bình thay đổi thế nào.', 'Click "Add an outlier": one wedding-season day brought in a huge profit. Watch how the mean changes.'),
      T('Trung bình rất nhạy với giá trị cực đoan. Nếu có 6 người thu nhập 10 triệu và 1 người thu nhập 1 tỷ, "trung bình" sẽ nói mọi người "khá giả".\n\nKhi dữ liệu lệch, nên xem thêm trung vị (median): sắp xếp rồi lấy giá trị giữa. Ở ví dụ này trung vị là 15.', 'The mean is very sensitive to extreme values. If 6 people earn 10 million and one earns 1 billion, the "average" says everyone is well off.\n\nWith skewed data, also look at the median: sort and take the middle value. Here the median is 15.'),
      T('Ứng dụng: lãi suất cho vay "trung bình", giá vàng "trung bình" năm, điểm trung bình học kỳ. Khi đọc một con số trung bình trên báo, hãy hỏi ngay: "Có giá trị cực đoan nào không?"', 'Uses: "average" lending rate, yearly "average" gold price, semester GPA. When you read an average in the news, immediately ask: "Any extreme values hiding in there?"')
    ],
    quiz: [
      { q: T('Trung bình của 4, 6, 8, 10 là?', 'The mean of 4, 6, 8, 10 is?'),
        o: [T('6', '6'), T('7', '7'), T('8', '8')], a: 1, e: T('(4+6+8+10) ÷ 4 = 7.', '(4+6+8+10) ÷ 4 = 7.') },
      { q: T('Khi có một giá trị cực đoan rất lớn, chỉ số nào "ổn định" hơn trung bình?', 'When one value is extremely large, which is more "stable" than the mean?'),
        o: [T('Trung vị', 'Median'), T('Tổng', 'Total'), T('Trung bình', 'Mean')], a: 0 },
      { q: T('Thu nhập trung bình bị kéo lên bởi:', 'The average income is pushed up by:'),
        o: [T('Nhiều người thu nhập thấp', 'Many low earners'), T('Một vài người thu nhập rất cao', 'A few very high earners'), T('Không gì cả', 'Nothing')], a: 1 }
    ]
  },
  {
    id: '1.4', unit: 1, minutes: 7,
    title: T('Độ phân tán: phương sai và độ lệch chuẩn', 'Spread: variance and standard deviation'),
    goal: T('Đo "sự dao động" chứ không chỉ "mức trung bình".', 'Measure "how much things swing", not just "the average".'),
    key: T('Hai thứ có cùng trung bình vẫn có thể rất khác nhau về độ "bấp bênh". Độ lệch chuẩn đo điều đó.', 'Two things can share the same average yet differ wildly in how "bumpy" they are. The standard deviation measures that.'),
    steps: [
      T('Hai quỹ đầu tư đều báo lợi nhuận "trung bình 10%/năm". Nhưng quỹ A năm nào cũng gần 10%, còn quỹ B lúc +40%, lúc −20%.\n\nBạn sẽ chọn quỹ nào cho tiền hưu trí? Trung bình giống nhau, nhưng cảm giác khác hẳn nhau.', 'Two funds both report an "average 10% per year". Fund A is close to 10% every year; Fund B goes +40% one year and −20% the next.\n\nWhich would you choose for retirement money? Same average, very different experience.'),
      T('Bước 1: tính độ lệch của từng năm so với trung bình. Bấm "Hiện độ lệch" trong mô phỏng.\n\nNếu cộng tất cả độ lệch (có dấu), luôn được 0: phần "trên" triệt tiêu phần "dưới".', 'Step 1: measure each year\'s gap from the mean. Click "Show gaps".\n\nIf you add all signed gaps, you always get 0: the "above" parts cancel the "below" parts.'),
      T('Bước 2: bình phương mỗi độ lệch để bỏ dấu âm. Bước 3: lấy trung bình các bình phương đó = phương sai.\n\nPhương sai là "số đo độ phân tán", nhưng đơn vị đã bị bình phương (%²), khó hiểu.', 'Step 2: square each gap to remove the minus signs. Step 3: average those squares = the variance.\n\nThe variance is our measure of spread, but its unit is squared (%²), which is hard to read.'),
      T('Bước 4: lấy căn bậc hai = độ lệch chuẩn (standard deviation, SD). Nó quay lại cùng đơn vị với dữ liệu (%/năm).\n\nKéo thanh trượt "Mức nhiễu" để xem SD tăng khi dữ liệu dao động mạnh hơn.', 'Step 4: take the square root = the standard deviation (SD). It is back in the data\'s own unit (%/year).\n\nDrag the "Noise level" slider to watch SD rise as the data swings more.'),
      T('Quy tắc ngón tay cái (dữ liệu dạng chuông): khoảng 68% giá trị nằm trong khoảng trung bình ± 1 SD, khoảng 95% trong ± 2 SD.\n\nTrong tài chính, SD của lợi nhuận chính là "độ biến động" (volatility) mà các quỹ dùng để báo rủi ro. Quỹ B ở trên sẽ có SD lớn gấp nhiều lần quỹ A.', 'Rule of thumb (bell-shaped data): about 68% of values fall within mean ± 1 SD, about 95% within ± 2 SD.\n\nIn finance, the SD of returns is the "volatility" funds report as risk. Fund B above would have a much larger SD than Fund A.')
    ],
    quiz: [
      { q: T('Phương sai của dữ liệu không đổi (tất cả giá trị bằng nhau) bằng?', 'The variance of constant data (all values equal) is?'),
        o: [T('1', '1'), T('0', '0'), T('Trung bình', 'The mean')], a: 1 },
      { q: T('Độ lệch chuẩn = ?', 'Standard deviation = ?'),
        o: [T('Căn bậc hai của phương sai', 'Square root of the variance'), T('Bình phương của trung bình', 'Square of the mean'), T('Tổng các độ lệch', 'Sum of the gaps')],
        a: 0, e: T('Tổng các độ lệch luôn = 0, nên ta bình phương rồi mới lấy căn.', 'The sum of gaps is always 0, so we square first, then take the root.') },
      { q: T('Hai quỹ cùng lợi nhuận trung bình, quỹ có SD lớn hơn:', 'Two funds share the same average; the one with the larger SD:'),
        o: [T('An toàn hơn', 'Is safer'), T('Biến động (rủi ro) hơn', 'Is more volatile (risky)'), T('Có trung bình lớn hơn', 'Has a bigger average')], a: 1 }
    ]
  },
  {
    id: '1.5', unit: 1, minutes: 6,
    title: T('Phân phối và giá trị bất thường', 'Distributions and outliers'),
    goal: T('Nhìn hình dạng dữ liệu bằng biểu đồ tần suất.', 'See the shape of data with a histogram.'),
    key: T('Dữ liệu có "hình dạng": chuông, lệch trái, lệch phải, hai đỉnh. Hình dạng quyết định cách ta phân tích.', 'Data has a "shape": bell, skewed, two-peaked. The shape decides how we analyse it.'),
    steps: [
      T('Đây là biểu đồ tần suất số tiền rút ATM (nghìn đồng) của 200 lượt trong một ngày tại một máy ở Hà Nội.\n\nChiều cao mỗi cột = số lượt có số tiền đó.', 'This histogram shows ATM withdrawal amounts (thousand VND) for 200 transactions in one day at a machine in Hanoi.\n\nEach bar\'s height = number of withdrawals of that amount.'),
      T('Chú ý các đỉnh ở 2.000, 3.000, 5.000 nghìn đồng: đó là các mệnh giá "đẹp" người ta hay chọn. Dữ liệu thật thường có cấu trúc như vậy, không "lý tưởng" như sách giáo khoa.', 'Notice the spikes at 2,000, 3,000 and 5,000: people pick "round" amounts. Real data is structured like this, never as tidy as textbooks suggest.'),
      T('Bấm "Thêm một ông chủ rút tiền" hoặc thêm giá trị bất thường: một giao dịch 50 triệu. Biểu đồ sẽ "kéo dài" sang phải.\n\nĐây là phân phối lệch phải: đuôi dài bên phải, do một vài giá trị rất lớn.', 'Click "Add an outlier": one 50 million withdrawal. The histogram stretches to the right.\n\nThis is a right-skewed distribution: a long right tail made by a few very large values.'),
      T('Khi dữ liệu lệch phải, trung bình > trung vị. Với dữ liệu tài chính như giá BĐS, thu nhập, lượng người đăng bài mạng xã hội, điều này gặp suốt.\n\nMột cách phổ biến để xử lý: lấy logarit của dữ liệu, biến đường "kéo dài" thành dạng gần chuông.', 'With right-skewed data, mean > median. Finance data such as house prices, income and social-media post counts is skewed all the time.\n\nA common fix: take the logarithm, turning the long tail into something close to a bell.'),
      T('Vì sao quan trọng? Nếu huấn luyện mô hình dự đoán doanh thu khi dữ liệu lệch mạnh, mô hình sẽ "học" rất giỏi các giao dịch nhỏ và "sốc" trước giao dịch lớn. Hiểu phân phối giúp bạn chọn cách xử lý đúng.', 'Why it matters: train a revenue model on strongly skewed data and it learns small transactions very well but panics on large ones. Knowing the distribution helps you choose the right treatment.')
    ],
    quiz: [
      { q: T('Trong dữ liệu lệch phải, mối quan hệ thường gặp là:', 'In right-skewed data, we usually see:'),
        o: [T('Trung bình > trung vị', 'Mean > median'), T('Trung bình = trung vị', 'Mean = median'), T('Trung bình < trung vị', 'Mean < median')], a: 0 },
      { q: T('Đuôi dài bên phải do đâu?', 'What causes a long right tail?'),
        o: [T('Nhiều giá trị nhỏ', 'Many small values'), T('Một vài giá trị rất lớn', 'A few very large values'), T('Dữ liệu bị thiếu', 'Missing data')], a: 1 },
      { q: T('Phép biến đổi hay dùng cho dữ liệu lệch phải:', 'A common transformation for right-skewed data:'),
        o: [T('Bình phương', 'Square it'), T('Logarit', 'Logarithm'), T('Đổi dấu', 'Flip the sign')], a: 1 }
    ]
  },
  {
    id: '1.6', unit: 1, minutes: 7,
    title: T('Tương quan: hai thứ cùng đi với nhau?', 'Correlation: do two things move together?'),
    goal: T('Đọc hệ số tương quan r và không nhầm với nhân quả.', 'Read the correlation r and never confuse it with cause.'),
    key: T('Tương quan đo "cùng đi cùng chiều, cùng mạnh" ra sao, từ −1 đến +1. Tương quan không có nghĩa là nguyên nhân.', 'Correlation measures how strongly two things move together, from −1 to +1. Correlation does not imply cause.'),
    steps: [
      T('Giả lập minh họa: mỗi điểm là một ngày, trục ngang là lợi suất VN-Index, trục dọc là lợi suất chứng chỉ quỹ trái phiếu. Kéo thanh trượt để đổi mối quan hệ giữa hai biến.', 'Illustrative simulation: each dot is a day, x = VN-Index return, y = bond-fund certificate return. Drag the slider to change how the two variables relate.'),
      T('r = +1: mỗi khi chỉ số tăng, quỹ cũng tăng đúng mức. Các điểm nằm trên một đường thẳng dốc lên.', 'r = +1: whenever the index rises, the fund rises in step. The dots lie exactly on an upward line.'),
      T('r = 0: biết chỉ số hôm nay tăng hay giảm không giúp gì để đoán quỹ. Các điểm là một đám mây tròn, không theo hướng nào.', 'r = 0: knowing whether the index rose tells you nothing about the fund. The dots form a round cloud with no direction.'),
      T('r âm: khi chỉ số tăng, quỹ giảm. Ví dụ thực tế: khi thị trường hoảng loạn, nhà đầu tư chạy sang vàng, nên giá vàng và chứng khoán thường ngược chiều (một phần). Đây là lý do các quỹ giữ vàng hoặc trái phiếu để "giảm tương quan" danh mục.', 'Negative r: when the index rises, the fund falls. Real example: in a panic, investors run to gold, so gold and stocks often move in opposite directions (partly). That is why funds hold gold or bonds to lower portfolio correlation.'),
      T('Cảnh báo kinh điển: "Kem bán chạy nhất là ngày có nhiều người chết đuối." Tương quan cao, nhưng ăn kem không làm người ta chết đuối. Cả hai cùng tăng khi trời nóng, đó là biến gây nhiễu (confounder).\n\nMột ví dụ khác: cổ phiếu giáo dục tăng khi số người dùng AI tăng. Đừng vội kết luận AI làm cổ phiếu tăng; có thể cả hai cùng chịu ảnh hưởng của một xu hướng khác.', 'Classic warning: "Ice cream sales peak on days with most drownings." Strong correlation, yet ice cream does not drown people. Both rise in hot weather, a confounder.\n\nAnother: education stocks rise as AI usage grows. Do not jump to "AI drives the stock"; both may follow some other trend.'),
      T('r chỉ đo quan hệ tuyến tính. Một quan hệ hình chữ U (quá ít lãi suất thì lạm phát, quá cao thì suy thoái) có thể cho r ≈ 0 dù rõ ràng có liên hệ.', 'r only measures linear relations. A U-shaped relation (very low rates cause inflation, very high rates cause recession) can give r ≈ 0 even though a link clearly exists.')
    ],
    quiz: [
      { q: T('r = −0,9 nghĩa là:', 'r = −0.9 means:'),
        o: [T('Quan hệ nghịch, rất mạnh', 'Strong negative relation'), T('Quan hệ thuận, yếu', 'Weak positive relation'), T('Không có quan hệ', 'No relation')], a: 0 },
      { q: T('Tương quan mạnh có nghĩa một biến gây ra biến kia?', 'Does strong correlation mean one variable causes the other?'),
        o: [T('Đúng', 'Yes'), T('Không, có thể do biến thứ ba (confounder)', 'No, it may be a third (confounding) variable'), T('Chỉ khi r > 0,5', 'Only when r > 0.5')], a: 1 },
      { q: T('Quan hệ hình chữ U có thể có r:', 'A U-shaped relation may have r:'),
        o: [T('Gần 0 dù có liên hệ', 'Near 0 despite a real link'), T('Luôn bằng 1', 'Always 1'), T('Luôn âm', 'Always negative')], a: 0 }
    ]
  },

  // ───────────── UNIT 2 ─────────────
  {
    id: '2.1', unit: 2, minutes: 5,
    title: T('Nhìn dữ liệu trước: biểu đồ phân tán', 'Look first: scatter plots'),
    goal: T('Dùng biểu đồ phân tán để "nhìn thấy" quan hệ.', 'Use scatter plots to "see" a relationship.'),
    key: T('Luôn vẽ dữ liệu trước khi làm mô hình. Biểu đồ cho thấy hình dạng, cụm, ngoại lai mà một con số r không kể hết.', 'Always plot your data before modelling. A chart shows shape, clusters and outliers that a single r value hides.'),
    steps: [
      T('Bài toán: một quỹ ở TP.HCM muốn đoán chỉ số VN-Index cuối phiên dựa vào chỉ số lúc 11:30 (giờ nghỉ trưa). Dữ liệu: 40 ngày.', 'Problem: a fund in Ho Chi Minh City wants to guess the closing VN-Index from the 11:30 level (lunch break). Data: 40 days.'),
      T('Mỗi điểm = một ngày. Trục ngang: chỉ số lúc 11:30. Trục dọc: chỉ số lúc đóng cửa. Bấm "Dữ liệu mới" để xem các tình huống khác nhau.\n\nXu hướng: các điểm đi lên từ trái sang phải, sáng tăng thì chiều có xu hướng tăng.', 'Each dot = one day. x = 11:30 index, y = closing index. Click "New data" for other scenarios.\n\nThe points climb from left to right: a stronger morning tends to bring a stronger close.'),
      T('Bấm "Thêm ngoại lai": một ngày có tin Ngân hàng Nhà nước họp khẩn. Một điểm nằm xa hẳn đám đông. Các điểm ngoại lai có thể kéo đường mô hình lệch đi rất nhiều.', 'Click "Add outlier": a day of an emergency central-bank meeting. One dot sits far from the crowd. Outliers can drag the model line far off.'),
      T('Quy tắc thực hành: 1) vẽ biểu đồ phân tán, 2) xem hình dạng có tuyến tính không, 3) xem có cụm hay ngoại lai không, 4) rồi mới chọn mô hình.\n\nNếu hình dạng là cong, một đường thẳng sẽ kém; lúc đó dùng mô hình cong hoặc thêm biến.', 'Practice rule: 1) plot the scatter, 2) check whether the shape is linear, 3) look for clusters or outliers, 4) only then pick a model.\n\nIf the shape curves, a straight line will do poorly; use a curved model or add features.')
    ],
    quiz: [
      { q: T('Trước khi làm mô hình, việc nên làm đầu tiên:', 'Before building a model, the first thing to do:'),
        o: [T('Vẽ biểu đồ dữ liệu', 'Plot the data'), T('Dùng mạng nơ-ron', 'Use a neural network'), T('Xóa một nửa dữ liệu', 'Delete half the data')], a: 0 },
      { q: T('Điểm ngoại lai có thể:', 'An outlier can:'),
        o: [T('Kéo đường mô hình lệch đi', 'Pull the model line off'), T('Không ảnh hưởng gì', 'Have no effect'), T('Luôn làm mô hình tốt hơn', 'Always improve the model')], a: 0 }
    ]
  },
  {
    id: '2.2', unit: 2, minutes: 6,
    title: T('Đường hồi quy tuyến tính', 'The linear regression line'),
    goal: T('Hiểu y = a + b·x trong ngôn ngữ đời thường.', 'Understand y = a + b·x in everyday language.'),
    key: T('Đường hồi quy là "cây gậy tựa lưng vào đám mây điểm". Hệ số góc b cho biết x tăng 1 thì y thay đổi trung bình bao nhiêu.', 'The regression line is a "stick leaning on the cloud of dots". The slope b says how much y changes on average when x rises by 1.'),
    steps: [
      T('Ví dụ: một chuỗi cà phê ở Đà Nẵng ghi lại "chi tiêu quảng cáo Facebook" (triệu đồng) và "doanh thu" (triệu đồng) của 12 cửa hàng trong tháng. Hãy tự kéo đường thẳng để "khớp" dữ liệu.', 'Example: a coffee chain in Da Nang records "Facebook ad spend" (million VND) and "revenue" (million VND) for 12 stores in a month. Drag the line yourself to "fit" the data.'),
      T('Mỗi đường thẳng có hai núm: b là độ dốc (xoay đường), a là điểm cắt trục dọc (dịch lên/xuống). Thử vô số đường, bạn sẽ thấy có một đường "cân bằng" nhất.', 'Every line has two knobs: b is the slope (rotate), a is the intercept (move up/down). Try many lines and you will feel one "most balanced" line.'),
      T('Ý nghĩa: nếu a = 150 và b = 4, thì cửa hàng chi 10 triệu quảng cáo dự đoán doanh thu ≈ 150 + 4×10 = 190 triệu.\n\nDiễn giải b: cứ thêm 1 triệu quảng cáo, doanh thu trung bình tăng thêm khoảng 4 triệu.', 'Meaning: if a = 150 and b = 4, a store spending 10 million on ads is predicted to earn 150 + 4×10 = 190 million.\n\nInterpretation of b: each extra million in ads is linked to about 4 million more revenue on average.'),
      T('Cẩn thận: đây là quan hệ trung bình trên dữ liệu quá khứ. Có thể 3 triệu đầu tiên rất hiệu quả còn 20 triệu sau thì "bão hòa". Đường thẳng không kể được câu chuyện đó.\n\nVà như bài 1.6, "quảng cáo đi với doanh thu" chưa chắc là "quảng cáo gây ra doanh thu": chuỗi có thể chọn tăng quảng cáo vào tháng khai trương.', 'Careful: this is an average relation from past data. Maybe the first 3 million are very effective and the next 20 million saturate. A straight line cannot tell that story.\n\nAnd as in lesson 1.6, "ads go with revenue" is not yet "ads cause revenue": the chain may just boost ads in opening months.'),
      T('Bấm "Hiện đường hồi quy" để xem đường máy tính ra (đường "bình phương tối thiểu", bài tiếp theo sẽ giải thích vì sao đó là đường tốt nhất).', 'Click "Show regression line" to see the line the machine computes (the "least squares" line; the next lesson explains why it is the best one).')
    ],
    quiz: [
      { q: T('Trong y = a + b·x, b là:', 'In y = a + b·x, b is:'),
        o: [T('Độ dốc: x tăng 1 thì y tăng bao nhiêu', 'Slope: how much y rises when x rises by 1'), T('Giá trị y khi x = 0, chỉ vậy thôi', 'Only the value of y at x = 0'), T('Số điểm dữ liệu', 'The number of data points')], a: 0 },
      { q: T('a = 100, b = 3. Với x = 10, dự đoán y = ?', 'a = 100, b = 3. For x = 10, predicted y = ?'),
        o: [T('30', '30'), T('130', '130'), T('310', '310')], a: 1 },
      { q: T('Một đường thẳng kém phù hợp khi:', 'A straight line fits poorly when:'),
        o: [T('Quan hệ cong hoặc bão hòa', 'The relation curves or saturates'), T('Dữ liệu có 10 điểm', 'The data has 10 points'), T('x và y cùng đơn vị', 'x and y share units')], a: 0 }
    ]
  },
  {
    id: '2.3', unit: 2, minutes: 7,
    title: T('Bình phương tối thiểu: thế nào là "khớp tốt"?', 'Least squares: what makes a good fit?'),
    goal: T('Đo sai số bằng các hình vuông và tìm giá trị nhỏ nhất.', 'Measure error with squares and find the minimum.'),
    key: T('Sai số tốt nhất để tối thiểu hóa là tổng các bình phương khoảng cách từ điểm đến đường. Đó là hàm mất mát (loss).', 'The error to minimise is the sum of squared distances from the points to the line. That is the loss function.'),
    steps: [
      T('Quay lại chuỗi cà phê. Với mỗi cửa hàng, vẽ một hình vuông có cạnh = khoảng cách từ điểm thật đến đường dự đoán (phần dư, residual).\n\nHình vuông = phần dư bình phương. Đường càng "đi qua giữa" đám điểm, tổng diện tích càng nhỏ.', 'Back to the coffee chain. For each store, draw a square whose side is the distance from the real dot to the predicted line (the residual).\n\nSquare area = squared residual. The more the line passes "through the middle" of the dots, the smaller the total area.'),
      T('Vì sao bình phương mà không phải trị tuyệt đối? Bình phương "phạt nặng" các sai số lớn: một điểm sai 10 bị phạt 100, còn 10 điểm sai 1 cộng lại chỉ 10. Nó cũng dễ tối ưu bằng toán học (đạo hàm mượt).', 'Why squares instead of absolute values? Squaring "punishes" big errors hard: one error of 10 costs 100, while ten errors of 1 cost 10 in total. It is also easy to optimise mathematically (smooth derivative).'),
      T('Trong mô phỏng, kéo độ dốc để thay đổi đường và xem "Loss" thay đổi. Bạn sẽ thấy loss giảm dần khi đường tiến về vị trí tốt nhất rồi lại tăng khi đi quá xa.', 'In the simulation, drag the slope and watch the "Loss" change. It falls as the line approaches the best position, then rises again as you go past it.'),
      T('Bấm "Tìm tối ưu": máy thử rất nhiều đường và chọn đường có loss nhỏ nhất. Với hồi quy tuyến tính, luôn có công thức chính xác cho đường tốt nhất (không cần thử mò).', 'Click "Find optimum": the machine tries many lines and keeps the lowest loss. For linear regression there is always an exact formula for the best line (no guessing needed).'),
      T('Quan trọng: điểm tối ưu (đáy của "thung lũng loss") chính là mục tiêu mà mọi mô hình ML nhắm tới. Chỉ khác là các mô hình lớn (mạng nơ-ron) có hàng triệu "núm" thay vì 2, nên không thể tìm bằng công thức. Đó là lý do cần đến gradient descent ở bài sau.', 'Important: the optimum (the bottom of the "loss valley") is the goal of every ML model. The difference is that big models (neural networks) have millions of knobs instead of 2, so no formula exists. That is why we need gradient descent next.')
    ],
    quiz: [
      { q: T('Hàm mất mát bình phương tối thiểu dùng gì?', 'Least-squares loss uses:'),
        o: [T('Tổng phần dư bình phương', 'Sum of squared residuals'), T('Tổng phần dư (có dấu)', 'Sum of signed residuals'), T('Số điểm dữ liệu', 'Number of data points')],
        a: 0, e: T('Tổng có dấu luôn bằng 0 với đường hồi quy, không dùng được.', 'The signed sum is always 0 for the regression line, so it is useless.') },
      { q: T('Bình phương phạt điểm sai lớn:', 'Squaring punishes big errors:'),
        o: [T('Nhẹ hơn', 'Less'), T('Nặng hơn nhiều', 'Much more'), T('Bằng nhau', 'Equally')], a: 1 },
      { q: T('Mục tiêu khi huấn luyện mô hình:', 'The goal of model training:'),
        o: [T('Tối đa loss', 'Maximise the loss'), T('Tối thiểu loss', 'Minimise the loss'), T('Loss = 100', 'Loss = 100')], a: 1 }
    ]
  },
  {
    id: '2.4', unit: 2, minutes: 8,
    title: T('Gradient descent: đi xuống dốc', 'Gradient descent: walking downhill'),
    goal: T('Hiểu cách máy "tự bò" về điểm tốt nhất.', 'Understand how a machine "crawls" to the best point.'),
    key: T('Đứng trên thung lũng loss, nhìn xuống dốc (gradient), bước một đoạn nhỏ. Lặp lại nhiều lần là tới đáy. Tốc độ bước = learning rate.', 'Standing on the loss valley, look downhill (the gradient) and take a small step. Repeat and you reach the bottom. Step size = learning rate.'),
    steps: [
      T('Tưởng tượng bạn bị bịt mắt đặt lên sườn đồi ở Đà Lạt. Bạn không thấy đáy hồ, chỉ cảm nhận được mũi chân đang dốc về hướng nào. Bạn bước về hướng dốc xuống. Lặp lại đủ lâu, bạn tới đáy thung lũng.', 'Imagine being blindfolded on a hillside in Da Lat. You cannot see the lake, only feel which way the ground slopes under your feet. You step downhill. Repeat long enough and you reach the valley floor.'),
      T('Đây là biểu đồ loss theo độ dốc của đường hồi quy. Đáy thung lũng là độ dốc tốt nhất. Bấm "Một bước" để xem máy bước.', 'This chart shows loss against the line\'s slope. The valley bottom is the best slope. Click "One step" to watch the machine move.'),
      T('Mỗi bước: 1) đo độ dốc (gradient) tại chỗ đang đứng, 2) bước ngược hướng dốc lên, độ dài = learning rate × độ dốc.', 'Each step: 1) measure the slope (gradient) where you stand, 2) step opposite to uphill, length = learning rate × gradient.'),
      T('Learning rate quá nhỏ: rất chậm, nhưng an toàn. Kéo thanh trượt "Tốc độ" sang nhỏ và chạy. Quá lớn: bạn nhảy qua đáy rồi nhảy lại, thậm chí "văng" ra xa (khi vượt giới hạn thì loss tăng vọt).', 'Learning rate too small: very slow but safe. Drag "Step size" low and run. Too large: you leap across the bottom and back, or even fly off (once past the limit, loss explodes).'),
      T('Đây chính là cốt lõi của mọi mô hình hiện đại: ChatGPT, mô hình phát hiện gian lận thẻ tín dụng, mô hình dự đoán giá. Chúng có hàng tỷ "núm" nên không có công thức, chỉ có thể đi bộ xuống dốc. Các mô hình đó có "địa hình" cực kỳ phức tạp, nhưng cùng một ý tưởng.', 'This is the core of every modern model: ChatGPT, credit-card fraud detection, price forecasting. They have billions of knobs and no formula, so they can only walk downhill. Their "terrain" is far more complex, but the idea is identical.'),
      T('Mẹo thực tế: loss giảm rồi dao động? Giảm learning rate. Loss không giảm? Tăng một chút hoặc kiểm tra dữ liệu (số liệu sai đơn vị rất hay gây ra chuyện này).', 'Practical tip: loss falls then bounces? Lower the learning rate. Loss never falls? Raise it a bit or check the data (wrong units very often cause this).')
    ],
    quiz: [
      { q: T('Gradient cho biết gì?', 'What does the gradient tell you?'),
        o: [T('Hướng dốc nhất (lên hoặc xuống)', 'The steepest direction (up or down)'), T('Số điểm dữ liệu', 'The number of data points'), T('Đơn vị đo', 'The unit')], a: 0 },
      { q: T('Learning rate quá lớn thường gây:', 'A too-large learning rate usually causes:'),
        o: [T('Học rất chậm', 'Very slow learning'), T('Nhảy qua đáy, loss dao động hoặc tăng vọt', 'Overshooting, loss bouncing or exploding'), T('Không có tác dụng', 'No effect')], a: 1 },
      { q: T('Vì sao mạng nơ-ron cần gradient descent?', 'Why do neural networks need gradient descent?'),
        o: [T('Quá nhiều tham số, không có công thức chính xác', 'Too many parameters, no exact formula'), T('Dữ liệu quá ít', 'Too little data'), T('Máy tính chậm', 'Computers are slow')], a: 0 }
    ]
  },
  {
    id: '2.5', unit: 2, minutes: 7,
    title: T('Huấn luyện, kiểm định và overfitting', 'Training, testing and overfitting'),
    goal: T('Hiểu vì sao mô hình "thuộc bài" lại là điều xấu.', 'Understand why a model that "memorises" is bad.'),
    key: T('Mô hình chỉ giỏi trên dữ liệu đã học nhưng kém trên dữ liệu mới gọi là overfit. Cách phát hiện: giữ riêng một phần dữ liệu (test) không cho mô hình thấy.', 'A model that excels on the data it learned but fails on new data is overfitting. The cure: hold back a test set the model never sees.'),
    steps: [
      T('Hai sinh viên cùng ôn thi kinh tế lượng. Bạn A hiểu công thức và biết khi nào áp dụng. Bạn B học thuộc từng lời giải của 10 đề mẫu. Cho đề mới, A làm ổn, B "tắc".', 'Two students revise for an econometrics exam. A understands the formulas and when to use them. B memorises every answer of 10 past papers. Given a new paper, A does fine; B freezes.'),
      T('Bạn B là mô hình overfit. Đồ thị bên cạnh: các chấm xanh là dữ liệu huấn luyện (train), chấm cam là dữ liệu kiểm định (test) mà mô hình không thấy khi học.', 'Student B is an overfitted model. In the chart, blue dots are training data, orange dots are test data the model never sees while learning.'),
      T('Kéo "Độ phức tạp" (bậc của đường cong). Bậc 1: đường thẳng, đơn giản, sai số train và test đều khá cao (underfit). Bậc 9: đường uốn lượn chạy qua từng chấm xanh, nhưng sai lệch hẳn các chấm cam.', 'Drag "Complexity" (the curve degree). Degree 1: a simple line, moderate error on both train and test (underfit). Degree 9: a wiggly curve passing through every blue dot but far off the orange ones.'),
      T('Nhìn bảng số: khi bậc tăng, sai số train luôn giảm nhưng sai số test giảm rồi tăng lại. Chọn độ phức tạp tại điểm sai số test nhỏ nhất.', 'Watch the numbers: as degree rises, training error always falls, while test error falls then rises. Pick the complexity where test error is lowest.'),
      T('Ứng dụng trong tài chính: một chiến lược giao dịch "vàng" trên dữ liệu 2015–2019 thường "chết" năm 2020. Lý do: quá nhiều luật được khớp cho quá khứ. Vì vậy các quỹ chia dữ liệu theo thời gian: học trên quá khứ, kiểm định trên tương lai gần (ví dụ học 2015–2019, thử 2020).\n\nNgoài ra có các cách chống overfit: dùng ít biến hơn, "trộn ngẫu nhiên" nhiều phần (cross-validation), hoặc "phạt độ phức tạp" (regularization).', 'Finance use: a "golden" trading strategy on 2015–2019 data often dies in 2020, because too many rules were tuned to the past. Funds therefore split data by time: learn on the past, test on the near future (e.g. learn 2015–2019, test 2020).\n\nOther anti-overfit tools: fewer features, cross-validation, or penalising complexity (regularization).')
    ],
    quiz: [
      { q: T('Sai số train rất thấp, sai số test rất cao nghĩa là:', 'Very low train error with very high test error means:'),
        o: [T('Overfitting', 'Overfitting'), T('Underfitting', 'Underfitting'), T('Mô hình hoàn hảo', 'A perfect model')], a: 0 },
      { q: T('Để phát hiện overfit, ta cần:', 'To detect overfitting we need:'),
        o: [T('Một tập kiểm định mô hình không thấy khi học', 'A test set the model never sees while learning'), T('Càng nhiều núm càng tốt', 'As many knobs as possible'), T('Xóa dữ liệu test', 'Delete the test data')], a: 0 },
      { q: T('Dữ liệu tài chính nên chia train/test thế nào?', 'How should financial data be split into train/test?'),
        o: [T('Trộn ngẫu nhiên mọi ngày', 'Randomly shuffle all days'), T('Theo thời gian: học quá khứ, thử tương lai', 'By time: learn the past, test the future'), T('Theo alphabet', 'Alphabetically')], a: 1 }
    ]
  },
  {
    id: '2.6', unit: 2, minutes: 8,
    title: T('Ví dụ thực tế: dự đoán chỉ số VN-Index', 'Case study: forecasting the VN-Index'),
    goal: T('Áp dụng cả chương vào một bài toán tài chính thật.', 'Apply the whole unit to a real finance problem.'),
    key: T('Quy trình chuẩn: dữ liệu → biểu đồ → mô hình → train/test → đánh giá. Đánh giá tốt hơn hẳn một con số trung bình: so với đoán mò.', 'Standard pipeline: data → plot → model → train/test → evaluate. Evaluate against a naive baseline, not just an average number.'),
    steps: [
      T('Bài toán: quỹ muốn đoán lợi suất tuần tới của VN-Index từ các biến đã biết tuần này: khối lượng giao dịch (log), tỷ giá USD/VND, và tỷ lệ khối ngoại mua ròng. Dữ liệu ở đây là giả lập để minh họa.', 'Problem: a fund wants to predict next week\'s VN-Index return from this week\'s knowns: trading volume (log), USD/VND rate, and foreign net-buy ratio. The data here is simulated for teaching.'),
      T('Bước 1: chọn một biến, ví dụ khối lượng giao dịch. Bấm "Dữ liệu mới" để xem nhiều tình huống. Câu hỏi: khối lượng cao có đi với lợi suất tuần sau cao không?', 'Step 1: pick one variable, e.g. volume. Click "New data" for several scenarios. Question: does high volume go with high returns next week?'),
      T('Bước 2: khớp đường hồi quy trên dữ liệu TRAIN (xanh). Bấm "Thêm biến" để thêm tỷ giá, khối ngoại. Thêm biến "có ích" (tỷ lệ R² test tăng) hay "gây nhiễu" (R² test giảm) là câu hỏi thực tế mà nhà nghiên cứu định lượng gặp hằng ngày.', 'Step 2: fit a regression line on TRAIN data (blue). Click "Add variable" to add FX and foreign flows. Whether an extra variable helps (test R² rises) or just adds noise (test R² falls) is the daily question of every quant researcher.'),
      T('Bước 3: đo chất lượng. R² test = mô hình giải thích được bao nhiêu % biến động ở dữ liệu mới. So với mốc cơ bản (baseline) = luôn đoán bằng trung bình train. R² ≤ 0 nghĩa là không tốt hơn đoán mò.', 'Step 3: measure quality. Test R² = share of the movement explained on new data. Compare against the baseline = always predict the train mean. R² ≤ 0 means no better than guessing.'),
      T('Bài học quan trọng: trên thị trường hiệu quả như VN-Index, R² thường rất nhỏ (vài %). Một mô hình R² = 0,03 nhưng có ý nghĩa và ổn định qua các thời kỳ đã quý hơn rất nhiều so với R² = 0,9 tính trên dữ liệu đã bị overfit.\n\nĐây là lý do nghiên cứu định lượng nghiêm túc luôn: chia train/test theo thời gian, thử nhiều giai đoạn, và báo cáo cả trường hợp thất bại.', 'Key lesson: on an efficient market like the VN-Index, R² is usually tiny (a few %). A stable, significant R² = 0.03 across periods is far more valuable than an overfitted R² = 0.9.\n\nThat is why serious quant research always splits train/test by time, tests many periods, and reports failures too.')
    ],
    quiz: [
      { q: T('R² test = 0 nghĩa là mô hình:', 'A test R² of 0 means the model:'),
        o: [T('Bằng đúng việc đoán bằng trung bình', 'Equals predicting the mean'), T('Hoàn hảo', 'Is perfect'), T('Bị lỗi cú pháp', 'Has a syntax error')], a: 0 },
      { q: T('Thêm một biến mới làm R² test giảm. Nên:', 'Adding a new variable lowers test R². You should:'),
        o: [T('Bỏ biến đó', 'Drop that variable'), T('Thêm 10 biến nữa', 'Add ten more'), T('Bỏ tập test', 'Drop the test set')], a: 0 },
      { q: T('Trên thị trường hiệu quả, R² vài % nhưng ổn định qua các kỳ:', 'On an efficient market, a stable few-percent R²:'),
        o: [T('Vô nghĩa', 'Is worthless'), T('Có giá trị nếu không overfit', 'Has value if not overfitted'), T('Chắc chắn là rò rỉ dữ liệu', 'Is certainly data leakage')], a: 1 }
    ]
  },

  // ───────────── UNIT 3 ─────────────
  {
    id: '3.1', unit: 3, minutes: 6,
    title: T('Phân loại là gì?', 'What is classification?'),
    goal: T('Phân biệt hồi quy (con số) với phân loại (nhãn).', 'Tell regression (numbers) apart from classification (labels).'),
    key: T('Hồi quy đoán một con số (giá, lợi nhuận). Phân loại đoán một nhãn rời rạc (duyệt/từ chối, lừa đảo/thật).', 'Regression predicts a number (price, profit). Classification predicts a discrete label (approve/reject, scam/real).'),
    steps: [
      T('Ví dụ ở một app cho vay tiêu dùng ở TP.HCM: mỗi hồ sơ vay có dữ liệu như thu nhập, điểm tín dụng, số khoản vay cũ, lịch sử thanh toán. Kết quả cần đoán: khách có trả đủ nợ (0) hay vỡ nợ (1).', 'Example at a consumer-lending app in Ho Chi Minh City: each loan application has data like income, credit score, past loans and payment history. To predict: will the borrower repay (0) or default (1)?'),
      T('Chọn một biến, ví dụ "điểm tín dụng". Biểu đồ: chấm xanh = khách trả nợ, chấm đỏ = khách vỡ nợ.', 'Pick one variable, e.g. "credit score". Chart: blue dots = repaid, red dots = defaulted.'),
      T('Ý tưởng đơn giản nhất: chọn một ngưỡng. Trên ngưỡng thì duyệt, dưới ngưỡng thì từ chối. Kéo thanh "Ngưỡng" và xem độ chính xác thay đổi.', 'Simplest idea: choose a threshold. Above it, approve; below, reject. Drag the "Threshold" slider and watch accuracy change.'),
      T('Đây chính là cách một "cây quyết định độ sâu 1" hoặc "perceptron" hoạt động. Với một biến, nó đã khá tốt, nhưng khách hàng giỏi và kém vẫn chồng lấn. Thêm biến (thu nhập, số khoản vay) sẽ tách rõ hơn.', 'This is exactly how a "depth-1 decision tree" or "perceptron" works. With one variable it is already decent, but good and bad customers still overlap. Adding features (income, number of loans) separates them better.'),
      T('Các loại phân loại thường gặp: 2 nhãn (binary) như duyệt/từ chối; nhiều nhãn (multiclass) như phân loại tin tức tài chính thành "tăng trưởng", "lạm phát", "tỷ giá". Các mô hình hay dùng: logistic regression, cây quyết định, random forest, mạng nơ-ron.', 'Common kinds: binary (2 labels) like approve/reject; multiclass like sorting financial news into "growth", "inflation", "FX". Common models: logistic regression, decision trees, random forests, neural networks.')
    ],
    quiz: [
      { q: T('Dự đoán giá vàng ngày mai (theo USD/ounce) là bài toán:', 'Predicting tomorrow\'s gold price (USD/oz) is a problem of:'),
        o: [T('Hồi quy', 'Regression'), T('Phân loại', 'Classification'), T('Gom nhóm', 'Clustering')], a: 0 },
      { q: T('Dự đoán khách có vỡ nợ không là:', 'Predicting whether a borrower will default is:'),
        o: [T('Hồi quy', 'Regression'), T('Phân loại', 'Classification'), T('Không phải ML', 'Not ML')], a: 1 },
      { q: T('Phân loại tin tức thành 3 loại là:', 'Sorting news into 3 categories is:'),
        o: [T('Phân loại nhiều nhãn', 'Multiclass classification'), T('Hồi quy bội', 'Multiple regression'), T('Học không nhãn', 'Unsupervised learning')], a: 0 }
    ]
  },
  {
    id: '3.2', unit: 3, minutes: 7,
    title: T('Xác suất và logistic regression', 'Probability and logistic regression'),
    goal: T('Hiểu vì sao ta cần hàm "chữ S" thay vì đường thẳng.', 'Understand why we need an "S-shaped" function instead of a line.'),
    key: T('Đường thẳng có thể cho xác suất −0,3 hay 1,8 (vô lý). Hàm sigmoid "ép" mọi giá trị về khoảng 0–1.', 'A line can output −0.3 or 1.8 (impossible for a probability). The sigmoid squeezes any value into 0–1.'),
    steps: [
      T('Thay vì chỉ "duyệt / từ chối", ngân hàng muốn biết mức độ rủi ro: "Khách này có 12% khả năng vỡ nợ". Khi có xác suất, ta có thể tính lãi suất theo rủi ro: rủi ro cao thì lãi cao.', 'Instead of just "approve / reject", a bank wants the risk level: "This customer has a 12% chance of defaulting". With a probability, we can price the risk: higher risk, higher rate.'),
      T('Thử cách đơn giản nhất: hồi quy tuyến tính. Kéo thanh "Điểm tín dụng" xuống thấp, đường thẳng vượt qua 1 (tức "hơn 100% khả năng vỡ nợ"). Vô lý.', 'Try the simplest idea: linear regression. Drag "Credit score" low and the line shoots past 1 ("more than 100% chance"). Absurd.'),
      T('Bấm "Dùng sigmoid". Đường chuyển thành chữ S: xa về hai bên thì bẹt gần 0 hoặc gần 1, ở giữa thay đổi nhanh. Luôn nằm giữa 0 và 1.', 'Click "Use sigmoid". The line becomes S-shaped: flat near 0 or 1 at the ends, steep in the middle. It always stays between 0 and 1.'),
      T('Công thức (chỉ để thấy cấu trúc): p = 1 / (1 + e^(−(a + b·x))). Phía trong ngoặc vẫn là đường thẳng như bài 2.2, rồi bị "ép" qua chữ S. Huấn luyện vẫn dùng loss + gradient descent như chương 2.', 'Formula (just to see the structure): p = 1 / (1 + e^(−(a + b·x))). The bracket is still the straight line from lesson 2.2, squeezed through the S. Training still uses loss + gradient descent, as in Unit 2.'),
      T('Quy tắc thực tế: xác suất ≥ ngưỡng (thường 0,5 hoặc cao hơn khi rủi ro) thì dự đoán nhãn 1. Nhưng ngưỡng đúng phụ thuộc chi phí: một khoản vay bị vỡ nợ thiệt hại lớn hơn lãi mất đi của một khách tốt, nên ngân hàng thường chọn ngưỡng cao. Chủ đề tiếp theo.', 'Practical rule: probability ≥ threshold (often 0.5, or higher in risk) → predict label 1. But the right threshold depends on cost: a default hurts more than the interest lost from a good customer, so banks often pick a higher threshold. Next topic.')
    ],
    quiz: [
      { q: T('Hàm sigmoid có đặc điểm:', 'The sigmoid function:'),
        o: [T('Luôn cho giá trị 0–1', 'Always outputs 0–1'), T('Cho giá trị âm', 'Outputs negatives'), T('Là đường thẳng', 'Is a straight line')], a: 0 },
      { q: T('Vì sao không dùng hồi quy tuyến tính cho xác suất?', 'Why not use linear regression for probabilities?'),
        o: [T('Có thể cho −0,3 hoặc 1,8', 'It can give −0.3 or 1.8'), T('Quá nhanh', 'Too fast'), T('Thiếu dữ liệu', 'Lacks data')], a: 0 },
      { q: T('Ngưỡng phân loại nên phụ thuộc vào:', 'The classification threshold should depend on:'),
        o: [T('Chi phí của từng loại sai sót', 'The cost of each type of error'), T('Màu sắc biểu đồ', 'Chart colours'), T('Số lượng biến', 'Number of features')], a: 0 }
    ]
  },
  {
    id: '3.3', unit: 3, minutes: 8,
    title: T('Ma trận nhầm lẫn, precision và recall', 'Confusion matrix, precision and recall'),
    goal: T('Đánh giá mô hình phân loại bằng nhiều góc nhìn.', 'Evaluate classifiers from several angles.'),
    key: T('"Đúng 95%" có thể là lời nói dối nếu 95% dữ liệu cùng một nhãn. Cần xem mô hình bắt đúng loại "quan trọng" bao nhiêu.', '"95% correct" can be a lie if 95% of data shares one label. Check how many of the important cases the model catches.'),
    steps: [
      T('Một ngân hàng số có 1.000 khoản vay, chỉ 50 khoản vỡ nợ (5%). Nếu mô hình "duyệt tất cả" thì đúng 95%! Nhưng nó không bắt được khoản vỡ nợ nào. Đây là bài toán mất cân bằng lớp (class imbalance).', 'A digital bank has 1,000 loans, only 50 defaulted (5%). A "approve everyone" model is 95% accurate! Yet it catches zero defaults. This is class imbalance.'),
      T('Ma trận nhầm lẫn: bốn ô. TP = vỡ nợ và bị bắt đúng. FN = vỡ nợ nhưng lọt. FP = khách tốt nhưng bị từ chối nhầm. TN = khách tốt, cho vay đúng. Hãy kéo "Ngưỡng" và xem bốn ô thay đổi.', 'Confusion matrix: four cells. TP = default correctly caught. FN = default missed. FP = good customer wrongly rejected. TN = good customer approved. Drag the "Threshold" and watch the four cells move.'),
      T('Precision (độ chính xác dương) = TP / (TP + FP): trong số khách mình từ chối, bao nhiêu % thật sự sẽ vỡ nợ. Cao = ít từ chối oan.', 'Precision = TP / (TP + FP): of the customers we rejected, what % would really have defaulted. High = few wrongful rejections.'),
      T('Recall (độ phủ) = TP / (TP + FN): trong số khách thật sự vỡ nợ, mình bắt được bao nhiêu %. Cao = ít lọt. Đường cong Precision–Recall cho thấy sự đánh đổi: kéo ngưỡng xuống, recall tăng, precision giảm.', 'Recall = TP / (TP + FN): of the customers who really default, what % we caught. High = few missed. The Precision–Recall trade-off is clear: lower the threshold, recall rises, precision falls.'),
      T('Với ngân hàng cho vay, một khoản vỡ nợ thường thiệt hại gấp nhiều lần lãi của một khoản tốt. Nên ưu tiên recall cao. Ngược lại, nếu từ chối nhầm một khách VIP sẽ mất khách cả đời, cần cân lại.\n\nChỉ số cân bằng hay dùng: F1 = trung bình điều hòa của precision và recall (cả hai đều phải khá).', 'For a lender, one default often costs many times the interest of one good loan, so favour high recall. Conversely, wrongly rejecting a lifetime VIP customer is costly, so rebalance.\n\nA balanced summary: F1 = harmonic mean of precision and recall (both must be decent).')
    ],
    quiz: [
      { q: T('Dữ liệu có 95% nhãn 0. Mô hình đoán tất cả là 0 đạt accuracy:', 'Data is 95% label 0. A model predicting all 0 gets accuracy:'),
        o: [T('5%', '5%'), T('95%', '95%'), T('0%', '0%')], a: 1, e: T('Vì vậy cần xem precision và recall.', 'That is why we look at precision and recall.') },
      { q: T('Recall cao nghĩa là:', 'High recall means:'),
        o: [T('Bắt được nhiều ca thật sự vỡ nợ', 'Caught most real defaults'), T('Ít từ chối nhầm', 'Few wrongful rejections'), T('Accuracy = 100%', 'Accuracy = 100%')], a: 0 },
      { q: T('FP (khách tốt bị từ chối) làm giảm chỉ số:', 'FP (good customer rejected) lowers:'),
        o: [T('Precision', 'Precision'), T('Recall', 'Recall'), T('Không ảnh hưởng', 'Neither')], a: 0 }
    ]
  },
  {
    id: '3.4', unit: 3, minutes: 7,
    title: T('Cây quyết định', 'Decision trees'),
    goal: T('Hiểu cách mô hình "dễ đọc" hoạt động.', 'Understand how the most "readable" model works.'),
    key: T('Cây quyết định là một chuỗi câu hỏi có/không. Nó chia dữ liệu thành các nhóm ngày càng "thuần" (gần một nhãn).', 'A decision tree is a chain of yes/no questions. It splits data into groups that become more and more "pure" (closer to one label).'),
    steps: [
      T('Ví dụ: một công ty chứng khoán phỏng vấn khách mở tài khoản. Họ ghi lại: thu nhập (cao/thấp), có kinh nghiệm đầu tư (có/không), tuổi (≥40/<40) và khách đó 6 tháng sau có giao dịch thường xuyên không (1 = có).', 'Example: a brokerage interviews clients opening accounts. It records income (high/low), investment experience (yes/no), age (≥40/<40) and whether the client trades regularly after 6 months (1 = yes).'),
      T('Thuật toán tìm câu hỏi "chia tốt nhất": chọn biến mà sau khi tách, hai bên càng "thuần" một loại càng tốt. Mức "không thuần" đo bằng entropy hoặc Gini. Bấm "Tách tiếp" để xây cây từng lớp.', 'The algorithm looks for the "best split": the variable that leaves each side most "pure". Impurity is measured by entropy or Gini. Click "Split again" to grow the tree level by level.'),
      T('Kết quả: "Nếu kinh nghiệm = Có → giao dịch thường xuyên. Nếu không, hỏi tiếp thu nhập...". Mỗi lá (ô cuối) chứa phần lớn một nhãn. Tỉ lệ ghi trong lá = mức độ chắc chắn.', 'Result: "If experience = Yes → trades regularly. If not, ask income...". Each leaf holds mostly one label. The ratio in a leaf shows confidence.'),
      T('Ưu điểm lớn: dễ giải thích. Có thể nói với khách hàng: "Bạn bị từ chối vì thu nhập thấp và chưa có kinh nghiệm". Rất quan trọng khi quy định yêu cầu giải thích lý do từ chối tín dụng (ví dụ theo luật bảo vệ người tiêu dùng, GDPR...).', 'Big advantage: easy to explain. You can tell a client: "You were rejected because of low income and no experience." Crucial where rules require explaining credit rejections (e.g. consumer-protection law, GDPR).'),
      T('Nhược điểm: cây sâu dễ overfit (bài 3.5), và cây hay thay đổi khi dữ liệu thay đổi một chút. Các phiên bản cải tiến: Random Forest (ghép bình chọn của hàng trăm cây), XGBoost (hay thắng các cuộc thi dữ liệu dạng bảng và được các ngân hàng dùng cho điểm tín dụng).', 'Downside: deep trees overfit (lesson 3.5) and small data changes can reshape the tree. Improvements: Random Forest (a vote of hundreds of trees), XGBoost (wins tabular-data competitions and is used by banks for credit scoring).')
    ],
    quiz: [
      { q: T('Cây quyết định hoạt động bằng:', 'A decision tree works by:'),
        o: [T('Chuỗi câu hỏi có/không', 'A chain of yes/no questions'), T('Nhân ma trận lớn', 'Big matrix multiplication'), T('Sắp xếp theo bảng chữ cái', 'Alphabetical sorting')], a: 0 },
      { q: T('Ưu điểm chính của cây quyết định:', 'Main advantage of decision trees:'),
        o: [T('Dễ giải thích', 'Easy to explain'), T('Không bao giờ overfit', 'Never overfits'), T('Luôn chính xác nhất', 'Always most accurate')], a: 0 },
      { q: T('Rừng ngẫu nhiên (Random Forest) là:', 'A Random Forest is:'),
        o: [T('Nhiều cây bình chọn cùng nhau', 'Many trees voting together'), T('Một cây rất sâu', 'One very deep tree'), T('Một kiểu hồi quy tuyến tính', 'A kind of linear regression')], a: 0 }
    ]
  },
  {
    id: '3.5', unit: 3, minutes: 6,
    title: T('Overfitting trong phân loại', 'Overfitting in classification'),
    goal: T('Thấy overfit "bằng mắt" qua đường ranh giới của mô hình.', 'See overfitting "with your own eyes" through a model\'s decision boundary.'),
    key: T('Mô hình quá "chi tiết" bắt đầu ghi nhớ từng khách hàng thay vì học quy luật. Nhìn train/test và hình dạng ranh giới để chọn độ phức tạp vừa phải.', 'An overly "detailed" model starts memorising individual customers instead of learning the pattern. Watch train/test scores and the boundary shape to pick moderate complexity.'),
    steps: [
      T('Quay lại ví dụ chấm điểm tín dụng với 300 khách. Ta dùng mô hình "k láng giềng gần nhất": để đoán một khách mới, mô hình tìm k khách giống nhất trong quá khứ và nghe ý kiến đa số của họ.', 'Back to credit scoring with 300 clients. We use "k-nearest neighbours": to score a new client, the model finds the k most similar past clients and follows their majority vote.'),
      T('Kéo thanh "Số láng giềng k". k = 1: mô hình chỉ nghe một người, đường ranh giới tím ngoằn ngoèo như bản đồ đầy hòn đảo. Đây là overfit: mô hình "bắt chước" cả những khách may mắn hay kém may bất thường.', 'Drag "Neighbours k". k = 1: the model listens to one person only, so the purple boundary is as wiggly as a map full of islands. That is overfitting: it copies even lucky or unlucky clients.'),
      T('k rất lớn (ví dụ 61, 81): mô hình nghe quá nhiều người, đường ranh giới bị "làm phẳng" mất, không còn theo quy luật thật. Đây là underfit.', 'Very large k (e.g. 61, 81): the model listens to too many people, the boundary is flattened and no longer follows the real pattern. That is underfitting.'),
      T('Nhìn bảng: k = 1 có lỗi train rất thấp (gần như học thuộc) nhưng lỗi test cao. k = 15–21 thường có lỗi test nhỏ nhất (ô xanh). Chấm đậm có viền trắng là dữ liệu test mà mô hình không được xem.', 'Look at the table: k = 1 has very low training error (almost memorised) but high test error. k = 15–21 usually gives the lowest test error (green cell). Bold dots with white edges are test data the model never saw.'),
      T('Ứng dụng trong tài chính: một chiến lược giao dịch "vàng" trên dữ liệu 2015–2019 thường "chết" năm 2020, vì quá nhiều luật được khớp cho quá khứ. Các quỹ chia dữ liệu theo thời gian: học trên quá khứ, kiểm định trên tương lai gần. Cách chống overfit: ít biến hơn, tham số đơn giản hơn (k lớn hơn, cây nông hơn), cross-validation, regularization.', 'Finance use: a "golden" trading strategy on 2015–2019 data often dies in 2020, because too many rules were fitted to the past. Funds split data by time: learn on the past, test on the near future. Anti-overfit tools: fewer features, simpler parameters (larger k, shallower trees), cross-validation, regularization.')
    ],
    quiz: [
      { q: T('Sai số train rất thấp, sai số test rất cao nghĩa là:', 'Very low train error with very high test error means:'),
        o: [T('Overfitting', 'Overfitting'), T('Underfitting', 'Underfitting'), T('Mô hình hoàn hảo', 'A perfect model')], a: 0 },
      { q: T('Trong mô hình k láng giềng, k = 1 thường bị:', 'In k-nearest neighbours, k = 1 usually suffers from:'),
        o: [T('Overfitting', 'Overfitting'), T('Underfitting', 'Underfitting'), T('Không bị gì', 'Neither')], a: 0 },
      { q: T('Dữ liệu tài chính nên chia train/test thế nào?', 'How should financial data be split into train/test?'),
        o: [T('Trộn ngẫu nhiên mọi ngày', 'Randomly shuffle all days'), T('Theo thời gian: học quá khứ, thử tương lai', 'By time: learn the past, test the future'), T('Theo alphabet', 'Alphabetically')], a: 1 }
    ]
  },
  {
    id: '3.6', unit: 3, minutes: 8,
    title: T('Tổng kết: sàng lọc khoản vay', 'Capstone: loan screening'),
    goal: T('Ghép toàn bộ công cụ để giải một bài toán thật.', 'Combine all the tools to solve a real problem.'),
    key: T('ML trong tài chính không chỉ là "đoán đúng", mà là chọn ngưỡng, chi phí và đạo đức. Mô hình là một phần của quyết định con người.', 'ML in finance is not only about "predicting right", but about thresholds, costs and ethics. A model is one part of a human decision.'),
    steps: [
      T('Bạn là chuyên viên dữ liệu của một app cho vay ở TP.HCM. Mỗi tuần 1.000 hồ sơ mới. Nhiệm vụ: xây mô hình đánh giá rủi ro và đề xuất chính sách.', 'You are the data specialist at a lending app in Ho Chi Minh City. 1,000 new applications per week. Task: build a risk model and propose a policy.'),
      T('Quy trình hoàn chỉnh: (1) làm sạch dữ liệu, (2) vẽ biểu đồ, (3) chia train/test theo thời gian, (4) thử vài mô hình (logistic regression, cây, random forest), (5) chọn theo F1 hoặc chi phí, (6) chọn ngưỡng theo chi phí.', 'Full pipeline: (1) clean data, (2) plot, (3) split train/test by time, (4) try a few models (logistic regression, tree, random forest), (5) pick by F1 or cost, (6) choose the threshold by cost.'),
      T('Mô phỏng: giả định vỡ nợ làm mất 1 khoản (mất gốc), cho vay đúng lãi 1 khoản. Kéo ngưỡng để tìm "lợi nhuận kỳ vọng" cao nhất. Bấm "Nếu lãi tăng gấp đôi" để thấy ngưỡng tối ưu thay đổi.', 'Simulation: assume a default costs 1 unit (lost principal) and a good loan earns 1 unit. Drag the threshold to maximise expected profit. Click "If interest doubles" to see the optimal threshold shift.'),
      T('Nhận xét: nếu lãi cao, cho vay thoáng hơn sẽ lời hơn. Nếu tình trạng nợ xấu tăng (suy thoái), mất một khoản có thể gấp 3, 5 lần lãi, ngưỡng phải siết lại. Vì vậy ngân hàng phải cập nhật mô hình theo chu kỳ kinh tế.', 'Insight: with higher interest, lending more freely pays off. If bad debt surges (recession), one loss may cost 3–5 times the interest, so tighten the threshold. Banks must update models with the economic cycle.'),
      T('Đạo đức và pháp lý: không được dùng biến như giới tính, dân tộc, tôn giáo hoặc các biến "gián tiếp" phản ánh chúng (fairness). Phải giải thích được lý do từ chối (khả năng giải thích). Phải có người phê duyệt cuối cùng (human-in-the-loop).\n\nTại VN, quy định về dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP) yêu cầu sự đồng ý của khách hàng khi thu thập và dùng dữ liệu để chấm điểm tín dụng. Đây là phần mà nhiều khóa học bỏ qua nhưng thực tế rất quan trọng.', 'Ethics and law: never use gender, ethnicity, religion, or proxies of them (fairness). You must explain rejections (explainability). A human makes the final decision (human-in-the-loop).\n\nIn Vietnam, personal-data rules (Decree 13/2023/ND-CP) require customer consent to collect and use data for credit scoring. Many courses skip this, yet it matters a great deal in practice.')
    ],
    quiz: [
      { q: T('Chi phí vỡ nợ tăng (suy thoái), ngưỡng phê duyệt nên:', 'If default costs rise (recession), the approval threshold should:'),
        o: [T('Siết chặt (ngưỡng cao hơn)', 'Tighten (higher threshold)'), T('Nới lỏng', 'Loosen'), T('Giữ nguyên mãi mãi', 'Stay fixed forever')], a: 0 },
      { q: T('Biến KHÔNG nên dùng trong chấm điểm tín dụng:', 'A variable you should NOT use in credit scoring:'),
        o: [T('Lịch sử thanh toán', 'Payment history'), T('Giới tính hoặc dân tộc', 'Gender or ethnicity'), T('Số khoản vay cũ', 'Number of past loans')], a: 1 },
      { q: T('Ở VN, dùng dữ liệu cá nhân để chấm điểm cần:', 'In Vietnam, using personal data for scoring requires:'),
        o: [T('Sự đồng ý của khách hàng', 'The customer\'s consent'), T('Không cần gì', 'Nothing'), T('Chỉ cần mô hình chính xác', 'Only an accurate model')], a: 0 }
    ]
  },

  // ───────────── UNIT 4 ─────────────
  {
    id: '4.1', unit: 4, minutes: 6,
    title: T('Học không nhãn: tìm nhóm từ chính dữ liệu', 'Unsupervised learning: finding groups in the data'),
    goal: T('Hiểu khi nào ta cần gom nhóm mà không có "đáp án".', 'Understand when we need to cluster data without "answers".'),
    key: T('Học có nhãn trả lời "nhóm nào?"; học không nhãn trả lời "có những kiểu nhóm nào?" từ dữ liệu chưa ai dán nhãn.', 'Supervised learning answers "which group?"; unsupervised learning asks "what kinds of groups exist?" in data nobody has labelled.'),
    steps: [
      T('Bạn là trưởng phòng marketing số của một chuỗi cà phê tại TP.HCM (hơn 60 cửa hàng). CEO hỏi: "Khách hàng của chúng ta có bao nhiêu kiểu? Mỗi kiểu nên khuyến mãi thế nào?"\n\nKhông ai trong công ty có sẵn "nhãn khách hàng". Dữ liệu chỉ có: số ly/tháng, mức chi tiêu, khoảng cách tới cửa hàng.', 'You are the head of digital marketing for a coffee chain in Ho Chi Minh City (60+ stores). The CEO asks: "How many kinds of customers do we have? How should we promote to each?"\n\nNobody has "customer labels". The data only has: cups/month, spend, distance to the nearest store.'),
      T('Đây là bài toán học không nhãn (unsupervised). Máy không biết ai "đúng" ai "sai", nó chỉ nhìn dữ liệu và tìm những khách hàng "giống nhau" nằm gần nhau trong không gian dữ liệu.', 'This is an unsupervised problem. The machine has no right or wrong answers; it only looks at the data and finds customers that are "similar", i.e. close together in data space.'),
      T('Bấm "Tiết lộ nhóm thật" trong mô phỏng. Mỗi chấm là một khách hàng. Dù chưa biết nhãn, mắt bạn cũng thấy ngay 3 cụm rõ ràng. Máy tính làm việc tương tự, nhưng tỉ mỉ hơn bạn rất nhiều khi có 50 chiều dữ liệu.', 'Click "Reveal true groups". Each dot is a customer. Even without labels, your eye sees three clear clusters. The machine does the same, but far more carefully when there are 50 features.'),
      T('Lưu ý quan trọng: kết quả gom nhóm không có "đáp án đúng" tuyệt đối. Máy tìm ra các nhóm, nhưng chính bạn phải đặt tên và kiểm tra xem chúng có ý nghĩa kinh doanh không. Một cụm "khách mua lúc 6h sáng mỗi ngày" có thể là người đi làm; máy không biết điều đó.', 'Important: clustering has no single "correct answer". The machine finds groups, but you must name them and check whether they make business sense. A cluster of "customers who buy at 6am daily" may be commuters; the machine cannot know that.'),
      T('Ứng dụng thực tế tại Việt Nam: ngân hàng số gom khách hàng để thiết kế sản phẩm (ví trả sau cho Gen Z, vay mua nhà cho hộ gia đình trẻ); ví điện tử gom người dùng để phát hiện nhóm có nguy cơ gian lận; chuỗi bán lẻ gom khách để chọn vị trí mở cửa hàng mới.', 'Real uses in Vietnam: digital banks cluster customers to design products (buy-now-pay-later for Gen Z, home loans for young families); e-wallets cluster users to spot fraud-prone groups; retailers cluster customers to choose new store locations.')
    ],
    quiz: [
      { q: T('Học không nhãn KHÔNG cần gì?', 'Unsupervised learning does NOT need:'),
        o: [T('Dữ liệu', 'Data'), T('Câu trả lời đúng (nhãn)', 'Correct answers (labels)'), T('Máy tính', 'A computer')], a: 1 },
      { q: T('Kết quả gom nhóm có "đáp án đúng tuyệt đối" không?', 'Does clustering have a single "correct answer"?'),
        o: [T('Không, cần người đặt tên và kiểm tra ý nghĩa', 'No; people must name and validate the clusters'), T('Có, luôn duy nhất', 'Yes, always unique'), T('Có, nếu k = 3', 'Yes, if k = 3')], a: 0 },
      { q: T('Ví dụ nào là học không nhãn?', 'Which example is unsupervised learning?'),
        o: [T('Đoán khách có vỡ nợ hay không (có nhãn)', 'Predicting default (labels exist)'), T('Tự gom khách hàng thành các nhóm chi tiêu', 'Grouping customers by spending without labels'), T('Dự đoán giá vàng', 'Forecasting gold prices')], a: 1 }
    ]
  },
  {
    id: '4.2', unit: 4, minutes: 8,
    title: T('K-means: gom nhóm từng bước', 'K-means: clustering step by step'),
    goal: T('Chạy thuật toán k-means bằng tay qua hai bước lặp đi lặp lại.', 'Run k-means by hand through two repeating steps.'),
    key: T('K-means lặp 2 bước: (1) mỗi điểm theo tâm gần nhất; (2) mỗi tâm dời về trung bình nhóm mình. Lặp tới khi tâm đứng yên.', 'K-means repeats 2 steps: (1) assign each point to the nearest centre; (2) move each centre to its group\'s mean. Repeat until the centres stop moving.'),
    steps: [
      T('Ví dụ: một ví điện tử Việt Nam có dữ liệu 1 tháng của 300 người dùng: trung bình chi tiêu mỗi lần (trục ngang, nghìn đồng) và số giao dịch mỗi tháng (trục dọc).', 'Example: a Vietnamese e-wallet has one month of data for 300 users: average spend per transaction (x-axis, thousand VND) and transactions per month (y-axis).'),
      T('Chọn k = 3 (3 cụm). Bước 0: đặt ngẫu nhiên 3 "tâm" (chữ thập). Bấm "1 bước" để chạy bước 1: tô màu mỗi người dùng theo tâm gần nhất.', 'Pick k = 3. Step 0: place 3 random "centres" (crosses). Click "One step" to run step 1: colour each user by the nearest centre.'),
      T('Bấm "1 bước" tiếp: bước 2 dời mỗi tâm về vị trí trung bình của nhóm. Điểm nào lỡ đổi nhóm sẽ được tô lại ở lần tô màu kế tiếp. Lặp vài vòng, các tâm đứng yên: thuật toán đã hội tụ.', 'Click "One step" again: step 2 moves each centre to the mean of its group. Points that switched groups are recoloured next round. After a few rounds the centres stop moving: the algorithm has converged.'),
      T('Bấm "Tâm ngẫu nhiên khác": k-means phụ thuộc vào điểm xuất phát. Đôi khi nó "kẹt" ở một cách chia không tốt. Đây là lý do các thư viện như scikit-learn chạy k-means nhiều lần (n_init) và giữ kết quả tốt nhất. Đọc kết quả: cụm xanh đậm = chi tiêu cao, ít giao dịch; cụm xanh nhạt = giao dịch nhiều, số tiền nhỏ (tiền cà phê, vé xe).', 'Click "Different random centres": k-means depends on where it starts and sometimes gets stuck in a poor split. That is why libraries such as scikit-learn run k-means several times (n_init) and keep the best result. Reading the result: dark blue = high spend, few transactions; light blue = many small transactions (coffee, bus fares).'),
      T('Quan trọng: khoảng cách bị chi phối bởi đơn vị. Nếu trục dọc tính "số giao dịch" (0–100) còn trục ngang tính "đồng" (hàng trăm nghìn), số giao dịch sẽ gần như "vô hình". Vì vậy luôn chuẩn hóa dữ liệu (z-score) trước khi k-means. Đây là lỗi phổ biến nhất khi phân khúc khách hàng.', 'Important: distances are dominated by units. If y is "transactions" (0–100) and x is "VND" (hundreds of thousands), transactions become almost invisible. So always standardize (z-score) before k-means. This is the most common mistake in customer segmentation.')
    ],
    quiz: [
      { q: T('Bước 1 của k-means là gì?', 'What is step 1 of k-means?'),
        o: [T('Gán mỗi điểm vào tâm gần nhất', 'Assign each point to the nearest centre'), T('Xóa dữ liệu xấu', 'Delete bad data'), T('Tính loss của hồi quy', 'Compute a regression loss')], a: 0 },
      { q: T('Tâm mới của một cụm được tính bằng:', 'A cluster\'s new centre is:'),
        o: [T('Trung bình của các điểm trong cụm', 'The mean of the points in the cluster'), T('Điểm xa nhất', 'The farthest point'), T('Điểm ngẫu nhiên', 'A random point')], a: 0 },
      { q: T('Trước khi chạy k-means với các đơn vị khác nhau, nên:', 'Before k-means with different units, you should:'),
        o: [T('Chuẩn hóa dữ liệu', 'Standardize the data'), T('Bỏ bớt khách hàng', 'Drop customers'), T('Lấy log của k', 'Take log of k')], a: 0 }
    ]
  },
  {
    id: '4.3', unit: 4, minutes: 7,
    title: T('Chọn số cụm k: phương pháp khuỷu tay và silhouette', 'Choosing k: elbow method and silhouette'),
    goal: T('Chọn số nhóm hợp lý thay vì đoán.', 'Choose a sensible number of groups instead of guessing.'),
    key: T('Không có k "đúng" duy nhất. Dùng khuỷu tay (điểm gãy của đường sai số) và silhouette (điểm giống nhau trong cụm so với giữa các cụm), rồi kết hợp với hiểu biết kinh doanh.', 'There is no single "right" k. Use the elbow (where the error curve bends) and the silhouette (cohesion vs separation), then combine with business judgement.'),
    steps: [
      T('Bài toán tiếp: ví điện tử muốn chia khách thành "không quá nhiều, không quá ít" nhóm. 2 nhóm thì quá thô, 10 nhóm thì không ai quản lý được. Làm sao chọn?', 'Next question: the e-wallet wants "not too many, not too few" groups. 2 is too coarse, 10 nobody can manage. How to choose?'),
      T('Phương pháp khuỷu tay: chạy k-means với k = 1, 2, 3, ... 8 và vẽ tổng bình phương khoảng cách tới tâm (SSE / inertia). SSE luôn giảm khi k tăng, nhưng thường có một điểm "gãy" giống khuỷu tay.', 'Elbow method: run k-means for k = 1..8 and plot the sum of squared distances to centres (SSE / inertia). SSE always falls as k rises, but usually there is a "bend" like an elbow.'),
      T('Kéo thanh k trong mô phỏng. Chú ý điểm gãy của đường SSE và chấm điểm silhouette. Silhouette gần 1 = mỗi người gần nhóm mình và xa nhóm khác (tốt); quanh 0 = chồng lấn; âm = có thể bị gán sai nhóm.', 'Drag k in the simulation. Watch where the SSE curve bends and the silhouette score. A silhouette near 1 means everyone is close to their own group and far from others (good); around 0 means overlap; negative means likely mis-assigned.'),
      T('Ở ví dụ này, SSE gãy rõ ở k = 3, silhouette cao nhất quanh k = 3–4. Nhưng quyết định cuối cùng thuộc về kinh doanh: k = 4 có thể tạo thêm nhóm "khách chi tiêu cao nhưng ít giao dịch", nhóm này phù hợp cho sản phẩm thẻ tín dụng VIP.', 'Here SSE bends clearly at k = 3 and the silhouette peaks around k = 3–4. But the final call is a business one: k = 4 may isolate "high-spend, low-frequency" users, a natural target for premium credit cards.'),
      T('Các hạn chế của k-means: nhóm phải "tròn" và cùng cỡ; nó gặp khó với nhóm hình vòng hay nhóm dẹt. Với những trường hợp đó, có thể dùng DBSCAN (nhóm mật độ cao) hoặc Gaussian Mixture Model. K-means vẫn là "dao đa năng" vì nhanh và dễ giải thích.', 'Limits of k-means: clusters must be "round" and similar in size; it struggles with ring-shaped or elongated groups. For those, use DBSCAN (dense regions) or a Gaussian Mixture Model. K-means is still the "Swiss army knife" because it is fast and easy to explain.')
    ],
    quiz: [
      { q: T('SSE (inertia) khi k tăng sẽ:', 'As k increases, SSE (inertia):'),
        o: [T('Luôn giảm (hoặc giữ nguyên)', 'Always falls (or stays the same)'), T('Luôn tăng', 'Always rises'), T('Không đổi', 'Never changes')], a: 0, e: T('Vì thế cần nhìn "khuỷu tay" chứ không chọn k lớn nhất.', 'That is why we look at the "elbow", not pick the largest k.') },
      { q: T('Silhouette gần 1 nghĩa là:', 'A silhouette near 1 means:'),
        o: [T('Các cụm tách nhau rõ', 'Clusters are well separated'), T('Các cụm chồng lấn', 'Clusters overlap'), T('k quá lớn', 'k is too large')], a: 0 },
      { q: T('Vì sao không chọn k rất lớn?', 'Why not choose a very large k?'),
        o: [T('Khó quản lý, khó hành động, dễ overfit', 'Hard to manage and act on, prone to overfit'), T('Máy tính không chạy được', 'Computers cannot run it'), T('SSE sẽ tăng', 'SSE would rise')], a: 0 }
    ]
  },
  {
    id: '4.4', unit: 4, minutes: 8,
    title: T('Thực tế: phân khúc khách hàng ngân hàng VN', 'Case study: banking customer segments in Vietnam'),
    goal: T('Biến kết quả gom nhóm thành "chân dung khách hàng" và hành động.', 'Turn clustering results into customer personas and actions.'),
    key: T('Cụm số không phải khách hàng. Phải đặt tên, viết chân dung, chọn sản phẩm và kênh phù hợp, và kiểm tra công bằng và quyền riêng tư.', 'Clusters are not customers. Name them, write personas, choose suitable products and channels, and check fairness and privacy.'),
    steps: [
      T('Ví dụ: một ngân hàng số tại TP.HCM gom 20.000 khách hàng mới trong 6 tháng bằng k-means (k = 4) trên các biến: thu nhập ước tính (log), số sản phẩm đang dùng, tần suất giao dịch app, tỷ lệ dùng ví trả sau.', 'Example: a digital bank in Ho Chi Minh City clusters 20,000 new customers over 6 months with k-means (k = 4) on: estimated income (log), number of products held, app transaction frequency, BNPL usage rate.'),
      T('Bấm vào từng cụm trong mô phỏng để xem chân dung. Cụm 1: sinh viên Gen Z (thu nhập thấp, giao dịch app rất nhiều, dùng ví trả sau cao). Cụm 2: nhân viên văn phòng (thu nhập ổn định 15–25 triệu, có thẻ tín dụng).', 'Click each cluster to see its persona. Cluster 1: Gen Z students (low income, very frequent app use, heavy BNPL). Cluster 2: office workers (stable income 15–25 million VND, hold a credit card).'),
      T('Cụm 3: chủ doanh nghiệp nhỏ/hộ kinh doanh (thu nhập cao nhưng biến động theo mùa, cần vay vốn ngắn hạn). Cụm 4: khách cao cấp HNWI (thu nhập rất cao, ít giao dịch app, nhiều tiền gửi tiết kiệm và đầu tư).', 'Cluster 3: small-business owners (high but seasonal income, need short-term working capital). Cluster 4: HNWI premium clients (very high income, few app transactions, large deposits and investments).'),
      T('Mỗi cụm → một chiến lược: Gen Z → gamification, hoàn tiền khi chuyển khoản, học tài chính qua app. Văn phòng → thẻ tín dụng hoàn tiền, vay tiêu dùng, bảo hiểm nhân thọ. Hộ kinh doanh → vay vốn lưu động, mã QR thu tiền, dựa trên dòng tiền thực tế thay vì bảng lương. HNWI → chuyên viên tư vấn riêng, sản phẩm đầu tư, chi nhánh riêng.', 'Each cluster → one strategy: Gen Z → gamification, transfer cashback, in-app financial education. Office workers → cashback credit card, consumer loans, life insurance. Small businesses → working capital loans, QR collection, cash-flow-based lending instead of payroll. HNWI → private banking advisors, investment products, dedicated branches.'),
      T('Bài học lớn: cụm chỉ là điểm khởi đầu. Phải hỏi thêm 3 câu: (1) Nhóm này có đủ lớn để sinh lời không? (2) Chính sách có vi phạm công bằng không (không kỳ thị theo tuổi, giới, quê quán)? (3) Có tuân thủ quyền riêng tư không (Nghị định 13/2023/NĐ-CP: cần sự đồng ý khi xử lý dữ liệu cá nhân cho mục đích marketing)?', 'Big lesson: clusters are just a starting point. Ask three more questions: (1) Is this segment large and profitable enough? (2) Does the policy violate fairness (no age, gender or hometown discrimination)? (3) Is it privacy-compliant (Decree 13/2023/ND-CP requires consent for processing personal data for marketing)?')
    ],
    quiz: [
      { q: T('Sau khi có kết quả gom nhóm, việc quan trọng nhất là:', 'After clustering, the most important step is:'),
        o: [T('Đặt tên, viết chân dung và kiểm tra ý nghĩa kinh doanh', 'Name them, write personas, check business meaning'), T('Tăng k lên 20', 'Raise k to 20'), T('Xóa dữ liệu', 'Delete the data')], a: 0 },
      { q: T('Chiến lược phù hợp nhất cho hộ kinh doanh nhỏ:', 'Best strategy for small-business owners:'),
        o: [T('Vay vốn lưu động dựa trên dòng tiền thực tế', 'Working capital loans based on real cash flow'), T('Gamification hoàn tiền nhỏ lẻ', 'Small cashback gamification'), T('Không có chiến lược', 'No strategy')], a: 0 },
      { q: T('Ở VN, dùng dữ liệu cá nhân để phân khúc cho marketing cần:', 'In Vietnam, using personal data for marketing segmentation requires:'),
        o: [T('Sự đồng ý của khách hàng', 'Customer consent'), T('Không cần gì', 'Nothing'), T('Chỉ cần k = 4', 'Just k = 4')], a: 0 }
    ]
  },
  {
    id: '4.5', unit: 4, minutes: 8,
    title: T('Random Forest: cả khu rừng cùng bình chọn', 'Random Forest: a forest voting together'),
    goal: T('Hiểu vì sao "ghép nhiều cây" mạnh hơn một cây.', 'Understand why "many trees together" beat one tree.'),
    key: T('Random Forest tạo hàng trăm cây khác nhau (mỗi cây học từ một mẫu ngẫu nhiên của dữ liệu và một phần biến ngẫu nhiên), rồi lấy đa số phiếu. Sai sót ngẫu nhiên triệt tiêu lẫn nhau.', 'A Random Forest grows hundreds of different trees (each from a random sample of data and features) and takes the majority vote. Random mistakes cancel out.'),
    steps: [
      T('Nhắc lại bài 3.5: một cây quyết định rất nhạy với dữ liệu. Chỉ cần vài khách hàng khác thường là cả cây thay đổi hình dạng. Giống như một ban giám khảo chỉ có một người: ý kiến chủ quan, dễ sai.', 'Recall lesson 3.5: a single decision tree is very sensitive to data. A few unusual customers reshape the whole tree. Like a jury of one: subjective and easy to fool.'),
      T('Ý tưởng của Random Forest (Leo Breiman, 2001): lấy mẫu ngẫu nhiên nhiều lần (bootstrap: rút có hoàn lại), mỗi lần trồng một cây, và ở mỗi câu hỏi chỉ cho cây "nhìn thấy" một phần ngẫu nhiên các biến. Kết quả là hàng trăm cây khác nhau, mỗi cây sai ở một chỗ khác nhau.', 'Random Forest idea (Leo Breiman, 2001): resample many times (bootstrap: draw with replacement), grow one tree per sample, and at each split let the tree see only a random subset of features. The result is hundreds of different trees, each making different mistakes.'),
      T('Trong mô phỏng, kéo "Số cây" từ 1 lên 50. Xem độ chính xác trên dữ liệu test: một cây (khi bị overfit) thường chỉ đạt khoảng 68–72% trên dữ liệu test, khu rừng 30–50 cây đạt khoảng 75–78%. Thêm cây thì bình chọn ổn định dần, nhưng lợi ích tăng chậm sau khoảng 50–100 cây.', 'In the simulation, drag "Number of trees" from 1 to 50. Watch test accuracy: a single (overfitted) tree usually reaches only about 68–72% on test data, while a forest of 30–50 trees reaches about 75–78%. More trees stabilise the vote, but gains slow down after about 50–100 trees.'),
      T('Bấm vào một điểm test trên biểu đồ: xem tỷ lệ phiếu của khu rừng (ví dụ 72% dự đoán "sẽ vỡ nợ"). Tỷ lệ phiếu còn cho ta một dạng "xác suất" đáng tin để xếp hạng rủi ro. Mỗi cây chỉ thấy khoảng 63% dữ liệu (mẫu bootstrap), 37% còn lại là "ngoài túi" (out-of-bag): có thể dùng chúng để tự kiểm định mà không cần tách tập test riêng.', 'Click a test point on the chart to see the forest\'s vote share (e.g. 72% predict "will default"). The vote share also gives a trustworthy "probability" for risk ranking. Each tree sees only about 63% of the data (bootstrap), so the other 37% is "out-of-bag": usable for validation without a separate test set.'),
      T('Ứng dụng tại VN: các ngân hàng và công ty tài chính tiêu dùng dùng Random Forest (hoặc XGBoost, cùng họ) để chấm điểm tín dụng vì độ chính xác cao, chống overfit tốt, và vẫn đo được "biến nào quan trọng nhất". Đánh đổi: mất khả năng "đọc" như một cây, nên cần thêm công cụ giải thích (SHAP).', 'Uses in Vietnam: banks and consumer-finance companies use Random Forest (or XGBoost, the same family) for credit scoring thanks to high accuracy, good overfit resistance, and measurable feature importance. Trade-off: losing the readability of a single tree, so explanation tools (SHAP) are needed.')
    ],
    quiz: [
      { q: T('Bootstrap trong Random Forest là:', 'Bootstrap in a Random Forest is:'),
        o: [T('Rút mẫu ngẫu nhiên có hoàn lại', 'Random sampling with replacement'), T('Bỏ dữ liệu trùng', 'Dropping duplicates'), T('Thêm nhiễu vào nhãn', 'Adding noise to labels')], a: 0 },
      { q: T('Vì sao nhiều cây tốt hơn một cây?', 'Why are many trees better than one?'),
        o: [T('Sai sót ngẫu nhiên triệt tiêu nhau', 'Random mistakes cancel out'), T('Mỗi cây học nhanh hơn', 'Each tree learns faster'), T('Dữ liệu nhỏ đi', 'Data gets smaller')], a: 0 },
      { q: T('Dữ liệu "ngoài túi" (OOB) dùng để làm gì?', 'What is out-of-bag (OOB) data used for?'),
        o: [T('Tự kiểm định mô hình', 'Validating the model'), T('Tăng số biến', 'Adding features'), T('Trang trí', 'Decoration')], a: 0 }
    ]
  },
  {
    id: '4.6', unit: 4, minutes: 8,
    title: T('Thực tế: dự đoán khách rời bỏ ví điện tử', 'Case study: predicting e-wallet churn'),
    goal: T('Dùng Random Forest để dự báo rời bỏ và biết "vì sao".', 'Use a Random Forest to forecast churn and know "why".'),
    key: T('Mô hình tốt không chỉ đoán đúng, mà còn chỉ ra nguyên nhân chính (biến quan trọng nhất) để đội kinh doanh hành động. Và luôn so với mốc cơ bản.', 'A good model not only predicts, it also shows the main drivers (most important features) for the business team to act on. And always compare with a baseline.'),
    steps: [
      T('Ví dụ: một ví điện tử có 5 triệu người dùng. Mỗi tháng khoảng 6% người dùng không còn giao dịch (rời bỏ). Mỗi khách rời bỏ làm mất doanh thu phí giao dịch, hoa hồng liên kết. Nhiệm vụ: dự báo ai sắp rời bỏ để chăm sóc trước.', 'Example: an e-wallet has 5 million users. Each month about 6% stop transacting (churn). Each lost user means lost transaction fees and affiliate commissions. Task: predict who will churn so they can be retained first.'),
      T('Biến đầu vào: số ngày không giao dịch, số giao dịch 30 ngày qua, đã liên kết thẻ ngân hàng chưa, số tiền hoàn tiền nhận được, số ứng dụng ví khác trên điện thoại (ước tính), số lần liên hệ chăm sóc khách hàng.', 'Features: days since last transaction, transactions in the last 30 days, whether a bank card is linked, cashback received, estimated number of rival wallet apps on the phone, number of support contacts.'),
      T('Mô phỏng: kéo ngưỡng cảnh báo và xem precision/recall. Với churn 6%, một mô hình "không ai rời bỏ" đạt accuracy 94% nhưng vô dụng. Ta quan tâm: trong số khách bị cảnh báo, bao nhiêu thật sự rời bỏ (precision) và mình bắt được bao nhiêu % ca rời bỏ (recall).', 'Simulation: drag the alert threshold and watch precision/recall. With 6% churn, a "nobody churns" model scores 94% accuracy yet is useless. What matters: of those flagged, how many really churn (precision), and what share of all churners we catch (recall).'),
      T('Bấm "Biến quan trọng": mô hình chỉ ra "số ngày không giao dịch" và "số giao dịch 30 ngày qua" là quan trọng nhất. Đội kinh doanh hiểu ngay: khách im lặng 2 tuần là dấu hiệu xấu. Hành động: gửi hoàn tiền 10.000đ, nhắc thanh toán hóa đơn điện/nước, đổi quà bằng điểm tích lũy ngay khi phát hiện "im lặng".', 'Click "Feature importance": the model shows "days since last transaction" and "transactions in 30 days" matter most. The business team instantly understands: two weeks of silence is a bad sign. Action: send a 10,000 VND cashback, remind them to pay electricity/water bills, or offer a points reward as soon as silence is detected.'),
      T('Lưu ý: dữ liệu churn rất lệch (6% vs 94%), cần dùng F1/AUC thay vì accuracy, và cân nhắc chi phí: mỗi voucher chăm sóc tốn tiền, nên chỉ gửi cho khách có nguy cơ cao thật sự. Ở VN, các ứng dụng như ví điện tử và mạng di động cũng phải tuân thủ Nghị định 13/2023 về dữ liệu cá nhân khi thu thập và dùng dữ liệu hành vi.', 'Note: churn data is very imbalanced (6% vs 94%), so use F1/AUC instead of accuracy and weigh costs: each retention voucher costs money, so only send it to truly high-risk users. In Vietnam, e-wallets and telcos must comply with Decree 13/2023 on personal data when collecting and using behavioural data.')
    ],
    quiz: [
      { q: T('Với churn 6%, chỉ số accuracy:', 'With 6% churn, accuracy:'),
        o: [T('Gây hiểu nhầm, cần F1/AUC/recall', 'Is misleading; use F1/AUC/recall'), T('Là chỉ số tốt nhất', 'Is the best metric'), T('Luôn bằng 6%', 'Always equals 6%')], a: 0 },
      { q: T('Biến quan trọng của mô hình giúp:', 'Feature importance helps to:'),
        o: [T('Hiểu nguyên nhân và hành động', 'Understand causes and act'), T('Giảm dung lượng file', 'Shrink file size'), T('Trang trí báo cáo', 'Decorate reports')], a: 0 },
      { q: T('Vì sao chỉ gửi voucher cho khách nguy cơ cao?', 'Why only send vouchers to high-risk users?'),
        o: [T('Vì mỗi voucher tốn chi phí', 'Because each voucher costs money'), T('Vì luật cấm gửi nhiều', 'The law forbids mass sending'), T('Vì không cần thiết', 'It is unnecessary')], a: 0 }
    ]  },
  // ───────────── UNIT 5 ─────────────
  {
    id: '5.1', unit: 5, minutes: 8,
    title: T('Chuỗi thời gian tài chính: giá vàng, tỷ giá, chỉ số', 'Financial time series: gold, FX, stock indices'),
    goal: T('Hiểu vì sao dự báo giá tài sản khó hơn dự báo tiền lương hay giá nhà.', 'Understand why forecasting asset prices is harder than forecasting salaries or house prices.'),
    key: T('Giá tài sản biến động giống một "bước đi ngẫu nhiên": mỗi ngày mới khá giống ngày hôm qua cộng thêm một cú sốc khó đoán. Chuỗi như vậy gọi là không dừng (non-stationary) và có độ nhớ (autocorrelation). Mọi thứ ta dự báo được chỉ nằm trong phần "có nhớ" đó.', 'Asset prices move like a "random walk": each new day looks much like yesterday plus an unpredictable shock. Such a series is called non-stationary and has memory (autocorrelation). Whatever we can forecast lives only in that "memory" part.'),
    steps: [
      T('Khác biệt cơ bản: dự báo tiền lương của sinh viên mới ra trường theo kinh nghiệm và bằng cấp rất dễ, vì mức lương "nhớ" những yếu tố ổn định. Dự báo giá vàng SJC ngày mai thì khó hơn nhiều: 10:00 sáng mai, ngân hàng Nhà nước có thể điều chỉnh giá bán can thiệp, tin tức Fed, giá dầu thế giới đều có thể đổi giá trong một đêm.', 'The basic difference: forecasting a new graduate\'s salary from experience and degrees is easy, because salary "remembers" stable factors. Forecasting tomorrow\'s SJC gold price is far harder: by 10 am tomorrow, the State Bank may set an intervention selling price, and Fed news or world oil prices can move gold overnight.'),
      T('Ba khái niệm cần biết. (1) Không dừng: giá vàng năm 2015 quanh 33–34 triệu/lượng, năm 2024–2025 quanh 80–90 triệu. Mức trung bình đổi theo thời gian nên không dùng được mô hình giả định "trung bình cố định". (2) Độ nhớ tự tương quan: giá hôm nay liên quan mạnh đến giá hôm qua (correlation > 0,95) nhưng lợi suất (phần trăm thay đổi) thì gần như không liên quan. (3) Lợi suất mới là thứ nên phân tích, không phải giá.', 'Three ideas. (1) Non-stationary: SJC gold hovered around 33–34 million VND per tael in 2015 and 80–90 million in 2024–2025. The level changes over time, so models that assume a fixed mean fail. (2) Memory (autocorrelation): today\'s price is strongly related to yesterday\'s (correlation > 0.95), but returns (percentage changes) are almost unrelated. (3) Analyse returns, not prices.'),
      T('Mô phỏng: mô hình hóa giá vàng bằng bước đi ngẫu nhiên có trôi dần (drift) và một phần "nhớ" (rho). Kéo rho từ 0 đến 0,95: khi rho = 0, đường giá đi hoàn toàn ngẫu nhiên, không ai đoán được; khi rho cao, có xu hướng rõ (đi lên thì hay đi tiếp). Vàng Việt Nam ngoài giá thế giới còn có premium theo đợt can thiệp của NHNN — một "cú sốc" riêng khó mô hình hóa.', 'Simulation: model the gold price as a random walk with drift and a memory part (rho). Drag rho from 0 to 0.95: at rho = 0 the path is pure noise and nobody can predict it; at high rho there is clear momentum (up tends to continue). Vietnamese gold adds a premium driven by State Bank interventions — a special shock that is hard to model.'),
      T('Vì sao giảng viên, nhà đầu tư hay nhầm? Vì giá có xu hướng tăng dài hạn trông "dễ dự báo". Nhưng mốc cơ bản (naive forecast) là "ngày mai bằng hôm nay" đã đạt đúng cho phần lớn biến động. Muốn "thắng" mốc này, mô hình phải khai thác phần nhớ thật sự — và phần đó ở thị trường hiệu quả thường rất nhỏ (a few percent).', 'Why do lecturers and investors get confused? Because long-run price trends look "easy to predict". But the baseline (naive forecast) — "tomorrow equals today" — already captures most of the movement. To beat it, a model must exploit real memory — and in efficient markets that part is usually tiny (a few percent).'),
      T('Ứng dụng thực tế ở VN: quản trị rủi ro tỷ giá của doanh nghiệp xuất khẩu (USD/VND), dự báo lạm phát CPI cho ngân sách gia đình, dự trù chi phí vàng trang sức cho mùa cưới. Mục tiêu không phải "đoán trúng giá" mà là đo được bất định để ra quyết định phòng hộ đúng lúc.', 'Real use in Vietnam: FX risk management for exporters (USD/VND), CPI inflation forecasting for household budgeting, budgeting gold jewellery costs for wedding season. The goal is not "hitting the price" but measuring uncertainty to time hedging decisions.')
    ],
    quiz: [
      { q: T('Giá tài sản thường được mô hình như:', 'Asset prices are usually modelled as:'),
        o: [T('Bước đi ngẫu nhiên có độ nhớ', 'A random walk with memory'), T('Một hàm tất định theo thời gian', 'A deterministic function of time'), T('Một chuỗi dừng hoàn hảo', 'A perfectly stationary series')], a: 0 },
      { q: T('Nên phân tích giá hay lợi suất?', 'Should we analyse prices or returns?'),
        o: [T('Lợi suất, vì giá không dừng', 'Returns, because prices are non-stationary'), T('Giá, vì đơn giản', 'Prices, because it is simpler'), T('Không cần cả hai', 'Neither')], a: 0 },
      { q: T('Mốc cơ bản khi dự báo giá ngày mai là:', 'The baseline for forecasting tomorrow is:'),
        o: [T('Ngày mai bằng hôm nay (naive)', 'Tomorrow equals today (naive)'), T('Luôn tăng 1%', 'Always +1%'), T('Trung bình của cả chuỗi', 'Mean of the whole series')], a: 0 }
    ]
  },
  {
    id: '5.2', unit: 5, minutes: 8,
    title: T('Chia dữ liệu theo thời gian và rò rỉ tương lai', 'Time-based splits and look-ahead leakage'),
    goal: T('Chia train/test đúng cách cho chuỗi thời gian và nhận ra điểm số "ảo".', 'Split train/test correctly for time series and spot fake scores.'),
    key: T('Trong chuỗi thời gian không được xáo trộn ngẫu nhiên. Chỉ huấn luyện trên quá khứ và kiểm tra trên tương lai. Xáo trộn khiến mô hình "học lén" từ tương lai (rò rỉ), điểm số đẹp nhưng vô dụng khi giao dịch thật.', 'Never shuffle time series at random. Train only on the past and test on the future. Shuffling lets the model peek at the future (leakage): great scores, useless in real trading.'),
    steps: [
      T('Ở Chương 2, ta chia ngẫu nhiên 80/20. Với giá cổ phiếu hay vàng, cách này sai nghiêm trọng. Ví dụ: dữ liệu VN-Index 2019–2025, xáo trộn thì mô hình học cả ngày giá 1.200 điểm (2021) lẫn 700 điểm (2019). Khi dự báo một điểm ngẫu nhiên trong 2021, các điểm "bạn" của nó ngay trước/sau đều nằm trong tập train — mô hình chỉ cần "nhớ" ngày đó.', 'In Chapter 2 we split randomly 80/20. For stock or gold prices that is badly wrong. Example: VN-Index 2019–2025, shuffled, so the model sees both the 1,200-point days (2021) and the 700-point days (2019). When predicting a random 2021 point, its neighbours before and after are in the training set — the model just "memorises" that day.'),
      T('Cách đúng: chia theo thời gian (chronological split). Train trên 2019–2023, test trên 2024–2025. Nâng cao hơn là walk-forward: train 2019–2020, dự báo 2021; rồi train 2019–2021, dự báo 2022... Mỗi lần mô hình chỉ thấy quá khứ, giống hệt tình huống nhà đầu tư thật đối mặt.', 'The right way: a chronological split. Train on 2019–2023, test on 2024–2025. More advanced is walk-forward: train 2019–2020, forecast 2021; then train 2019–2021, forecast 2022... Each time the model sees only the past, exactly like a real investor.'),
      T('Mô phỏng: chọn "Xáo trộn" hay "Theo thời gian". Xáo trộn cho R² test rất cao (đường mô hình bám sát giá) nhưng đó là ảo. Theo thời gian cho R² gần 0 hoặc âm — đúng với thực tế rằng giá khó đoán. So sánh hai điểm số và ghi nhớ chúng.', 'Simulation: choose "Shuffle" or "Time split". Shuffle gives a very high test R² (the model line hugs the price), but it is fake. The time split gives R² near 0 or negative — honest about the fact that prices are hard to predict. Compare the two scores and remember them.'),
      T('Rò rỉ (leakage) không chỉ là xáo trộn. Ví dụ: dùng "giá đóng cửa hôm nay" để dự báo "lợi nhuận hôm nay" (đã biết rồi); dùng đường trung bình trượt tính trên cả tương lai (rolling mean của cả chuỗi); hoặc chuẩn hóa dữ liệu trước khi chia (dùng trung bình/bất định của tập test). Quy tắc vàng: tại thời điểm t, chỉ được dùng thông tin đến t.', 'Leakage is not only shuffling. Examples: using "today\'s close" to predict "today\'s return" (already known); using a rolling mean computed over the full series including the future; or standardising before splitting (using test statistics). Golden rule: at time t, use only information up to t.'),
      T('Kinh nghiệm VN: nhiều báo cáo phân tích dùng dữ liệu tần suất năm với chỉ khoảng 20–25 quan sát — quá ít để chia tập test đủ lớn. Giải pháp: walk-forward với cửa sổ mở rộng (expanding window) và báo cáo kết quả từng năm thay vì một con số trung bình.', 'Vietnam lesson: many analyst reports use annual data with only 20–25 observations — too few for a decent test set. Solution: walk-forward with an expanding window and report results per year instead of a single average.')
    ],
    quiz: [
      { q: T('Chia train/test cho chuỗi thời gian đúng nhất là:', 'The correct train/test split for time series is:'),
        o: [T('Quá khứ để train, tương lai để test', 'Past for train, future for test'), T('Xáo trộn ngẫu nhiên', 'Random shuffle'), T('Chọn ngày có giá cao để test', 'Pick high-price days for test')], a: 0 },
      { q: T('R² rất cao khi xáo trộn dữ liệu giá là dấu hiệu của:', 'A very high R² after shuffling price data signals:'),
        o: [T('Rò rỉ thông tin tương lai', 'Look-ahead leakage'), T('Mô hình xuất sắc', 'An excellent model'), T('Thị trường hiệu quả', 'Market efficiency')], a: 0 },
      { q: T('Tại thời điểm t, được dùng thông tin:', 'At time t, you may use information:'),
        o: [T('Đến thời điểm t', 'Up to time t'), T('Toàn bộ chuỗi', 'The whole series'), T('Chỉ tương lai', 'Only the future')], a: 0 }
    ]
  },
  {
    id: '5.3', unit: 5, minutes: 9,
    title: T('Trung bình trượt và ARIMA: tỷ giá USD/VND', 'Moving averages and ARIMA: USD/VND exchange rate'),
    goal: T('Làm quen với hai công cụ cổ điển nhưng vẫn hiệu quả: trung bình trượt và mô hình AR.', 'Get to know two classic but still useful tools: moving averages and AR models.'),
    key: T('Trung bình trượt (SMA/EMA) làm mượt nhiễu để thấy xu hướng. ARIMA = phần "AR" (giá trị phụ thuộc vào các giá trị trước) + phần "MA" (phụ thuộc vào các cú sốc trước) + phần "I" (lấy sai phân để thành chuỗi dừng). Ký hiệu (p, d, q).', 'Moving averages (SMA/EMA) smooth noise to reveal trends. ARIMA = "AR" (depends on past values) + "MA" (depends on past shocks) + "I" (differencing to make the series stationary). Notation (p, d, q).'),
    steps: [
      T('Tỷ giá USD/VND là một biến rất "gần gũi" với doanh nghiệp VN: một nhà xuất khẩu gạo Cần Thơ xuất khẩu 1 triệu USD có thể lãi hoặc lỗ vài tỷ đồng chỉ vì tỷ giá đổi 1%. Tháng 10/2022, Ngân hàng Nhà nước nới biên độ lên ±5% sau khi tỷ giá chạm "trần" — một cú sốc có thể nhận ra trên biểu đồ.', 'USD/VND is a very "local" variable: a rice exporter in Can Tho shipping 1 million USD can gain or lose billions of dong from a 1% FX move. In October 2022 the State Bank widened the band to ±5% after the rate hit the ceiling — a shock visible on the chart.'),
      T('Trung bình trượt đơn giản SMA(n): giá trị trung bình n kỳ gần nhất. Ví dụ SMA(5) của tỷ giá 25.000, 25.010, 24.990, 25.005, 25.020 = 25.005. EMA(n) cho trọng số cao hơn cho kỳ gần nhất, nên phản ứng nhanh hơn. Mô phỏng: kéo độ dài cửa sổ — cửa sổ ngắn bám sát (nhiều nhiễu), cửa sổ dài mượt (phản ứng chậm).', 'Simple moving average SMA(n): the average of the last n periods. Example, SMA(5) of 25,000, 25,010, 24,990, 25,005, 25,020 = 25,005. EMA(n) gives more weight to the latest value, so it reacts faster. Simulation: drag the window length — short windows hug the data (noisy), long windows are smooth (slow).'),
      T('Đường cắt vàng (golden cross): SMA ngắn cắt lên SMA dài thường báo xu hướng tăng. Nhiều hệ thống giao dịch tỷ giá tại ngân hàng thương mại VN dùng tín hiệu như vậy cho phòng hộ. Nhưng nhớ: tín hiệu trễ — khi thấy cắt, giá đã chạy một đoạn.', 'Golden cross: the short SMA crossing above the long SMA often signals an uptrend. Many FX desks at Vietnamese commercial banks use such signals for hedging. But remember: the signal lags — by the time you see the cross, the price has already moved.'),
      T('AR(p) đơn giản nhất AR(1): hôm nay = hằng số + φ × hôm qua + sốc. Nếu φ = 0,9, mức độ "nhớ" rất cao. Mô phỏng chế độ "AR(1)": xem đường dự báo (xanh) bám sát giá thật một bước tới khi φ lớn; khi φ nhỏ, dự báo gần như phẳng ở mức trung bình.', 'The simplest AR(p), AR(1): today = constant + φ × yesterday + shock. If φ = 0.9, memory is very strong. In the "AR(1)" mode of the simulation, the forecast (blue) tracks the real price one step ahead when φ is large; with small φ it is almost flat at the mean.'),
      T('Chọn tham số: ACF/PACF là hai biểu đồ "cái lược" giúp chọn p và q, ADF test kiểm tra chuỗi dừng, AIC/BIC so sánh mô hình. Ví dụ thực hành: chuỗi CPI VN theo tháng thường có (p,d,q) quanh (1,1,1). Gói statsmodels của Python làm tất cả các bước này trong 5 dòng code — xem notebook Colab Chương 5.', 'Choosing parameters: ACF/PACF are "comb" charts that help pick p and q, the ADF test checks stationarity, AIC/BIC compare models. Hands-on: Vietnam\'s monthly CPI is often around (1,1,1). Python\'s statsmodels package does all of this in 5 lines — see the Chapter 5 Colab notebook.')
    ],
    quiz: [
      { q: T('Cửa sổ trung bình trượt càng dài thì:', 'A longer moving-average window makes the line:'),
        o: [T('Mượt hơn nhưng chậm hơn', 'Smoother but slower'), T('Bám sát hơn', 'Tighter'), T('Không đổi', 'Unchanged')], a: 0 },
      { q: T('Trong ARIMA(p,d,q), "d" là:', 'In ARIMA(p,d,q), "d" is:'),
        o: [T('Số lần sai phân', 'Number of differences'), T('Độ dài chuỗi', 'Series length'), T('Số cú sốc', 'Number of shocks')], a: 0 },
      { q: T('Đường cắt vàng (golden cross) thường báo:', 'A golden cross usually signals:'),
        o: [T('Xu hướng tăng, nhưng có độ trễ', 'An uptrend, but with a lag'), T('Giá sụp ngay lập tức', 'An immediate crash'), T('Không có ý nghĩa gì', 'Nothing at all')], a: 0 }
    ]
  },
  {
    id: '5.4', unit: 5, minutes: 9,
    title: T('ML cho chuỗi thời gian: đặc trưng trễ và Gradient Boosting', 'ML for time series: lag features and Gradient Boosting'),
    goal: T('Biến bài toán chuỗi thời gian thành bài toán hồi quy của Chương 2, và đánh giá bằng mốc cơ bản.', 'Turn a time-series problem into the Chapter 2 regression problem, and score it against a baseline.'),
    key: T('Cách phổ biến nhất để dùng ML cho chuỗi thời gian là tạo "đặc trưng trễ" (lags): dùng giá trị của 1, 2, 3, 12 tháng trước làm biến đầu vào. Gradient Boosting (XGBoost/LightGBM) học được quan hệ phi tuyến mà ARIMA không bắt được. Nhưng luôn so MAE với naive (tháng trước) và seasonal naive (cùng tháng năm ngoái).', 'The most common way to use ML for time series is lag features: use values from 1, 2, 3, 12 months ago as inputs. Gradient Boosting (XGBoost/LightGBM) learns non-linear relations that ARIMA misses. But always compare MAE with naive (last month) and seasonal naive (same month last year).'),
    steps: [
      T('Ví dụ: dự báo CPI tháng tới (tăng bao nhiêu % so với năm trước) để doanh nghiệp bán thực phẩm dự trù giá nguyên liệu. Dữ liệu CPI VN có mùa vụ rõ: Tết tháng 1–2, mùa tựu trường, cuối năm tăng chi tiêu. ARIMA tuyến tính khó bắt mùa vụ, còn cây quyết định thì bắt dễ hơn.', 'Example: forecast next month\'s CPI (year-on-year % change) so a food company can budget ingredient prices. Vietnam\'s CPI is seasonal: Tet in January–February, back-to-school season, year-end spending. A linear ARIMA struggles with seasonality; trees catch it easily.'),
      T('Tạo đặc trưng: y_t = CPI tháng t. Đầu vào: CPI tháng t−1, t−2, t−3 (gần đây), t−12 (cùng tháng năm ngoái, bắt mùa vụ), trung bình trượt 3 tháng, giá xăng dầu thế giới (biến ngoại sinh), độ lệch CPI tháng này so với cùng kỳ (YoY). Mô hình: Gradient Boosting — 200 cây nông (depth 3) để tránh overfit với chỉ vài trăm tháng dữ liệu.', 'Features: y_t = CPI of month t. Inputs: CPI of t−1, t−2, t−3 (recent), t−12 (same month last year, captures seasonality), 3-month moving average, world oil price (exogenous variable), year-on-year change. Model: Gradient Boosting — 200 shallow trees (depth 3) to avoid overfitting with only a few hundred months.'),
      T('Mô phỏng: chọn mô hình "Naive" (bằng tháng trước), "Theo mùa" (bằng cùng tháng năm ngoái) hoặc "Gradient Boosting" (ML). So sánh MAE và MAPE trên tập test theo thời gian. Khi dữ liệu có mùa vụ mạnh, ML vượt naive; khi chỉ là nhiễu, ML không vượt được.', 'Simulation: choose "Naive" (last month), "Seasonal" (same month last year) or "Gradient Boosting" (ML). Compare MAE and MAPE on a time-based test set. When seasonality is strong, ML beats naive; when it is just noise, ML cannot.'),
      T('Kết quả thực tế đáng học: cuộc thi M5 (Walmart, 2020) — LightGBM + đặc trưng mùa vụ đánh bại nhiều mô hình mạng nơ-ron phức tạp. Ý chính: kỹ thuật tạo đặc trưng quan trọng hơn chọn thuật toán. Ở VN, cùng cách làm dùng được cho doanh thu bán lẻ theo tháng của chuỗi siêu thị, sản lượng điện tiêu thụ (EVN), hay lưu lượng khách du lịch (Tết, hè).', 'Real lesson: the M5 competition (Walmart, 2020) — LightGBM + seasonal features beat many complex neural networks. The point: feature engineering matters more than the algorithm. In Vietnam the same approach works for monthly retail revenue of supermarket chains, electricity consumption (EVN), or tourist arrivals (Tet, summer).'),
      T('Cảnh báo: khi dự báo nhiều bước tới (ví dụ 12 tháng), lỗi tích lũy nhanh. Giải pháp: dự báo đệ quy (dùng dự báo của mình làm đầu vào cho bước sau), dự báo trực tiếp (một mô hình cho mỗi bước), hoặc dự báo bằng tỷ lệ tăng so với tháng trước. Luôn kiểm tra: nếu mô hình không đánh bại naive, hãy dùng naive — nó rẻ hơn và dễ giải thích hơn.', 'Warning: multi-step forecasts (e.g. 12 months) accumulate error quickly. Solutions: recursive forecasting (feed your own forecasts back), direct forecasting (one model per step), or forecasting growth rates. Always check: if the model does not beat naive, use naive — it is cheaper and easier to explain.')
    ],
    quiz: [
      { q: T('Đặc trưng trễ (lag) là:', 'Lag features are:'),
        o: [T('Giá trị quá khứ làm biến đầu vào', 'Past values used as inputs'), T('Giá trị tương lai', 'Future values'), T('Một loại sai số', 'A type of error')], a: 0 },
      { q: T('Mốc cơ bản quan trọng nhất cho CPI tháng là:', 'The key baseline for monthly CPI is:'),
        o: [T('Naive và seasonal naive', 'Naive and seasonal naive'), T('Mạng nơ-ron sâu', 'A deep neural network'), T('Giá vàng', 'The gold price')], a: 0 },
      { q: T('Mô hình ML không vượt naive thì nên:', 'If ML does not beat naive, you should:'),
        o: [T('Dùng naive', 'Use naive'), T('Tăng số lớp mạng', 'Add more layers'), T('Bỏ dữ liệu test', 'Drop the test data')], a: 0 }
    ]
  },
  {
    id: '5.5', unit: 5, minutes: 10,
    title: T('Backtest chiến lược giao dịch: phí, trượt giá, Sharpe', 'Backtesting a trading strategy: fees, slippage, Sharpe'),
    goal: T('Biết biến một dự báo thành chiến lược, và biết vì sao backtest đẹp thường là lừa đảo.', 'Turn a forecast into a strategy — and know why a pretty backtest is often a scam.'),
    key: T('Backtest = chạy thử chiến lược trên dữ liệu quá khứ. Ba thứ hay bị bỏ quên: phí giao dịch (ở VN khoảng 0,15–0,35% mỗi lần mua/bán, cộng thuế bán 0,1%), trượt giá (slippage, đặc biệt khi thanh khoản thấp hoặc biên độ), và chu kỳ thanh toán T+2. Sharpe = lợi nhuận thặng dư so với lãi suất phi rủi ro, chia cho độ biến động.', 'Backtest = running a strategy on past data. Three things often forgotten: transaction fees (in Vietnam roughly 0.15–0.35% per buy/sell plus 0.1% selling tax), slippage (especially with low liquidity or price bands), and the T+2 settlement cycle. Sharpe = excess return over the risk-free rate divided by volatility.'),
    steps: [
      T('Chiến lược đơn giản: "Nếu mô hình báo VN-Index ngày mai tăng, mua; báo giảm, bán (nắm tiền mặt)." Ngưỡng: chỉ giao dịch khi xác suất > 55%. So sánh với chiến lược "mua và giữ" (buy-and-hold) cả năm.', 'Simple strategy: "If the model says VN-Index rises tomorrow, buy; if it says fall, go to cash." Threshold: trade only when probability > 55%. Compare with buy-and-hold for the year.'),
      T('Chi phí thật: ở VN, mỗi vòng mua-bán tốn khoảng 0,3–0,5% (phí môi giới hai chiều + thuế bán 0,1%). Nếu chiến lược giao dịch 100 lần mỗi năm, chi phí có thể ăn hết 30–50% lợi nhuận. Trượt giá khi bán nhiều cổ phiếu thanh khoản thấp còn tệ hơn. Mô phỏng: kéo thanh trượt chi phí từ 0% đến 0,6% mỗi lần giao dịch.', 'Real costs: in Vietnam a buy-sell round trip costs roughly 0.3–0.5% (two-way brokerage plus 0.1% selling tax). Trading 100 times a year, costs can eat 30–50% of profits. Slippage when selling many illiquid shares is even worse. Simulation: drag the cost slider from 0% to 0.6% per trade.'),
      T('Mô phỏng: đường đỏ = chiến lược theo mô hình, đường xanh = mua và giữ. Khi chi phí = 0, chiến lược trông giỏi. Kéo chi phí lên 0,3%: lợi nhuận bốc hơi, thậm chí lỗ. Đó là lý do "tín hiệu" trên mạng thường không kiếm được tiền thật.', 'Simulation: red line = model-based strategy, blue line = buy-and-hold. With zero costs the strategy looks great. Raise costs to 0.3%: profits evaporate, maybe a loss. That is why online "signals" rarely make real money.'),
      T('Sharpe ratio = (lợi nhuận bình quân − lãi suất phi rủi ro) / độ lệch chuẩn × √252 (số ngày giao dịch). Ví dụ: chiến lược lời 18%/năm, biến động 12%/năm, lãi suất 5% → Sharpe = (0,18−0,05)/0,12 = 1,08. Trên 1 là tốt; trên 2 là rất hiếm. Bấm "Xem Sharpe": so sánh Sharpe của chiến lược và mua-giữ.', 'Sharpe ratio = (mean return − risk-free rate) / standard deviation × √252 (trading days). Example: a strategy returns 18%/year with 12% volatility, risk-free 5% → Sharpe = (0.18 − 0.05) / 0.12 = 1.08. Above 1 is good; above 2 is very rare. Click "Show Sharpe" to compare strategy vs buy-and-hold.'),
      T('Những thứ khác cần kiểm tra: drawdown (mức sụt lớn nhất — nhà đầu tư chịu được bao nhiêu %?), thời gian giữ cổ phiếu trung bình, tỷ lệ thắng, kết quả từng năm (đừng chỉ nhìn cả giai đoạn), và kiểm tra với nhiều mã/thị trường khác nhau. Tháng 4/2020, VN-Index giảm gần 30% trong vài tuần — chiến lược nào không sống sót được cú giảm đó thì không nên dùng.', 'Other checks: drawdown (biggest fall — how much pain can an investor take?), average holding period, win rate, results by year (do not just look at the total), and testing on many tickers/markets. In April 2020 the VN-Index fell nearly 30% in a few weeks — a strategy that cannot survive that fall should not be used.')
    ],
    quiz: [
      { q: T('Phí giao dịch làm backtest:', 'Transaction fees make a backtest:'),
        o: [T('Kém đi, có khi từ lời thành lỗ', 'Worse — sometimes turning profit into loss'), T('Không ảnh hưởng', 'No difference'), T('Tốt hơn', 'Better')], a: 0 },
      { q: T('Sharpe = 1,5 nghĩa là:', 'Sharpe = 1.5 means:'),
        o: [T('Lợi nhuận thặng dư bằng 1,5 lần biến động', 'Excess return is 1.5 times volatility'), T('Lãi 150%', '150% profit'), T('Rủi ro bằng 0', 'Zero risk')], a: 0 },
      { q: T('Nên kiểm tra chiến lược qua:', 'A strategy should be checked across:'),
        o: [T('Nhiều năm, nhiều mã, mức drawdown', 'Many years, many tickers, drawdown'), T('Chỉ một năm tốt nhất', 'Only the best year'), T('Chỉ phí = 0', 'Only zero fees')], a: 0 }
    ]
  },
  {
    id: '5.6', unit: 5, minutes: 9,
    title: T('Thực tế: "100 chiến lược" và bài học khiêm tốn', 'Case study: "100 strategies" and the humility lesson'),
    goal: T('Tự thấy vì sao thử nhiều mô hình đến khi có một cái "đẹp" là cạm bẫy đa kiểm định.', 'See for yourself why trying many models until one looks good is a multiple-testing trap.'),
    key: T('Nếu thử 100 chiến lược ngẫu nhiên trên dữ liệu, trung bình 5 chiến lược sẽ có p-value < 0,05 dù chẳng có tín hiệu nào. Mỗi lần "chỉnh thử" là thêm một lần kiểm định. Bắt buộc: giữ dữ liệu test riêng, chỉ nhìn một lần; ưu tiên hiểu vì sao mô hình thắng; nghi ngờ mọi kết quả Sharpe > 3 trên dữ liệu ngày.', 'If you try 100 random strategies on data, on average 5 will have p-value < 0.05 even with no signal at all. Every "tweak and retry" is another test. Mandatory: keep a separate test set, look at it once; understand why a model wins; be suspicious of any Sharpe > 3 on daily data.'),
    steps: [
      T('Câu chuyện hay gặp ở VN: một nhóm sinh viên thử 100 tổ hợp tín hiệu kỹ thuật (SMA 5/20, RSI, MACD, Bollinger...) trên VN-Index. Có vài tổ hợp lời 40%/năm trên 2019–2022, Sharpe 2,5. Họ báo cáo luận văn là "tìm ra chiến lược". Trên 2023–2025 thì lỗ nặng.', 'A common story in Vietnam: students try 100 combinations of technical signals (SMA 5/20, RSI, MACD, Bollinger...) on the VN-Index. A few return 40%/year over 2019–2022, Sharpe 2.5. Their thesis says "we found a strategy". On 2023–2025 it loses badly.'),
      T('Mô phỏng: 200 chiến lược hoàn toàn ngẫu nhiên (không tín hiệu). Chọn "chọn tốt nhất trên train". Kết quả: trên train, chiến lược "vô địch" tăng vượt trội. Bấm "Kiểm tra trên test": trên test, nó thường thua cả mua-giữ. Lặp lại nhiều lần — đó chính là p-hacking.', 'Simulation: 200 purely random strategies (no signal). Click "pick best on train". Result: on train, the "champion" strategy soars. Click "Test on holdout": on test it usually loses to buy-and-hold. Repeat — that is p-hacking.'),
      T('Đây là "cái rổ lớn" của Bailey, Borwein, López de Prado và Zhu (2014, Notices of the AMS): với 7 năm dữ liệu ngày, thử đủ nhiều chiến lược thì Sharpe 1,0 "đẹp" có thể chỉ là kết quả ngẫu nhiên. Khắc phục: tính Sharpe có hiệu chỉnh số lần thử (deflated Sharpe ratio), chia dữ liệu train/test rõ ràng, hoặc chạy kiểm định đa lần bù (Bonferroni/FDR).', 'This is the "backtest overfitting" problem described by Bailey, Borwein, López de Prado and Zhu (2014, Notices of the AMS): with 7 years of daily data, trying enough strategies makes a "great" Sharpe of 1.0 possibly just luck. Fixes: a deflated Sharpe ratio that corrects for the number of trials, a clear train/test split, or multiple-testing corrections (Bonferroni/FDR).'),
      T('Kỷ luật nghiên cứu tối thiểu cho đồ án sinh viên và đề tài giảng viên: (1) Viết giả thuyết TRƯỚC khi xem dữ liệu test. (2) Ghi lại mọi mô hình đã thử (cả mô hình thất bại). (3) Báo cáo kết quả mua-giữ và naive bên cạnh. (4) Nếu kết quả đẹp bất thường, hỏi "có thể có rò rỉ gì?" (5) Thử trên thị trường thứ hai (ví dụ HNX, vàng, tỷ giá).', 'Minimum research discipline for student theses and lecturer projects: (1) write the hypothesis BEFORE seeing the test data; (2) log every model tried (including failures); (3) report buy-and-hold and naive next to the strategy; (4) if results look too good, ask "where could leakage be?"; (5) test on a second market (e.g. HNX, gold, FX).'),
      T('Bài học lớn: thị trường hiệu quả một cách tương đối — không phải "không thể thắng" mà là "thắng khó và nhỏ". Giá trị lớn nhất của ML trong tài chính thường nằm ở quản trị rủi ro, phát hiện gian lận, phân khúc khách hàng, tối ưu vận hành — như Chương 3, 4 — hơn là dự báo giá. Hãy trung thực: một mô hình khiêm tốn có kỷ luật tốt hơn một mô hình hào nhoáng.', 'The big lesson: markets are relatively efficient — not "unbeatable" but "hard to beat, and only slightly". ML\'s biggest value in finance is usually in risk management, fraud detection, customer segmentation and operations optimisation — as in Chapters 3 and 4 — more than in price forecasting. Be honest: a humble model with discipline beats a flashy one.')
    ],
    quiz: [
      { q: T('Thử 100 chiến lược ngẫu nhiên, trung bình khoảng:', 'Trying 100 random strategies gives on average:'),
        o: [T('5 chiến lược "có ý nghĩa" dù không có tín hiệu', '5 "significant" strategies with no signal'), T('0 chiến lược đẹp', '0 good strategies'), T('100 chiến lược đều thắng', '100 winners')], a: 0 },
      { q: T('Sharpe > 3 trên dữ liệu ngày nên:', 'Sharpe > 3 on daily data should:'),
        o: [T('Bị nghi ngờ rò rỉ/overfit', 'Raise suspicion of leakage/overfitting'), T('Được tung hô', 'Be celebrated'), T('Bỏ qua', 'Be ignored')], a: 0 },
      { q: T('Kỷ luật tốt nhất là:', 'The best discipline is:'),
        o: [T('Chỉ nhìn test một lần, báo cáo cả mô hình thất bại', 'Look at test once, report failures too'), T('Chỉnh mô hình đến khi đẹp', 'Tweak until it looks good'), T('Chỉ báo cáo chiến lược tốt nhất', 'Report only the best strategy')], a: 0 }
    ]
  },  // ───────────── UNIT 6 ─────────────
  {
    id: '6.1', unit: 6, minutes: 9,
    title: T('Tương quan không phải nhân quả: biến gây nhiễu', 'Correlation is not causation: confounders'),
    goal: T('Phân biệt "dự đoán" (Chương 2–5) với "nếu ta can thiệp thì sao?".', 'Tell "prediction" (Chapters 2–5) from "what if we intervene?".'),
    key: T('Các mô hình ở Chương 1–5 học p(y | x): điều gì hay xảy ra khi thấy x. Câu hỏi nhân quả là p(y | do(x)): nếu ta CHỦ ĐỘNG thay đổi x thì y sẽ thế nào? (do-calculus, Judea Pearl). Hai câu hỏi khác nhau khi có biến gây nhiễu ảnh hưởng đến cả x lẫn y.', 'The models in Chapters 1–5 learn p(y | x): what tends to happen when we see x. Causal questions ask p(y | do(x)): if we ACTIVELY change x, what happens to y? (Pearl\'s do-calculus). The two differ when a confounder affects both x and y.'),
    steps: [
      T('Ví dụ ngân hàng VN: ngân hàng A nhận thấy khách có thẻ tín dụng chi tiêu trung bình 8 triệu đồng/tháng, khách không thẻ chỉ 4 triệu. Kết luận vội: "phát thẻ tín dụng sẽ khiến khách chi tiêu gấp đôi". Sai! Người đồng ý nhận thẻ vốn đã là người thu nhập cao, chi tiêu nhiều, trẻ và quen tài chính số. Đó là các biến gây nhiễu (confounder): ảnh hưởng đến việc "có thẻ" lẫn "chi tiêu".', 'Example, a Vietnamese bank: Bank A sees cardholders spend 8 million VND/month on average vs 4 million for non-cardholders. The hasty conclusion: "issuing a credit card will double spending". Wrong! People who accept a card were already higher-income, higher-spending, younger and digitally savvy. Those are the confounders: they affect both "having a card" and "spending".'),
      T('Câu hỏi dự đoán khác câu hỏi nhân quả. Dự đoán: "khách 28 tuổi, lương 20 triệu sẽ chi tiêu bao nhiêu?" — mô hình hồi quy làm tốt (Chương 2). Nhân quả: "Nếu ngân hàng TẶNG thẻ cho khách 35 tuổi lương 12 triệu, chi tiêu tăng bao nhiêu?" — cần loại bỏ ảnh hưởng của biến gây nhiễu. Ký hiệu: E[Y | X] so với E[Y | do(W)].', 'Prediction differs from causation. Prediction: "how much will a 28-year-old earning 20 million spend?" — regression handles it well (Chapter 2). Causation: "if the bank GIVES a card to a 35-year-old earning 12 million, how much more will they spend?" — we must remove confounder effects. Notation: E[Y | X] vs E[Y | do(W)].'),
      T('Vì sao nhà quản lý tài chính hay sai? Vì quyết định kinh doanh đều là câu hỏi nhân quả: tăng lãi suất tiết kiệm 0,5% có kéo thêm tiền gửi không? Giảm phí chuyển tiền có tăng giao dịch không? Cho vay ký quỹ (margin) làm tăng rủi ro danh mục bao nhiêu? Mô hình ML dự đoán giỏi có thể "học lén" biến gây nhiễu và đưa ra lời khuyên sai hướng.', 'Why do finance managers get it wrong? Because business decisions are causal questions: does a 0.5% higher deposit rate bring more deposits? Does a lower transfer fee increase transactions? How much risk does margin lending add to a portfolio? A good predictive ML model can "pick up" confounders and point decisions in the wrong direction.'),
      T('Mô phỏng: 2.000 khách (mô phỏng). Kéo thanh "Mức tự chọn": 0 = ngân hàng giao thẻ ngẫu nhiên (như thử nghiệm), 1 = chỉ khách thu nhập cao nhận thẻ. Biểu đồ cho thấy chênh lệch thô giữa nhóm có/không thẻ tăng vọt theo tự chọn — nhưng hiệu ứng thật không đổi. Bấm "So sánh trong nhóm thu nhập": khớp theo thu nhập, chênh lệch quay về gần đúng.', 'Simulation: 2,000 customers (simulated). Drag "Self-selection": 0 = the bank issues cards at random (like a trial), 1 = only high-income customers get a card. The chart shows the raw gap between cardholders and non-cardholders ballooning with self-selection — yet the true effect never changes. Click "Compare within income bands": matched by income, the gap returns near the truth.'),
      T('Công cụ phân tích: sơ đồ nhân quả (DAG) vẽ mũi tên giữa biến (Thu nhập → Có thẻ; Thu nhập → Chi tiêu; Có thẻ → Chi tiêu). Ba loại đường nối: chuỗi (X → M → Y: trung gian), chạc (X ← C → Y: biến gây nhiễu phải chặn bằng kiểm soát), hình chữ V (X → C ← Y: kiểm soát vào sẽ TẠO RA tương quan giả — cẩn thận!). Chương 6 dạy các công cụ trả lời p(y | do(w)) từ ba nguồn: thử nghiệm ngẫu nhiên (6.2), khớp điểm xu hướng (6.3), double ML (6.4–6.5) và uplift (6.6).', 'Analysis tools: draw a causal diagram (DAG) with arrows (Income → Card; Income → Spending; Card → Spending). Three kinds of paths: chains (X → M → Y: mediation), forks (X ← C → Y: confounder, must be blocked by controlling), and colliders (X → C ← Y: controlling OPENS a fake path — careful!). Chapter 6 covers how to answer p(y | do(w)) from three sources: randomised trials (6.2), propensity matching (6.3), double ML (6.4–6.5) and uplift (6.6).')
    ],
    quiz: [
      { q: T('p(y | do(x)) khác p(y | x) vì:', 'p(y | do(x)) differs from p(y | x) because:'),
        o: [T('do(x) loại bỏ ảnh hưởng của biến gây nhiễu', 'do(x) removes confounder effects'), T('do(x) luôn bằng 0', 'do(x) is always zero'), T('Không khác gì', 'No difference')], a: 0 },
      { q: T('Khi có biến chữ V (collider), kiểm soát vào nó sẽ:', 'With a collider, controlling for it will:'),
        o: [T('Tạo ra tương quan giả', 'Create a spurious correlation'), T('Làm sạch dữ liệu', 'Clean the data'), T('Không ảnh hưởng', 'Have no effect')], a: 0 },
      { q: T('Khách thu nhập cao vừa dễ nhận thẻ vừa chi tiêu nhiều. Thu nhập là:', 'High earners both accept cards and spend more. Income is a:'),
        o: [T('Biến gây nhiễu', 'Confounder'), T('Biến trung gian', 'Mediator'), T('Biến công cụ', 'Instrument')], a: 0 }
    ]
  },
  {
    id: '6.2', unit: 6, minutes: 9,
    title: T('Thử nghiệm ngẫu nhiên và A/B test trên app ngân hàng số', 'Randomised experiments and A/B tests on banking apps'),
    goal: T('Hiểu vì sao chia nhóm ngẫu nhiên là "vàng" của nhân quả, và đo được bao nhiêu là đủ.', 'Understand why random assignment is the "gold standard" of causation — and how much you need to measure.'),
    key: T('Gán ngẫu nhiên khử được mọi biến gây nhiễu — kể cả những biến ta không quan sát được (như động lực, kiến thức tài chính). Nhưng thử nghiệm vẫn cần đủ lớn để phân biệt tác động thật với may mắn: đó là lực thống kê (power), liên quan đến MDE (hiệu ứng nhỏ nhất phát hiện được), phương sai và p-value.', 'Random assignment removes every confounder — including unobserved ones (motivation, financial literacy). But trials still need enough size to tell a real effect from luck: that is statistical power, tied to the MDE (minimum detectable effect), variance and p-values.'),
    steps: [
      T('Ứng dụng thực tế: ngân hàng số muốn tăng tỷ lệ mở tài khoản (từ 12% lên). Nhóm A thấy nút "Mở tài khoản" màu cam chữ "Chỉ 5 phút"; nhóm B thấy nút xanh thông thường. Mỗi ngày 10.000 người dùng mới được gán ngẫu nhiên vào A hoặc B bằng mã khách hàng (hash số điện thoại — vừa ngẫu nhiên vừa ổn định).', 'Real application: a digital bank wants to raise account-opening (from 12%). Group A sees an orange button "Open account – just 5 minutes"; group B sees the usual blue button. Every day 10,000 new visitors are randomly assigned to A or B by customer ID (hashing the phone number — random and stable).'),
      T('Đọc kết quả: A mở tài khoản 13,2%, B 12,0% → hiệu ứng +1,2 điểm phần trăm, tương đương +10% tương đối. Kiểm định z: z = (0,132 − 0,12) / √[p(1−p)(1/nA + 1/nB)]. Với 30.000 người mỗi nhóm, z ≈ 4,4, p < 0,001 → đáng tin. Với 300 người mỗi nhóm, z ≈ 0,44, p ≈ 0,66 → chỉ là may mắn. Bấm "Thêm ngày thử nghiệm" để thấy p-value co dần.', 'Reading the result: A converts 13.2% vs B 12.0% → a +1.2 pp effect, or +10% relative. z-test: z = (0.132 − 0.12) / √[p(1−p)(1/nA + 1/nB)]. With 30,000 per arm, z ≈ 4.4, p < 0.001 → credible. With 300 per arm, z ≈ 0.44, p ≈ 0.66 → just luck. Click "Add trial day" to watch p-values shrink.'),
      T('Lực thống kê: để phát hiện MDE = 1 điểm phần trăm (12% → 13%) với lực 80% và mức ý nghĩa 5%, cần khoảng 14.000–15.000 người mỗi nhóm (công thức gần đúng 16p(1−p)/MDE²). Thử nghiệm quá nhỏ → "không có khác biệt" chỉ vì chưa đủ dữ liệu. Quy tắc: TÍNH CỠ MẪU TRƯỚC KHI CHẠY, đừng nhìn p-value mỗi ngày rồi dừng khi nó < 0,05 (peeking — làm tăng tỷ lệ báo nhầm).', 'Power: to detect an MDE of 1 pp (12% → 13%) with 80% power at 5% significance, you need about 14,000–15,000 per arm (approx. formula 16p(1−p)/MDE²). Too-small trials report "no difference" just because there is not enough data. Rule: COMPUTE SAMPLE SIZE BEFORE RUNNING, and do not peek at p-values every day and stop when it drops below 0.05 (peeking inflates false positives).'),
      T('Mẹo phân tích thử nghiệm: (1) Tiền định định nghĩa chỉ số chính (mở tài khoản) và chỉ số phụ (nạp tiền trong 7 ngày). (2) Dùng CUPED — điều chỉnh theo dữ liệu trước thử nghiệm của từng khách (số lần đăng nhập 30 ngày trước) để giảm phương sai, tăng lực. (3) Kiểm tra cân bằng: nhóm A và B phải có tỷ lệ nam/nữ, tuổi, thu nhập gần giống (simulation sẽ cho thấy).', 'Trial analysis tips: (1) Pre-specify the primary metric (account opened) and secondary metrics (deposit within 7 days). (2) Use CUPED — adjust for each customer\'s pre-trial behaviour (logins in the last 30 days) to cut variance and raise power. (3) Check balance: groups A and B should have similar gender, age and income (the simulation shows this).'),
      T('Giới hạn: ở tài chính không phải lúc nào cũng được thử nghiệm — không thể từ chối cho vay một khách "để làm nhóm đối chứng" (Klais, 2019). Thử nghiệm cũng không miễn nhiễm rủi ro đạo đức (thử nghiệm trên khách dễ tổn thương), tuân thủ pháp luật về dữ liệu cá nhân (Nghị định 13/2023, nay thay bằng Luật 91/2025/QH15 hiệu lực từ 01/01/2026 và Nghị định 356/2025/NĐ-CP): thông báo và đồng ý và thiên lệch lựa chọn nếu người được giao lờ đi thông báo. Khi không thể thử nghiệm → các phương pháp quan sát ở 6.3–6.5.', 'Limits: in finance you cannot always run trials — you cannot refuse a loan "to make a control group" (Klais, 2019). Trials also carry ethical risk (testing on vulnerable customers), must comply with personal-data law (Decree 13/2023, now replaced by Law 91/2025/QH15 effective 01/01/2026 and Decree 356/2025/ND-CP): notice and consent and suffer selection bias if assigned customers ignore the offer. When trials are impossible → the observational methods of 6.3–6.5.')
    ],
    quiz: [
      { q: T('Gán ngẫu nhiên khử được:', 'Random assignment removes:'),
        o: [T('Cả biến gây nhiễu chưa quan sát được', 'Even unobserved confounders'), T('Chỉ biến đã quan sát', 'Only observed variables'), T('Không khử được gì', 'Nothing')], a: 0 },
      { q: T('"Peeking" (xem p-value mỗi ngày) làm:', '"Peeking" (checking p-values daily) makes:'),
        o: [T('Tăng tỷ lệ báo nhầm', 'More false positives'), T('Giảm chi phí', 'Lower costs'), T('Không ảnh hưởng', 'No difference')], a: 0 },
      { q: T('Mẫu quá nhỏ khiến kết luận "không khác biệt" vì:', 'A tiny sample says "no difference" because:'),
        o: [T('Chưa đủ lực thống kê', 'Not enough statistical power'), T('Hiệu ứng bằng 0', 'The effect is zero'), T('Dữ liệu sạch', 'The data is clean')], a: 0 }
    ]
  },
  {
    id: '6.3', unit: 6, minutes: 10,
    title: T('Khớp điểm xu hướng: dữ liệu quan sát như thử nghiệm', 'Propensity score matching: observational data as a trial'),
    goal: T('Dùng khớp (matching) để so sánh "táo với táo" trên dữ liệu lịch sử.', 'Use matching to compare "apples with apples" on historical data.'),
    key: T('Mỗi khách có một xác suất nhận can thiệp dựa trên đặc điểm của họ — gọi là điểm xu hướng (propensity score) e(X) = P(W=1 | X). So sánh khách có can thiệp với khách KHÔNG có can thiệp nhưng có điểm xu hướng gần như nhau. Điều kiện bắt buộc: chồng lấn (overlap) — mọi loại khách đều có cả người được và không được nhận.', 'Each customer has a probability of receiving the intervention based on their features — the propensity score e(X) = P(W=1 | X). Compare treated customers with untreated customers who have nearly the same propensity score. Mandatory condition: overlap — every type of customer has both treated and untreated members.'),
    steps: [
      T('Ví dụ: công ty tài chính tiêu dùng tại TP.HCM đã bán "bảo hiểm tín dụng" (nếu khách mất việc hoặc ốm, khoản vay được giãn nợ) từ năm 2023. Ban quản trị hỏi: bán bảo hiểm có giảm tỷ lệ nợ quá hạn không? Không thể thử nghiệm (sản phẩm đã bán). Dữ liệu quan sát 10.000 hồ sơ: 3.500 mua bảo hiểm.', 'Example: a consumer finance company in Ho Chi Minh City has sold "credit protection" since 2023 (if the borrower loses their job or falls ill, the loan is extended). The board asks: does selling it reduce overdue loans? No trial is possible (the product is live). Observational data: 10,000 files, 3,500 with protection.'),
      T('So sánh thô: tỷ lệ quá hạn nhóm mua bảo hiểm 6,2%, nhóm không mua 9,5% → "bảo hiểm giảm 3,3 điểm". Nhưng khách mua bảo hiểm thường là người cẩn thận, thu nhập ổn định (self-selection). Phải khớp theo: thu nhập, tuổi, nghề nghiệp ổn định, lịch sử tín dụng CIC, số khoản vay, mức vay.', 'Raw comparison: overdue rate 6.2% among insured vs 9.5% among uninsured → "protection cuts 3.3 pp". But insured borrowers tend to be careful and stable earners (self-selection). We must match on: income, age, job stability, CIC credit history, number of loans, loan size.'),
      T('Các bước: (1) Hồi quy logistic: W ~ thu nhập + tuổi + nghề + CIC + số khoản vay → điểm xu hướng ê(X) cho từng khách. (2) Với mỗi khách có bảo hiểm, tìm khách không bảo hiểm có ê gần nhất (1:1 không thay lại, caliper 0,02). (3) So sánh kết quả trên cặp đã khớp. (4) Kiểm tra cân bằng: sau khớp, SMD (chênh chuẩn hóa) của mọi biến < 0,1.', 'Steps: (1) Logistic regression: W ~ income + age + job + CIC + n_loans → propensity ê(X) for each customer. (2) For each insured customer, find the uninsured customer with the nearest ê (1:1 without replacement, caliper 0.02). (3) Compare outcomes on matched pairs. (4) Check balance: after matching, the standardised mean difference (SMD) of every variable < 0.1.'),
      T('Mô phỏng: kéo ngưỡng caliper (độ chặt khi khớp). Bấm "So sánh thô" → 3,3 điểm. Bấm "Khớp điểm xu hướng" → hiệu ứng thật gần −2,0 điểm. Nhìn biểu đồ chồng lấn: nhóm có/không bảo hiểm phải phủ lên nhau; nếu có dải điểm xu hướng gần 1 mà chỉ có nhóm mua — không có đối thủ để so sánh (không đủ chồng lấn).', 'Simulation: drag the caliper (match tightness). Click "Raw comparison" → 3.3 pp. Click "Propensity matching" → near the true effect of −2.0 pp. Look at the overlap chart: the treated and untreated curves must cover each other; if some range near 1 only has insured customers, there is no one to compare (poor overlap).'),
      T('Ưu nhược điểm: đơn giản, dễ giải thích với ban giám đốc; phù hợp dữ liệu trung bình. Nhược: không khử được biến gây nhiễu CHƯA quan sát (ví dụ: khách mua bảo hiểm cũng là người hay đọc kỹ hợp đồng); khớp làm mất dữ liệu (vứt các khách không có cặp); kém hiệu quả với nhiều biến. Khi đó chuyển sang double ML (6.4) dùng được toàn bộ dữ liệu và mô hình ML linh hoạt.', 'Pros and cons: simple and easy to explain to the board; works on moderate data. Cons: cannot remove UNOBSERVED confounders (e.g. insured customers may read contracts carefully); matching discards data (unmatched customers are dropped); less efficient with many variables. Then move to double ML (6.4), which uses all data and flexible ML models.')
    ],
    quiz: [
      { q: T('Điều kiện bắt buộc để khớp là:', 'The mandatory condition for matching is:'),
        o: [T('Chồng lấn (overlap)', 'Overlap'), T('Mẫu lớn hơn 1 triệu', 'Over 1 million records'), T('Biến đều liên tục', 'All continuous variables')], a: 0 },
      { q: T('Sau khớp, SMD mọi biến nên:', 'After matching, SMD of all variables should be:'),
        o: [T('Dưới 0,1', 'Below 0.1'), T('Trên 0,5', 'Above 0.5'), T('Bằng 1', 'Equal to 1')], a: 0 },
      { q: T('Khớp KHÔNG khử được:', 'Matching does NOT remove:'),
        o: [T('Biến gây nhiễu chưa quan sát', 'Unobserved confounders'), T('Ảnh hưởng của thu nhập', 'The effect of income'), T('Thiên lệch tuổi', 'Age bias')], a: 0 }
    ]
  },
  {
    id: '6.4', unit: 6, minutes: 10,
    title: T('Double Machine Learning: Robinson trừ phần gây nhiễu', 'Double Machine Learning: Robinson residualisation'),
    goal: T('Ước lượng hiệu ứng nhân quả với mô hình ML linh hoạt mà không bị thiên lệch.', 'Estimate causal effects with flexible ML models without bias.'),
    key: T('Ý tưởng của Robinson (1988) / Chernozhukov và cộng sự (2018): Y = θ·W + g(X) + ε, W = m(X) + v. Bước 1: huấn luyện ML dự đoán Y từ X (bỏ W) và dự đoán W từ X; Bước 2: lấy phần dư Ỹ = Y − ĝ(X), W̃ = W − m̂(X); Bước 3: θ = Ỹ·W̃ / W̃². Chia chéo dữ liệu (cross-fitting) để tránh overfit của ML làm méo θ.', 'The idea of Robinson (1988) / Chernozhukov et al. (2018): Y = θ·W + g(X) + ε, W = m(X) + v. Step 1: train ML to predict Y from X (excluding W) and to predict W from X; Step 2: residualise Ỹ = Y − ĝ(X), W̃ = W − m̂(X); Step 3: θ = Ỹ·W̃ / W̃². Use cross-fitting so ML overfitting does not distort θ.'),
    steps: [
      T('Ví dụ: hiệu ứng của "có khoản vay tín chấp" lên "chi tiêu tiêu dùng tháng sau" của khách ngân hàng. So sánh thô: khách vay chi tiêu nhiều hơn 4 triệu. Nhưng khách vay thường là người thu nhập cao, trẻ, ở thành phố — các biến X cũng quyết định chi tiêu. Hồi quy tuyến tính "Y ~ W + X" chỉ đúng nếu quan hệ phi tuyến tính giữa X và Y không tồn tại — ở đây thu nhập và tuổi có quan hệ phi tuyến rõ.', 'Example: the effect of "having a consumer loan" on "next-month spending" of bank customers. Raw comparison: borrowers spend 4 million more. But borrowers are often higher-income, younger, urban — the X variables also drive spending. Linear regression "Y ~ W + X" is right only if X→Y relations are linear — here income and age have clear non-linear effects.'),
      T('Phương trình: Chi tiêu = θ × Vay + g(Thu nhập, tuổi, nghề, lịch sử chi tiêu, thành phố) + ε. g() phi tuyến — dùng Random Forest hoặc Gradient Boosting ước lượng. Điểm mạnh: θ đo hiệu ứng "do(vay)" vì phần chung của X với W đã bị trừ đi ở cả hai phía ("double").', 'Equation: Spending = θ × Loan + g(Income, age, job, spending history, city) + ε. g() is non-linear — estimate with Random Forest or Gradient Boosting. Strength: θ measures the "do(loan)" effect because the part of X shared with W is subtracted on both sides ("double").'),
      T('Mô phỏng: chọn "Hồi quy tuyến tính" hay "Double ML". Kéo độ phi tuyến của quan hệ thu nhập–chi tiêu. Khi phi tuyến thấp, hai phương pháp gần nhau; khi phi tuyến cao, hồi quy tuyến tính cho θ bị lệch (ví dụ 4,3 triệu thay vì 2,0 triệu thật), Double ML vẫn giữ gần θ = 2,0 triệu. Khoảng tin cậy 95% được tính bằng cross-fitting 5 lần.', 'Simulation: choose "Linear regression" or "Double ML". Drag the non-linearity of the income–spending relation. With low non-linearity the two agree; with high non-linearity linear regression is biased (e.g. 4.3 million instead of the true 2.0 million), while Double ML stays close to θ = 2.0 million. The 95% CI comes from 5-fold cross-fitting.'),
      T('Bốn giả định không thể bỏ: (1) Không có biến gây nhiễu chưa quan sát (unconfoundedness). (2) Chồng lấn. (3) Mô hình ML của g và m hội tụ đủ nhanh (n^{−1/4}) — thường đạt. (4) Ổn định (stability/SUTVA). Sai giả định (1) → IV (Klais) hoặc thí nghiệm. Chia chéo giúp vượt "regularisation bias": nếu dùng cùng dữ liệu để fit g rồi lấy dư, θ bị kéo về 0 (Belloni, Chernozhukov, Hansen 2014).', 'Four cannot-skip assumptions: (1) No unobserved confounders (unconfoundedness). (2) Overlap. (3) The ML models for g and m converge fast enough (n^{−1/4}) — usually achieved. (4) Consistency (SUTVA). If (1) fails → IV (Klais) or a trial. Cross-fitting avoids "regularisation bias": fitting g and taking residuals on the same data shrinks θ toward 0 (Belloni, Chernozhukov, Hansen 2014).'),
      T('Công cụ Python: EconML (DoubleML / CausalForestDML, của Microsoft), DoubleML package (DoubleML / DoubleMLPLR, Chernozhukov và Bach), scikit-learn cho các mô hình phụ. Xem notebook Colab Chương 6: DML với Gradient Boosting cho ví dụ vay–chi tiêu, kèm chẩn đoán chồng lấn, calibration (BLP) và tầm quan trọng biến.', 'Python tools: EconML (DoubleML / CausalForestDML, from Microsoft), the DoubleML package (DoubleML / DoubleMLPLR by Chernozhukov and Bach), scikit-learn for nuisance models. See the Chapter 6 Colab notebook: DML with Gradient Boosting on the loan–spending example, with overlap, calibration (BLP) and variable importance diagnostics.')
    ],
    quiz: [
      { q: T('Phần dư trong DML là:', 'In DML the residuals are:'),
        o: [T('Y − ĝ(X) và W − m̂(X)', 'Y − ĝ(X) and W − m̂(X)'), T('Y − W', 'Y − W'), T('Chỉ phần dư của Y', 'Only the Y residual')], a: 0 },
      { q: T('Cross-fitting để tránh:', 'Cross-fitting avoids:'),
        o: [T('Thiên lệch do overfit', 'Overfitting bias'), T('Mất dữ liệu', 'Data loss'), T('Chi phí tính toán', 'Compute cost')], a: 0 },
      { q: T('DML yêu cầu:', 'DML requires:'),
        o: [T('Không có biến gây nhiễu chưa quan sát', 'No unobserved confounders'), T('W tuyến tính', 'W is linear'), T('Không có thử nghiệm', 'No trials ever')], a: 0 }
    ]
  },
  {
    id: '6.5', unit: 6, minutes: 10,
    title: T('Causal Forest: hiệu ứng khác nhau giữa các khách hàng', 'Causal Forest: different effects for different customers'),
    goal: T('Ước lượng hiệu ứng trung bình (ATE) VÀ hiệu ứng riêng từng người (CATE).', 'Estimate the average effect (ATE) AND individual effects (CATE).'),
    key: T('Câu hỏi kinh doanh đúng là "chương trình có hiệu quả KHÔNG?" và "hiệu quả VỚI AI nhất?". Causal Forest (Wager & Athey 2018; Athey, Tibshirani, Wager 2019) xây rừng ngẫu nhiên chia nhóm khách sao cho hiệu ứng khác nhau giữa nhóm; dùng mẫu "honest" (một nửa mẫu để chọn cách chia, nửa còn lại để tính hiệu ứng) để có khoảng tin cậy hợp lệ.', 'The right business questions are "does the program work?" and "for WHOM does it work best?". Causal Forest (Wager & Athey 2018; Athey, Tibshirani, Wager 2019) grows random forests that split customers into groups where effects differ; "honest" splitting (half the sample to choose splits, the other half to estimate effects) gives valid confidence intervals.'),
    steps: [
      T('Ví dụ: chương trình khuyến mãi thẻ tín dụng — tặng 200.000đ hoàn tiền khi đạt chi tiêu 2 triệu trong 30 ngày. Khách được chọn vào chương trình theo lịch sử chi tiêu. Kết quả: hiệu ứng trung bình +0,9 triệu chi tiêu tăng thêm/khách — nhưng có thể rất khác nhau: nhóm sinh viên tăng nhiều, nhóm khách doanh nghiệp hầu như không đổi.', 'Example: a credit-card promo — 200,000 VND cashback if you spend 2 million within 30 days. Customers are enrolled by spending history. Result: average effect +0.9 million extra spending per customer — but it may vary widely: students respond strongly, corporate customers hardly at all.'),
      T('Vì sao hồi quy tương tác (W × X) kém? Với 20 biến, có hàng trăm biến tương tác; tự chọn tương tác nào thì dễ overfit và "bịa" ra nhóm có hiệu ứng cao không thật. Causal Forest tự tìm các tương tác quan trọng nhất bằng dữ liệu, kèm kiểm định.', 'Why is interaction regression (W × X) weak? With 20 variables there are hundreds of interactions; hand-picking them overfits and "invents" high-effect groups that are not real. Causal Forest finds the most important interactions from data, with tests.'),
      T('Mô phỏng: kéo "Số cây" (độ ổn định). Hiệu ứng thật thay đổi theo "số giao dịch 30 ngày": khách ít giao dịch có hiệu ứng lớn (họ cần khích lệ để bắt đầu dùng thẻ), khách nhiều giao dịch có hiệu ứng nhỏ. Cây nhân quả bắt được quan hệ bậc thang này; hồi quy tuyến tính tương tác thì không.', 'Simulation: drag "Number of trees" (stability). The true effect varies with "transactions in 30 days": low-activity customers have large effects (they need a push to start using the card), high-activity customers have small ones. The causal forest captures this step-shaped relation; linear interaction regression does not.'),
      T('Ba chẩn đoán bắt buộc (theo skill Causal Random Forest): (1) Chồng lấn — biểu đồ điểm xu hướng hai nhóm. (2) Calibration BLP: hồi quy điểm DR (doubly-robust) lên ATE và (CATE − ATE): hệ số trung bình ≈ 1 nghĩa là ATE đúng; hệ số khác biệt có ý nghĩa → có dị biệt thật. (3) Tầm quan trọng biến: nếu biến nhiễu đứng đầu → nghi ngờ dị biệt giả.', 'Three mandatory diagnostics (from the Causal Random Forest skill): (1) Overlap — propensity histograms of both groups. (2) BLP calibration: regress doubly-robust scores on ATE and (CATE − ATE): mean coefficient ≈ 1 means ATE is right; a significant differential coefficient → real heterogeneity. (3) Variable importance: if a noise variable ranks top → suspect spurious heterogeneity.'),
      T('Kiểm tra ngoài mẫu: chia khách thành 80% để xây mô hình, 20% để kiểm tra: chọn 20% khách có CATE cao nhất — trên tập kiểm tra họ có thật tăng nhiều hơn không? Gain in-sample thường phóng đại. Xem notebook Colab: CausalForestDML của EconML với n_estimators = 1000, honest = True, cv = 5, kèm biểu đồ CATE theo thu nhập và kiểm tra targeting ngoài mẫu.', 'Out-of-sample check: split 80% to build the model, 20% to test: pick the top 20% customers by CATE — do they really gain more on the test set? In-sample gains are usually exaggerated. See the Colab notebook: EconML CausalForestDML with n_estimators = 1000, honest = True, cv = 5, with CATE vs income plots and out-of-sample targeting checks.')
    ],
    quiz: [
      { q: T('CATE là:', 'CATE is:'),
        o: [T('Hiệu ứng riêng từng người/khách', 'The individual treatment effect'), T('Hiệu ứng trung bình', 'The average effect'), T('Hệ số hồi quy', 'A regression coefficient')], a: 0 },
      { q: T('Trong BLP, hệ số "khác biệt" có ý nghĩa nghĩa là:', 'In BLP, a significant "differential" coefficient means:'),
        o: [T('Có dị biệt hiệu ứng thật', 'Real effect heterogeneity'), T('ATE sai', 'ATE is wrong'), T('Không chồng lấn', 'No overlap')], a: 0 },
      { q: T('Vì sao cần mẫu "honest"?', 'Why "honest" samples?'),
        o: [T('Để khoảng tin cậy hợp lệ', 'For valid confidence intervals'), T('Để nhanh hơn', 'For speed'), T('Để bỏ biến', 'To drop variables')], a: 0 }
    ]
  },
  {
    id: '6.6', unit: 6, minutes: 10,
    title: T('Thực tế: uplift modeling cho ví điện tử và 100 chiến lược', 'Case study: uplift modelling for an e-wallet — and 100 strategies'),
    goal: T('Chọn "ai nên tấn công" theo hiệu ứng tăng thêm, không theo khả năng cao.', 'Choose "whom to target" by incremental effect, not by high likelihood.'),
    key: T('Mô hình dự đoán "khách nào sẽ chuyển đổi" chọn nhầm: nhiều khách vốn đã chuyển đổi dù không có chương trình (sure things). Uplift model dự đoán "chuyển đổi TĂNG THÊM do chương trình" = P(chuyển đổi | được tấn công) − P(chuyển đổi | không tấn công). Bốn nhóm: nhạy cảm (persuadable), chắc chắn (sure thing), bất khả (lost cause), ngược (sleeping dog — tấn công làm giảm).', 'A model predicting "who will convert" targets wrongly: many customers would convert anyway without the program (sure things). An uplift model predicts "the INCREMENTAL conversion caused by the program" = P(convert | targeted) − P(convert | not targeted). Four segments: persuadables, sure things, lost causes, sleeping dogs (targeting hurts).'),
    steps: [
      T('Ví dụ: ví điện tử VN có 2 triệu người dùng không hoạt động 30 ngày. Chương trình: hoàn tiền 20.000đ cho hóa đơn điện/nước đầu tiên sau kích hoạt lại. Chi phí mỗi voucher 20.000đ + chi phí tin nhắn 200đ. Doanh thu kỳ vọng mỗi khách kích hoạt lại trong 3 tháng: 250.000đ (hoa hồng + phí giao dịch).', 'Example: a Vietnamese e-wallet has 2 million users inactive for 30 days. Program: 20,000 VND cashback on the first electricity/water bill after reactivation. Each voucher costs 20,000 VND plus a 200 VND SMS. Expected revenue per reactivated user over 3 months: 250,000 VND (fees and commissions).'),
      T('Cách 1 (dự đoán chuyển đổi): tấn công 10% khách có xác suất kích hoạt cao nhất. Nhóm này phần lớn là "sure things" — họ sẽ kích hoạt dù có hay không voucher. Tiền voucher là lãng phí, doanh thu tăng thêm ít. Mô phỏng: bấm "Mô hình chuyển đổi" → ROI thấp.', 'Way 1 (conversion model): target the 10% with the highest reactivation probability. Most are "sure things" — they would reactivate with or without the voucher. Vouchers are wasted; incremental revenue is small. Simulation: click "Conversion model" → low ROI.'),
      T('Cách 2 (uplift): dựa trên thử nghiệm 2 nhóm ngẫu nhiên 10% khách (một nửa nhận voucher, một nửa không) → hai mô hình (T-learner) dự đoán kích hoạt trong có/không tấn công, uplift = chênh lệch. Tấn công 10% khách có uplift cao nhất → phần lớn là "persuadables". Mô phỏng: bấm "Uplift model" → ROI cao hơn hẳn.', 'Way 2 (uplift): based on a 2-arm randomised trial on 10% of users (half get the voucher, half do not) → two models (T-learner) predict reactivation with and without targeting, uplift = the difference. Target the 10% with the highest uplift → mostly "persuadables". Simulation: click "Uplift model" → much higher ROI.'),
      T('Mô phỏng hiển thị 4 nhóm: kéo thanh "Tỷ lệ nhạy cảm" — phần nhạy cảm tăng thì uplift thắng đậm hơn; kéo "Tỷ lệ ngược (sleeping dog)" — tấn công nhóm này làm giảm kích hoạt (ví dụ tin nhắn marketing quá nhiều gây khó chịu, khách chặn app).', 'The simulation shows the four segments: drag "Share persuadable" — more persuadables make uplift win bigger; drag "Share sleeping dogs" — targeting them reduces reactivation (e.g. too many marketing messages annoy customers, who mute the app).'),
      T('Cẩn thận: (1) Uplift cần dữ liệu THỬ NGHIỆM (có nhóm đối chứng) — với dữ liệu quan sát dùng DML/Causal Forest (6.4–6.5). (2) Kiểm tra ngoài mẫu: gain trên tập hold-out. (3) Voucher và marketing tin nhắn phải tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026, thay Nghị định 13/2023) và Nghị định 91/2020 về tin nhắn quảng cáo (phải có đồng ý nhận tin quảng cáo). (4) Đạo đức: tấn công nhóm "ngược" là tự hại mình, tấn công nhóm "chắc chắn" là lãng phí — nhưng không phân biệt đối xử với nhóm "bất khả".', 'Cautions: (1) Uplift needs TRIAL data (a control group) — with observational data use DML/Causal Forest (6.4–6.5). (2) Out-of-sample check: gains on a hold-out set. (3) Vouchers and marketing SMS must comply with the Personal Data Protection Law 91/2025/QH15 (effective 01/01/2026, replacing Decree 13/2023) and Decree 91/2020 on advertising messages (opt-in consent required). (4) Ethics: targeting sleeping dogs hurts you, targeting sure things wastes money — but do not discriminate against lost causes.')
    ],
    quiz: [
      { q: T('Uplift = ', 'Uplift = '),
        o: [T('P(convert | target) − P(convert | không target)', 'P(convert | target) − P(convert | not target)'), T('P(convert | target)', 'P(convert | target)'), T('Chi phí − doanh thu', 'Cost − revenue')], a: 0 },
      { q: T('Nhóm "sure things" nên:', '"Sure things" should be:'),
        o: [T('Không cần tấn công', 'Not be targeted'), T('Tấn công mạnh nhất', 'Targeted the most'), T('Tấn công bằng tin nhắn', 'Targeted by SMS')], a: 0 },
      { q: T('Uplift model cần dữ liệu:', 'An uplift model needs data from:'),
        o: [T('Thử nghiệm có nhóm đối chứng', 'A trial with a control group'), T('Chỉ nhóm được tấn công', 'Only the treated group'), T('Chỉ dữ liệu mạng xã hội', 'Social media only')], a: 0 }
    ]
  },
  // ───────────── UNIT 7 ─────────────
  {
    id: '7.1', unit: 7, minutes: 9,
    title: T('Vì sao cần Deep Learning? Mạng nơ-ron từ một nơ-ron', 'Why deep learning? Neural networks from one neuron'),
    goal: T('Hiểu nơ-ron nhân tạo, hàm kích hoạt và vì sao nhiều lớp học được quan hệ phi tuyến.', 'Understand an artificial neuron, activations and why many layers learn non-linear relations.'),
    key: T('Một nơ-ron: đầu ra = kích hoạt(b + Σ wᵢxᵢ). Kích hoạt phi tuyến (ReLU, tanh) là thứ giúp mạng nhiều lớp "uốn" được đường ranh giới mà hồi quy logistic không làm được. Backpropagation = quy tắc chuỗi của đạo hàm: mỗi trọng số biết mình đóng góp bao nhiêu vào sai số và chỉnh theo hướng đó.', 'A neuron: output = activation(b + Σ wᵢxᵢ). A non-linear activation (ReLU, tanh) is what lets a multi-layer network "bend" the decision boundary that logistic regression cannot. Backpropagation = the chain rule: every weight learns how much it contributed to the error and moves in that direction.'),
    steps: [
      T('Ví dụ: ngân hàng chấm điểm tín dụng với 8 đặc điểm (thu nhập, tuổi, số thẻ, tỷ lệ sử dụng hạn mức, trễ hạn 12 tháng, nghề, thành phố, số khoản vay). Hồi quy logistic (Chương 3) vẽ MỘT mặt phẳng. Nhưng rủi ro vỡ nợ có "vùng": thu nhập trung bình 15–25 triệu mà tỷ lệ sử dụng hạn mức > 90% là vùng nguy hiểm — logistic khó bắt nếu ta không tự tạo biến tương tác.', 'Example: a bank scores credit on 8 features (income, age, number of cards, credit utilisation, 12-month delinquency, job, city, number of loans). Logistic regression (Chapter 3) draws ONE plane. But default risk has "zones": income 15–25 million with >90% utilisation is a danger zone — logistic struggles unless we hand-craft interactions.'),
      T('Mạng MLP 2 lớp ẩn (8 → 16 → 8 → 1) với ReLU: mỗi nơ-ron lớp ẩn học một "khúc" ranh giới; 16 nơ-ron ghép lại thành ranh giới cong. Không cần tự tạo biến tương tác. Hàm mất mát: cross-entropy nhị phân L = −[y·log p + (1−y)·log(1−p)].', 'A 2-hidden-layer MLP (8 → 16 → 8 → 1) with ReLU: each hidden neuron learns one "piece" of the boundary; 16 neurons combine into a curved boundary. No manual interactions needed. Loss: binary cross-entropy L = −[y·log p + (1−y)·log(1−p)].'),
      T('Mô phỏng: 1.000 hồ sơ mô phỏng. Mạng nhỏ huấn luyện NGAY trong trình duyệt (PyTorch không cần thiết — quy tắc chuỗi viết tay). Chọn "Logistic" hay "MLP", kéo số nơ-ron ẩn: xem đường ranh giới (logistic = thẳng; MLP nhiều nơ-ron = cong theo vùng rủi ro) và loss giảm theo epoch. Kéo tốc độ học: quá lớn → loss dao động, không giảm.', 'Simulation: 1,000 simulated files. A small network trains RIGHT IN THE BROWSER (no PyTorch needed — chain rule written by hand). Choose "Logistic" or "MLP", drag hidden units: see the decision boundary (logistic = straight; MLP with more units = curved along the risk zone) and the loss falling per epoch. Drag the learning rate: too large → loss oscillates and never falls.'),
      T('Quy tắc chuẩn bị dữ liệu (bắt buộc): chuẩn hóa đầu vào (Z-score), chia train/validation/test (có stratify), cố định seed, theo dõi loss validation (không phải train) để biết khi nào dừng. Python (PyTorch): model = nn.Sequential(nn.Linear(8,16), nn.ReLU(), nn.Linear(16,8), nn.ReLU(), nn.Linear(8,1), nn.Sigmoid()); optimizer = torch.optim.Adam(model.parameters(), lr=1e-3); loss_fn = nn.BCELoss().', 'Mandatory preparation: standardise inputs (Z-score), split train/validation/test (stratified), fix seeds, watch validation loss (not train) to decide when to stop. Python (PyTorch): model = nn.Sequential(nn.Linear(8,16), nn.ReLU(), nn.Linear(16,8), nn.ReLU(), nn.Linear(8,1), nn.Sigmoid()); optimizer = torch.optim.Adam(model.parameters(), lr=1e-3); loss_fn = nn.BCELoss().'),
      T('Khi nào deep learning KHÔNG đáng dùng? Dữ liệu dạng bảng vài chục nghìn dòng, biến đã chọn lọc tốt: XGBoost/Gradient Boosting (Chương 4) thường bằng hoặc hơn mạng nơ-ron mà huấn luyện nhanh hơn, dễ giải thích hơn (SHAP). Deep learning tỏa sáng khi có dữ liệu phi cấu trúc (ảnh nến 7.4, văn bản 7.5), chuỗi dài (7.3) hoặc rất nhiều mẫu (triệu hồ sơ).', 'When is deep learning NOT worth it? Tabular data with tens of thousands of rows and well-chosen features: XGBoost/Gradient Boosting (Chapter 4) often matches or beats neural nets, trains faster and is easier to explain (SHAP). Deep learning shines with unstructured data (candlestick images 7.4, text 7.5), long sequences (7.3) or huge samples (millions of records).')
    ],
    quiz: [
      { q: T('Hàm kích hoạt phi tuyến giúp:', 'A non-linear activation lets the network:'),
        o: [T('Học ranh giới cong', 'Learn curved boundaries'), T('Huấn luyện nhanh hơn', 'Train faster'), T('Bỏ chuẩn hóa', 'Skip standardisation')], a: 0 },
      { q: T('Backpropagation là:', 'Backpropagation is:'),
        o: [T('Quy tắc chuỗi để tính đạo hàm', 'The chain rule to compute gradients'), T('Một kiểu thử-ngẫu-nhiên', 'Random search'), T('Một hàm kích hoạt', 'An activation function')], a: 0 },
      { q: T('Dữ liệu dạng bảng vừa phải, nên ưu tiên:', 'Moderate tabular data — prefer:'),
        o: [T('Gradient Boosting', 'Gradient Boosting'), T('Mạng 100 lớp', 'A 100-layer net'), T('Bỏ chia test', 'Drop the test split')], a: 0 }
    ]
  },
  {
    id: '7.2', unit: 7, minutes: 9,
    title: T('Huấn luyện thực chiến: learning rate, dropout, early stopping', 'Training in practice: learning rate, dropout, early stopping'),
    goal: T('Huấn luyện mạng nơ-ron mà không rơi vào hai cái bẫy phổ biến nhất.', 'Train neural networks without falling into the two most common traps.'),
    key: T('Bẫy 1: learning rate sai — quá lớn thì loss nhảy loạn/NaN, quá nhỏ thì học mãi không xong. Bẫy 2: overfit — loss train giảm đều nhưng loss validation tăng. Bốn vũ khí: dropout (tắt ngẫu nhiên nơ-ron), early stopping (dừng ở điểm validation tốt nhất), weight decay (phạt trọng số lớn) và batch norm (ổn định phân phối giữa các lớp).', 'Trap 1: wrong learning rate — too large makes loss jump/NaN, too small never converges. Trap 2: overfitting — train loss keeps falling while validation loss rises. Four weapons: dropout (randomly switch neurons off), early stopping (stop at the best validation point), weight decay (penalise large weights) and batch norm (stabilise layer distributions).'),
    steps: [
      T('Ví dụ: ngân hàng số TP.HCM dự báo rời bỏ 60 ngày tới từ 15 đặc điểm hành vi app (số lần mở app, số giao dịch, khoản thanh toán, giờ sử dụng...). 120.000 khách, 8% rời bỏ. Mạng MLP 15 → 64 → 32 → 1.', 'Example: a digital bank in Ho Chi Minh City predicts 60-day churn from 15 app-behaviour features (app opens, transactions, bill payments, usage hours...). 120,000 customers, 8% churn. MLP 15 → 64 → 32 → 1.'),
      T('Learning rate: kéo slider (1e-4 → 1). lr = 0,001 (Adam) là điểm khởi đầu chuẩn. lr = 0,1 → loss nhảy lên xuống; lr = 1 → loss tăng hoặc NaN. Kỹ thuật nâng cao: warm-up (tăng dần lr trong vài epoch đầu), cosine decay (giảm dần về cuối), OneCycle.', 'Learning rate: drag the slider (1e-4 → 1). lr = 0.001 (Adam) is the standard start. lr = 0.1 → loss bounces; lr = 1 → loss rises or NaN. Advanced: warm-up (ramp lr up in early epochs), cosine decay (shrink towards the end), OneCycle.'),
      T('Mô phỏng: kéo dropout 0 → 0,8 và số epoch. Xem hai đường loss train (xanh) và validation (cam). Dropout 0,3–0,5 giữ khoảng cách giữa hai đường nhỏ nhất. Bấm "Bật early stopping": đánh dấu epoch validation thấp nhất — đó là mô hình được lưu, không phải epoch cuối.', 'Simulation: drag dropout 0 → 0.8 and the number of epochs. Watch the train loss (blue) and validation loss (orange). Dropout 0.3–0.5 keeps the gap smallest. Click "Enable early stopping": mark the lowest-validation epoch — that model is saved, not the last epoch.'),
      T('Mất cân bằng lớp: 8% churn. Dùng BCE với pos_weight = (1−p)/p ≈ 11,5 hoặc focal loss. Với phí: một khách churn mất 150.000đ/năm; một voucher giữ chân tốn 20.000đ. Ngưỡng quyết định chọn theo chi phí, không phải 0,5 (ôn lại Chương 3).', 'Class imbalance: 8% churn. Use BCE with pos_weight = (1−p)/p ≈ 11.5 or focal loss. With costs: a churned customer costs 150,000 VND/year; a retention voucher 20,000 VND. Pick the decision threshold by cost, not 0.5 (revisit Chapter 3).'),
      T('Quy trình chuẩn trong PyTorch: vòng lặp epoch { train one epoch → evaluate on validation → if val_loss < best: save; else: patience −1 } — dừng khi patience = 0. Ghi lại: thời gian, seed, số epoch, lr, dropout. Không ghi lại → không tái lập được → không thể báo cáo hội đồng/ngân hàng.', 'Standard PyTorch loop: for each epoch { train one epoch → evaluate on validation → if val_loss < best: save; else: patience −1 } — stop when patience = 0. Log: time, seed, epochs, lr, dropout. No log → not reproducible → cannot report to a committee or bank.')
    ],
    quiz: [
      { q: T('Learning rate quá lớn gây ra:', 'Too large a learning rate causes:'),
        o: [T('Loss dao động hoặc phân kỳ', 'Loss to oscillate or diverge'), T('Học nhanh hơn vô hạn', 'Infinitely faster learning'), T('Không ảnh hưởng', 'No effect')], a: 0 },
      { q: T('Dấu hiệu overfit là:', 'A sign of overfitting is:'),
        o: [T('Loss validation tăng trong khi train giảm', 'Validation loss rising while train falls'), T('Loss train = loss validation = 0', 'Train = val loss = 0'), T('lr = 1', 'lr = 1')], a: 0 },
      { q: T('Early stopping lưu mô hình ở:', 'Early stopping saves the model at:'),
        o: [T('Epoch validation tốt nhất', 'The best-validation epoch'), T('Epoch cuối cùng', 'The last epoch'), T('Epoch đầu tiên', 'The first epoch')], a: 0 }
    ]
  },
  {
    id: '7.3', unit: 7, minutes: 14,
    title: T('LSTM và GRU: dự báo tỷ giá USD/VND và VN-Index', 'LSTM and GRU: forecasting USD/VND and VN-Index'),
    goal: T('Xây mạng hồi quy thật sự cho chuỗi thời gian, đánh giá trung thực bằng walk-forward, Diebold–Mariano và mốc naive — trên dữ liệu thật từ 2015.', 'Build a real recurrent network for time series and evaluate it honestly with walk-forward, Diebold–Mariano and naive baselines — on real data since 2015.'),
    key: T('LSTM (Hochreiter & Schmidhuber, 1997) và GRU (Cho và cộng sự, 2014) giải quyết bài toán "trí nhớ ngắn" của RNN thường: cổng quên (forget gate) quyết định bỏ gì, cổng vào (input gate) nhận gì, cổng ra (output gate) đưa ra gì. GRU gộp thành cổng cập nhật và cổng đặt lại — ít tham số hơn khoảng 25%. Nhưng nhớ rằng: mạng chỉ "đoán" được phần CÓ NHỚ của thị trường (Chương 5). Mục tiêu bài này không phải "đánh bại thị trường", mà là biết mạng LSTM/GRU làm được gì, không làm được gì — một cách trung thực.', 'LSTM (Hochreiter & Schmidhuber, 1997) and GRU (Cho et al., 2014) solve the "short memory" problem of plain RNNs: the forget gate decides what to drop, the input gate what to take in, the output gate what to emit. GRU merges them into update and reset gates — about 25% fewer parameters. But remember: the network can only "read" the part of the market that HAS memory (Chapter 5). The goal of this lesson is not to "beat the market" but to learn honestly what LSTM/GRU can and cannot do.'),
    steps: [
      T('Dữ liệu thật (notebook Colab): tỷ giá trung tâm/liên ngân hàng USD/VND hằng ngày 2015–2026 (3.100+ phiên, nguồn Yahoo Finance, mã USDVND=X) và chỉ số chứng khoán: VN-Index (HOSE). VN-Index không có sẵn trên Yahoo Finance, nên notebook dùng quỹ ETF E1VFVN30 (theo dõi rổ VN30) làm "chỉ số thay thế" — ghi rõ điều này. Mọi dữ liệu được lưu cache để tái lập; nếu không tải được, notebook dùng dữ liệu mô phỏng có seed cố định.', 'Real data (Colab notebook): daily USD/VND interbank/central rate 2015–2026 (3,100+ sessions, Yahoo Finance ticker USDVND=X) and a Vietnamese equity index: VN-Index (HOSE). VN-Index is not on Yahoo Finance, so the notebook uses the VN30-tracking ETF E1VFVN30 as a "proxy index" — clearly stated. All data is cached for reproducibility; if download fails, a seeded synthetic series is used.'),
      T('Bước 1 — nhìn dữ liệu trước. Tỷ giá USD/VND tăng từ khoảng 21.900 (2015) lên trên 26.000 (2025–2026); cú sốc tháng 10/2022 khi NHNN nới biên độ ±5% hiện rõ. Giá KHÔNG dừng (Chương 5). Vì vậy ta dự báo LỢI SUẤT log rₜ = log(Pₜ/Pₜ₋₁): trung bình ~0, phương sai ổn định hơn. Một mạng học dự báo giá mức từ đầu chuỗi chỉ "đoán" giá hôm qua — R² trên giá rất cao (0,99) nhưng vô nghĩa.', 'Step 1 — look before modelling. USD/VND rose from about 21,900 (2015) to above 26,000 (2025–26); the October 2022 band widening (±5%) stands out. Prices are NOT stationary (Chapter 5). So we forecast log returns rₜ = log(Pₜ/Pₜ₋₁): mean ~0, more stable variance. A network trained to predict the price level from the start just "predicts yesterday" — price-level R² is huge (0.99) yet meaningless.'),
      T('Bước 2 — thiết kế đầu vào. Cửa sổ L = 20 ngày (khoảng một tháng giao dịch): xₜ = [rₜ₋₁₉, ..., rₜ₋₁] (chuẩn hóa bằng mean/std của TẬP TRAIN), nhãn yₜ = rₜ. Kiến trúc: Input(20,1) → LSTM(32) → Dropout(0,2) → Dense(1). GRU thay LSTM: GRU(32) → Dropout(0,2) → Dense(1). Mất mát HuberLoss(δ = 1) — bền với ngày có cú sốc lớn (như 10/2022) hơn MSE. Optimizer Adam lr = 1e-3, batch 64, tối đa 100 epoch, early stopping patience 10 trên tập validation.', 'Step 2 — design the input. Window L = 20 days (about one trading month): xₜ = [rₜ₋₁₉, ..., rₜ₋₁] (standardised with TRAIN mean/std), label yₜ = rₜ. Architecture: Input(20,1) → LSTM(32) → Dropout(0.2) → Dense(1). GRU variant: GRU(32) → Dropout(0.2) → Dense(1). Loss HuberLoss(δ = 1) — more robust to shock days (like Oct 2022) than MSE. Optimizer Adam lr = 1e-3, batch 64, max 100 epochs, early stopping patience 10 on validation.'),
      T('Bước 3 — chia dữ liệu walk-forward (Chương 5). USD/VND: train 2015–2022, test 2023–01/2026. ETF VN30: 70% đầu train, 30% sau test. KHÔNG xáo trộn. Chuẩn hóa chỉ bằng thống kê tập train. Dự báo 1 bước; nếu muốn 5 ngày tới → dự báo đệ quy và thừa nhận lỗi tích lũy.', 'Step 3 — walk-forward split (Chapter 5). USD/VND: train 2015–2022, test 2023–01/2026. VN30 ETF: first 70% train, last 30% test. NO shuffling. Standardise only with train statistics. One-step forecasts; for 5-day horizons → recursive forecasts and acknowledge error accumulation.'),
      T('Bước 4 — mốc so sánh bắt buộc. Naive: r̂ₜ = 0 (giá mai = giá hôm nay). ARIMA(1,1,1) trên giá log (statsmodels) → lợi suất dự báo. MLP (20 → 64 → 32 → 1). Rồi mới đến LSTM, GRU. Chỉ số: MAE, RMSE của lợi suất (điểm phần trăm), R², độ chính xác chiều (dấu), sai số giá quy đổi (đồng).', 'Step 4 — mandatory baselines. Naive: r̂ₜ = 0 (tomorrow = today). ARIMA(1,1,1) on log price (statsmodels) → implied return. MLP (20 → 64 → 32 → 1). Then LSTM, GRU. Metrics: MAE, RMSE of returns (percentage points), R², directional accuracy (sign), converted price error (VND).'),
      T('Bước 5 — kiểm định thống kê, không chỉ nhìn con số. Diebold–Mariano (Diebold & Mariano, 1995): so sánh sai số từng ngày của LSTM và naive; p < 0,05 nghĩa là khác biệt CÓ Ý NGHĨA. Mạng có "đường may" (seed) khác nhau: chạy 5 seed (42, 0, 1, 2, 3) và báo cáo trung bình ± độ lệch chuẩn — một seed "đẹp" có thể chỉ là may mắn (ôn Chương 5.6).', 'Step 5 — statistical tests, not just numbers. Diebold–Mariano (Diebold & Mariano, 1995): compare LSTM and naive daily errors; p < 0.05 means the difference is MEANINGFUL. Networks differ by random seed: run 5 seeds (42, 0, 1, 2, 3) and report mean ± SD — a lucky seed can fool you (revisit 5.6).'),
      T('Bước 6 — độ bất định: MC-Dropout (Gal & Ghahramani, 2016). Giữ dropout BẬT khi dự báo, chạy 50 lần cho mỗi ngày: phân bố dự báo. Khoảng 95% được tính từ phân vị 2,5% và 97,5%; kiểm tra tỷ lệ ngày thật lọt trong khoảng (coverage ≈ 95%). Doanh nghiệp xuất khẩu dùng khoảng này để đặt kế hoạch phòng hộ tỷ giá.', 'Step 6 — uncertainty: MC-Dropout (Gal & Ghahramani, 2016). Keep dropout ON at prediction, run 50 passes per day: a forecast distribution. The 95% interval comes from the 2.5% and 97.5% quantiles; check the share of actual days inside (coverage ≈ 95%). Exporters use this interval to plan FX hedging.'),
      T('Bước 7 — đọc kết quả như một nhà nghiên cứu trung thực (kết quả thật trong notebook): USD/VND, tập test 2023–2026 — MAE naive 0,108% vs LSTM 0,109%, GRU 0,110%; R² OOS: naive 0, LSTM −0,010, GRU −0,026; đoán đúng chiều 48–51%; DM p = 0,16 (LSTM, không khác naive có ý nghĩa), p = 0,02 (GRU, KÉM hơn naive có ý nghĩa). ETF VN30: LSTM R² −0,0003, GRU +0,0016, chiều 51,2%, DM p ≈ 1. ARIMA(1,1,1) thất bại nặng (R² ≈ −19). Trên GIÁ, mọi mô hình có R² > 0,95 — ảo. Kết luận: mạng LSTM/GRU KHÔNG đánh bại naive; giá trị nằm ở khoảng tin cậy (sau hiệu chỉnh phủ 90,6%/87,4% so với 95% danh nghĩa), phát hiện cú sốc biến động và làm đầu vào đặc trưng. GRU dùng ít hơn 24,8% tham số, hiệu năng tương đương LSTM.', 'Step 7 — read results like an honest researcher (real notebook results): USD/VND, 2023–2026 test set — naive MAE 0.108% vs LSTM 0.109%, GRU 0.110%; OOS R²: naive 0, LSTM −0.010, GRU −0.026; direction hit 48–51%; DM p = 0.16 (LSTM, not different from naive), p = 0.02 (GRU, significantly WORSE than naive). VN30 ETF: LSTM R² −0.0003, GRU +0.0016, direction 51.2%, DM p ≈ 1. ARIMA(1,1,1) failed badly (R² ≈ −19). On PRICES every model shows R² > 0.95 — fake. Conclusion: LSTM/GRU do NOT beat naive; their value lies in confidence intervals (after calibration 90.6%/87.4% coverage vs 95% nominal), shock detection and input features. GRU uses 24.8% fewer parameters with LSTM-level performance.'),
      T('Bước 8 — bài tập và mở rộng. (a) Đa biến: thêm chỉ số lãi suất liên ngân hàng hoặc chỉ số chứng khoán vào đầu vào. (b) Phân loại dấu thay vì hồi quy lợi suất (BCE). (c) Attention (mạng Transformer, giới thiệu). (d) So sánh XGBoost (Chương 4) trên cùng đặc trưng trễ. Toàn bộ mã trong notebook Colab "ch07_3_lstm_gru_fx_index.ipynb" và repo private "ml-course-deep-learning".', 'Step 8 — exercises and extensions. (a) Multivariate: add the interbank rate or the equity index as inputs. (b) Classify the sign instead of regressing the return (BCE). (c) Attention (Transformer, intro). (d) Compare XGBoost (Chapter 4) on the same lag features. All code in the Colab notebook "ch07_3_lstm_gru_fx_index.ipynb" and the private repo "ml-course-deep-learning".')
    ],
    quiz: [
      { q: T('Dự báo tỷ giá nên dùng mục tiêu:', 'For FX forecasting the target should be:'),
        o: [T('Lợi suất log, không phải giá', 'Log returns, not the price'), T('Giá, vì R² cao', 'The price, because R² is high'), T('Không cần mốc naive', 'No naive baseline needed')], a: 0 },
      { q: T('GRU so với LSTM:', 'GRU vs LSTM:'),
        o: [T('Ít tham số hơn, hiệu năng tương đương thường', 'Fewer parameters, usually similar accuracy'), T('Không học được gì', 'Cannot learn anything'), T('Chỉ dùng cho ảnh', 'Only for images')], a: 0 },
      { q: T('MC-Dropout dùng để:', 'MC-Dropout is used for:'),
        o: [T('Ước lượng độ bất định', 'Estimating uncertainty'), T('Tăng tốc huấn luyện', 'Speeding up training'), T('Bỏ dữ liệu test', 'Dropping test data')], a: 0 }
    ]
  },
  {
    id: '7.4', unit: 7, minutes: 9,
    title: T('CNN cho ảnh biểu đồ nến và nhận dạng mẫu thị trường', 'CNNs for candlestick images and chart pattern recognition'),
    goal: T('Hiểu mạng tích chập (CNN) qua một ví dụ trực quan: ảnh 64 × 64 biểu đồ nến.', 'Understand convolutional networks (CNNs) through a visual example: 64 × 64 candlestick images.'),
    key: T('CNN (LeCun và cộng sự, 1998) dùng "kính lúp" (bộ lọc/filter) trượt qua ảnh để bắt đường nét: cạnh, góc, đỉnh/đáy. Ba ý tưởng: chia sẻ trọng số (cùng một bộ lọc dùng ở mọi vị trí), kết nối cục bộ (chỉ nhìn một vùng nhỏ), gộp (pooling) để tóm gọn. Nhiều lớp chồng nhau: cạnh → hình dạng → mẫu phức tạp (vai đầu vai, hai đáy...).', 'A CNN (LeCun et al., 1998) slides a "magnifying glass" (filter) across the image to catch lines: edges, corners, tops/bottoms. Three ideas: weight sharing (one filter used everywhere), local connectivity (look only at a small patch), pooling to summarise. Stacked layers: edges → shapes → complex patterns (head-and-shoulders, double bottoms...).'),
    steps: [
      T('Ý tưởng: nhà đầu tư VN nhìn biểu đồ nến (candlestick) trên các app chứng khoán để tìm "mẫu": nến búa, nến bao trùm, hai đáy, vai đầu vai. Mô hình CNN có thể học những mẫu này từ ảnh — không cần ta viết quy tắc bằng tay.', 'Idea: Vietnamese investors read candlestick charts on trading apps to spot "patterns": hammer, engulfing, double bottom, head-and-shoulders. A CNN can learn these from images — no hand-coded rules.'),
      T('Tạo ảnh: mỗi cửa sổ 30 nến vẽ thành ảnh 64 × 64 (pixel trắng/đen: thân nến, bóng nến). Nhãn: "đảo chiều" (nến tăng sau chuỗi giảm 3 nến và khối lượng tăng) hoặc "không". 5.000 ảnh mô phỏng cho mỗi lớp.', 'Image generation: each 30-candle window is rendered as a 64 × 64 image (black/white pixels: body, wick). Label: "reversal" (bullish candle after a 3-candle decline with rising volume) or "none". 5,000 simulated images per class.'),
      T('Mô phỏng: kéo thanh "nhiễu" (độ rõ của mẫu). Mạng 3 lớp Conv → ReLU → MaxPool, rồi Dense → sigmoid. Xem bản đồ kích hoạt (heatmap): vùng nào của ảnh mạng "chú ý" — phải là phần nến đảo chiều, không phải góc ảnh. Khi nhiễu cao, độ chính xác giảm — đúng với trực giác: mẫu không rõ thì không thể nhận dạng.', 'Simulation: drag the "noise" slider (how clear the pattern is). Network: 3× [Conv → ReLU → MaxPool], then Dense → sigmoid. Watch the activation heatmap: which image region the network "looks at" — it should be the reversal candle, not the corners. With high noise, accuracy drops — as intuition says: an unclear pattern cannot be recognised.'),
      T('Cảnh báo thực chứng: nghiên cứu Lo, Mamaysky & Wang (2000, Journal of Finance) và Sullivan, Timmermann & White (1999, JF) cho thấy nhiều mẫu biểu đồ có giá trị dự báo hạn chế hoặc biến mất sau khi tính phí giao dịch. Ở VN, biên độ ±7% (HOSE) và thanh khoản làm nến "méo". CNN nhận dạng ĐÚNG mẫu không có nghĩa mẫu DỰ BÁO đúng — luôn kiểm tra bằng backtest trung thực (Chương 5.5–5.6).', 'Empirical warning: Lo, Mamaysky & Wang (2000, Journal of Finance) and Sullivan, Timmermann & White (1999, JF) found many chart patterns have limited predictive value or lose it after trading costs. In Vietnam, the ±7% daily band (HOSE) and liquidity distort candles. A CNN correctly recognising a pattern does not mean the pattern FORECASTS — always check with an honest backtest (5.5–5.6).')
    ],
    quiz: [
      { q: T('Chia sẻ trọng số trong CNN nghĩa là:', 'Weight sharing in a CNN means:'),
        o: [T('Một bộ lọc dùng ở mọi vị trí ảnh', 'One filter used at every image position'), T('Chia dữ liệu cho nhiều máy', 'Splitting data across machines'), T('Bỏ lớp pooling', 'Removing pooling')], a: 0 },
      { q: T('Pooling dùng để:', 'Pooling is used to:'),
        o: [T('Tóm gọn thông tin', 'Summarise information'), T('Tăng số tham số', 'Add parameters'), T('Vẽ biểu đồ', 'Draw charts')], a: 0 },
      { q: T('Mạng nhận đúng mẫu nến nghĩa là:', 'A net spotting a candle pattern correctly means:'),
        o: [T('Chưa đủ — cần backtest', 'Not enough — backtest needed'), T('Chắc chắn có lợi nhuận', 'Guaranteed profit'), T('Không cần dữ liệu test', 'No test data needed')], a: 0 }
    ]
  },
  {
    id: '7.5', unit: 7, minutes: 10,
    title: T('Cảm xúc mạng xã hội: NLP và transformer', 'Social sentiment: NLP and transformers'),
    goal: T('Chuyển văn bản tài chính thành tín hiệu, và kiểm tra trung thực xem tín hiệu đó có dự báo được lợi suất không.', 'Turn financial text into a signal — and honestly test whether it predicts returns.'),
    key: T('Hai tầng NLP: TF-IDF + logistic (nhanh, dễ giải thích, tốt cho văn bản dài) và transformer (Vaswani và cộng sự, 2017) như PhoBERT/ViSoBERT — hiểu ngữ cảnh, từ phủ định ("không sập") và tiếng lóng chứng khoán VN ("xả hàng", "ôm sắt đáy"). Tín hiệu cảm xúc có giá trị nhất khi kết hợp NHIỀU nguồn và đo thay đổi (bất thường) chứ không chỉ mức tuyệt đối.', 'Two NLP layers: TF-IDF + logistic (fast, interpretable, good on long text) and transformers (Vaswani et al., 2017) such as PhoBERT/ViSoBERT — they understand context, negation ("không sập") and Vietnamese market slang ("xả hàng", "ôm sắt đáy"). Sentiment is most valuable when combining MANY sources and measuring changes (anomalies), not just levels.'),
    steps: [
      T('Dữ liệu: bài đăng công khai về mã/chỉ số VN-Index trên TradingView và StockTwits (tải qua API công khai hoặc thủ công, theo điều khoản sử dụng của nền tảng), văn bản tin tức tài chính công khai. Gắn nhãn cảm xúc: tích cực/trung tính/tiêu cực — dùng từ điển tài chính VN + gán tay 500 bài cho tập kiểm tra. Tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 khi lưu trữ tên/ID người đăng — ẩn danh hóa.', 'Data: public posts about VN-Index tickers on TradingView and StockTwits (via public API or manual collection, respecting platform terms of use), public financial news text. Sentiment labels: positive/neutral/negative — using a Vietnamese finance lexicon + 500 hand-labelled posts as test set. Comply with Personal Data Protection Law 91/2025/QH15 when storing usernames/IDs — anonymise.'),
      T('Hai mô hình: (1) TF-IDF (uni-gram + bi-gram) → logistic regression; (2) transformer đã huấn luyện sẵn cho tiếng Việt (PhoBERT — Nguyen & Nguyen, 2020; hoặc ViSoBERT) tinh chỉnh với 3.000 bài. So F1 từng lớp trên 500 bài gán tay.', 'Two models: (1) TF-IDF (uni + bi-grams) → logistic regression; (2) a pre-trained Vietnamese transformer (PhoBERT — Nguyen & Nguyen, 2020; or ViSoBERT) fine-tuned on 3,000 posts. Compare per-class F1 on the 500 hand-labelled posts.'),
      T('Chỉ số cảm xúc hằng ngày (SSI): SSIₜ = (tích cực − tiêu cực) / tổng bài. Mô phỏng: kéo thanh "tỷ lệ tin tích cực" — SSI thay đổi; xem biểu đồ SSI so với lợi suất VN-Index ngày mai. Kiểm tra: tương quan SSIₜ với lợi suấtₜ₊₁ và kiểm định độ trễ dài — có khi cảm xúc "đi sau" giá (người ta post nhiều khi giá tăng).', 'Daily sentiment index (SSI): SSIₜ = (positive − negative) / total posts. Simulation: drag the "share of positive posts" — SSI changes; see SSI vs next-day VN-Index returns. Check: correlation of SSIₜ with returnₜ₊₁ and long lags — sometimes sentiment "follows" price (people post more when it rises).'),
      T('Kết quả nghiên cứu tham khảo: Antweiler & Frank (2004, Journal of Finance) — thảo luận Bullish/Bearish trên Yahoo! Finance giúp dự báo biến động vài phần trăm; Tetlock (2007, JF) — mức bi quan báo trước khối lượng và biến động. Với VN, hướng nghiên cứu SENTIRE/TV-SSI của khóa học (cảm xúc TradingView cho thị trường VN) là ví dụ đương đại — luôn kiểm tra walk-forward và chi phí giao dịch (Chương 5).', 'Reference findings: Antweiler & Frank (2004, Journal of Finance) — Yahoo! Finance Bullish/Bearish chatter predicts volatility by a few percent; Tetlock (2007, JF) — pessimism predicts volume and volatility. In Vietnam, the SENTIRE/TV-SSI research line of this course (TradingView sentiment for the VN market) is a contemporary example — always test with walk-forward and trading costs (Chapter 5).')
    ],
    quiz: [
      { q: T('Transformer vượt TF-IDF chủ yếu vì:', 'Transformers beat TF-IDF mainly because:'),
        o: [T('Hiểu ngữ cảnh và phủ định', 'They understand context and negation'), T('Không cần huấn luyện', 'No training needed'), T('Chỉ cần 10 bài', 'Only 10 posts needed')], a: 0 },
      { q: T('Cảm xúc "đi sau" giá nghĩa là:', 'Sentiment "following" price means:'),
        o: [T('Nhà đầu tư post khi thấy giá biến động', 'Investors post when they see price moves'), T('Cảm xúc dự báo tốt', 'Sentiment predicts well'), T('Dữ liệu bị lỗi', 'The data is broken')], a: 0 },
      { q: T('Khi lưu dữ liệu mạng xã hội cần:', 'Storing social data requires:'),
        o: [T('Ẩn danh theo Luật 91/2025', 'Anonymisation under Law 91/2025'), T('Lưu mọi tên người dùng', 'Keeping every username'), T('Bỏ qua điều khoản nền tảng', 'Ignoring platform terms')], a: 0 }
    ]
  },
  {
    id: '7.6', unit: 7, minutes: 9,
    title: T('Thực tế: quản trị mô hình deep learning trong tài chính', 'Case study: governing deep learning models in finance'),
    goal: T('Biết khi nào nên (và không nên) triển khai mô hình hộp đen, và chứng minh giá trị bằng bảng so sánh.', 'Know when to deploy (and not deploy) black-box models — and prove the value with a comparison table.'),
    key: T('Mô hình tốt nhất về độ chính xác không phải mô hình tốt nhất để TRIỂN KHAI. Ở ngân hàng, tài chính tiêu dùng, chứng khoán, mô hình phải: giải thích được (vì sao từ chối khoản vay?), ổn định (không "lảo đảo" khi thị trường đổi), tuân thủ pháp luật và có quy trình giám sát. Deep learning "hộp đen" cần thêm công cụ (SHAP, attention, kiểm định độ trôi dữ liệu).', 'The most accurate model is not the best model to DEPLOY. In banking, consumer finance and securities, a model must be explainable (why was the loan refused?), stable (not "wobble" when the market changes), legally compliant and monitored. Black-box deep learning needs extra tools (SHAP, attention, data-drift checks).'),
    steps: [
      T('Ví dụ: công ty tài chính tiêu dùng phát hiện gian lận giao dịch ví điện tử (20 triệu giao dịch, 0,3% gian lận). Mô hình MLP/LSTM chuỗi giao dịch đạt AUC 0,95 — tốt hơn logistic (0,91). Nhưng hội đồng rủi ro hỏi: "Vì sao khóa giao dịch của khách này?" — cần giải thích cho khách và cho báo cáo giám sát.', 'Example: a consumer-finance firm detects e-wallet fraud (20 million transactions, 0.3% fraud). An MLP/LSTM over transaction sequences reaches AUC 0.95 — better than logistic (0.91). But the risk committee asks: "Why block this customer\'s transaction?" — an answer is needed for the customer and for supervision reports.'),
      T('Mô phỏng: bảng so sánh 4 mô hình trên cùng dữ liệu gian lận mô phỏng — Logistic, Random Forest, Gradient Boosting, MLP/LSTM: độ chính xác, thời gian huấn luyện, số tham số, mức giải thích (SHAP nhanh hay chậm, có hay không). Bấm vào từng dòng để xem nhận xét: khi lợi ích AUC của mạng chỉ +0,01 nhưng thời gian tăng 50 lần và không giải thích được → Gradient Boosting là lựa chọn hợp lý.', 'Simulation: a comparison table of 4 models on the same simulated fraud data — Logistic, Random Forest, Gradient Boosting, MLP/LSTM: accuracy, training time, parameter count, explainability (fast/slow SHAP, yes/no). Click each row to see a verdict: when the net gains only +0.01 AUC but is 50× slower and not explainable → Gradient Boosting is the sensible choice.'),
      T('Khung pháp lý VN (cập nhật 2026): Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026, thay Nghị định 13/2023) và Nghị định 356/2025/NĐ-CP — mô hình phải minh bạch, khách có quyền yêu cầu giải thích về quyết định tự động. Quốc tế: EU AI Act (2024) xếp chấm điểm tín dụng là "hệ thống AI rủi ro cao". Hậu quả: hồ sơ mô hình (model card), kiểm định độc lập, giám sát độ trôi dữ liệu hằng quý.', 'Vietnam legal framework (updated 2026): Personal Data Protection Law 91/2025/QH15 (effective 01/01/2026, replacing Decree 13/2023) and Decree 356/2025/ND-CP — models must be transparent and customers have the right to ask for explanations of automated decisions. International: the EU AI Act (2024) classifies credit scoring as a "high-risk AI system". Consequences: a model card, independent validation, quarterly data-drift monitoring.'),
      T('Kiểm soát tối thiểu trước khi triển khai: (1) Hồ sơ mô hình: mục đích, dữ liệu, phiên bản, ngưỡng, người chịu trách nhiệm. (2) Giám sát trôi dữ liệu (PSI, KS test) và hiệu năng theo tháng. (3) A/B hoặc "champion–challenger": mô hình mới chạy song song với mô hình cũ. (4) Kế hoạch thoái lui (rollback) nếu AUC giảm > 0,03. (5) Với khách: giải thích lý do từ chối (lý do cụ thể, không phải "mô hình quyết định").', 'Minimum controls before deployment: (1) Model card: purpose, data, version, threshold, owner. (2) Data-drift monitoring (PSI, KS test) and monthly performance. (3) A/B or "champion–challenger": the new model runs alongside the old. (4) Rollback plan if AUC drops > 0.03. (5) For customers: specific rejection reasons (not "the model decided").')
    ],
    quiz: [
      { q: T('AUC cao hơn 0,01 nhưng không giải thích được:', 'AUC higher by 0.01 but unexplainable:'),
        o: [T('Chưa chắc nên triển khai', 'Not necessarily worth deploying'), T('Luôn triển khai', 'Always deploy'), T('Luôn cấm', 'Always forbidden')], a: 0 },
      { q: T('Champion–challenger là:', 'Champion–challenger is:'),
        o: [T('Chạy mô hình mới song song mô hình cũ', 'Running the new model alongside the old'), T('Một loại quiz', 'A type of quiz'), T('Huấn luyện 2 mạng', 'Training two nets')], a: 0 },
      { q: T('Khách hàng có quyền theo Luật 91/2025:', 'Under Law 91/2025, customers have the right to:'),
        o: [T('Yêu cầu giải thích quyết định tự động', 'Ask for explanations of automated decisions'), T('Tự sửa dữ liệu ngân hàng', 'Edit bank data'), T('Không có quyền gì', 'Nothing')], a: 0 }
    ]
  },
  // ───────────── UNIT 8 ─────────────
  {
    id: '8.1', unit: 8, minutes: 9,
    title: T('LLM hoạt động thế nào? Token, attention và temperature', 'How do LLMs work? Tokens, attention and temperature'),
    goal: T('Hiểu mô hình ngôn ngữ lớn (LLM) là "máy đoán từ tiếp theo", để biết nó làm được gì và sai ở đâu.', 'Understand that a large language model (LLM) is a "next-token predictor" — and where it can go wrong.'),
    key: T('LLM (GPT, Gemini...) là mạng transformer rất lớn (Vaswani và cộng sự, 2017) được huấn luyện để ĐOÁN TỪ TIẾP THEO trên hàng nghìn tỷ từ. Attention cho phép mỗi từ "nhìn lại" các từ trước đó để hiểu ngữ cảnh. Temperature điều khiển độ ngẫu nhiên khi chọn từ. Nó KHÔNG "tra cứu số liệu"; nó viết ra câu trông giống sự thật — nên số liệu tài chính phải được kiểm chứng.', 'An LLM (GPT, Gemini...) is a huge transformer network (Vaswani et al., 2017) trained to PREDICT THE NEXT TOKEN over trillions of words. Attention lets each word "look back" at previous words to capture context. Temperature controls randomness when picking the token. It does NOT "look up numbers"; it writes sentences that look true — so financial figures must be verified.'),
    steps: [
      T('Ví dụ: một ngân hàng số ở TP.HCM muốn dùng LLM viết tin nhắn nhắc khách nộp thẻ tín dụng đúng hạn. "Hãy viết lời nhắc lịch sự bằng tiếng Việt cho khách hạn 15/03, số tiền 8.450.000đ". LLM tạo ra câu từng chữ, mỗi lần chỉ một "token".', 'Example: a digital bank in Ho Chi Minh City wants an LLM to write a credit-card due-date reminder. "Write a polite Vietnamese reminder for a customer due on 15/03, amount VND 8,450,000". The LLM produces the text token by token, one "token" at a time.'),
      T('Token hóa: văn bản được cắt thành các mảnh ("Kính", " chào", " anh", " Nguyễn", " hạn", " 8.450", ".000"). Một từ tiếng Việt có dấu có thể bị tách thành nhiều token — tiếng Việt "tốn" token hơn tiếng Anh khoảng 1,5–2 lần, ảnh hưởng chi phí API.', 'Tokenisation: text is cut into pieces ("Dear", " Mr", " Nguyen", " due", " 8.45", "0,000"). A Vietnamese word with diacritics can be split into several tokens — Vietnamese uses about 1.5–2× more tokens than English, which affects API cost.'),
      T('Mô phỏng: gõ một câu tài chính, xem mô hình trigram nhỏ (huấn luyện ngay trong trình duyệt trên văn bản tin tức chứng khoán) tính xác suất từ tiếp theo, với thanh temperature. Temperature 0 → luôn chọn từ chắc chắn nhất; 1,5 → "sáng tạo" nhưng dễ vô nghĩa. Kéo lên tới 2 → từ vô nghĩa xuất hiện nhiều hơn.', 'Simulation: type a financial sentence and see a tiny trigram model (trained right in the browser on stock-news text) score the next word, with a temperature slider. Temperature 0 → always the most certain word; 1.5 → "creative" but often meaningless. Push it to 2 → nonsense tokens multiply.'),
      T('Hai rủi ro tài chính cốt lõi: (1) Ảo giác — LLM có thể "bịa" EPS của FPT là 5.200đ khi thực tế khác, với giọng rất tự tin. (2) Số liệu cũ — kiến thức dừng ở ngày cắt dữ liệu. Giải pháp: RAG (bài 8.3) đưa tài liệu thật vào, và yêu cầu đầu ra có trích dẫn. "Temperature 0 + trích dẫn + kiểm tra số liệu bằng mã" là ba lớp bảo vệ cơ bản.', 'Two core financial risks: (1) Hallucination — the LLM may "invent" FPT EPS at VND 5,200 when it is different, with a very confident tone. (2) Stale data — knowledge stops at the training cut-off. Fixes: RAG (Lesson 8.3) feeds real documents in, and requires cited output. "Temperature 0 + citations + verify numbers in code" are the three basic safeguards.'),
      T('Thực hành (notebook Colab "ch08_llm_finance.ipynb"): gọi API Gemini (gemini-2.5-flash, gemini-3.5-flash) và tùy chọn OpenAI (gpt-4o-mini) với cùng prompt, temperature 0; so sánh độ dài, chi phí token tiếng Việt và độ chính xác khi hỏi số liệu. Nếu chưa có API key, notebook dùng hàm giả lập để học luồng code.', 'Hands-on (Colab notebook "ch08_llm_finance.ipynb"): call the OpenAI API (gemini-2.5-flash) and Gemini (gemini-3.5-flash) with the same prompt, temperature 0; compare length, Vietnamese token cost and accuracy on numeric questions. Without an API key the notebook uses a mock function to teach the code flow.')
    ],
    quiz: [
      { q: T('LLM được huấn luyện để làm gì?', 'What are LLMs trained to do?'),
        o: [T('Đoán token tiếp theo', 'Predict the next token'), T('Tra cứu cơ sở dữ liệu', 'Query databases'), T('Tính lãi kép', 'Compute compound interest')], a: 0 },
      { q: T('Temperature = 0 nghĩa là:', 'Temperature = 0 means:'),
        o: [T('Luôn chọn từ có xác suất cao nhất', 'Always pick the most likely token'), T('Tắt mô hình', 'Switch the model off'), T('Không thể ảo giác', 'Hallucination impossible')], a: 0 },
      { q: T('Ảo giác tài chính là:', 'A financial hallucination is:'),
        o: [T('Bịa số liệu trông thật', 'Inventing numbers that look real'), T('Trả lời chậm', 'Answering slowly'), T('Lỗi chính tả', 'A typo')], a: 0 }
    ]
  },
  {
    id: '8.2', unit: 8, minutes: 9,
    title: T('Prompting cho tác vụ tài chính: trích số liệu và đầu ra có cấu trúc', 'Prompting for finance: extracting figures and structured output'),
    goal: T('Viết prompt đủ vai trò, ràng buộc, ví dụ và định dạng để LLM trả về dữ liệu dùng được.', 'Write prompts with role, constraints, examples and format so the LLM returns usable data.'),
    key: T('Năm thành phần của một prompt tài chính tốt: Vai trò (bạn là chuyên viên phân tích), Ngữ cảnh (đoạn báo cáo), Nhiệm vụ (trích số liệu), Ràng buộc (chỉ dùng số có trong văn bản; không biết thì ghi "NA") và Định dạng (JSON theo schema). Ràng buộc "không bịa" quan trọng nhất: cho phép trả lời "không có trong tài liệu" giảm ảo giác mạnh (theo Min và cộng sự, 2023 — AbstentionBench).', 'Five parts of a good finance prompt: Role (you are an analyst), Context (the report excerpt), Task (extract figures), Constraints (use only figures in the text; write "NA" if unknown) and Format (JSON to a schema). The "do not invent" constraint matters most: allowing "not in the document" strongly reduces hallucination (Min et al., 2023 — AbstentionBench).'),
    steps: [
      T('Ví dụ: nhà đầu tư cá nhân muốn đọc nhanh báo cáo thường niên VNM, FPT, VCB. Ta cần trích: doanh thu, lợi nhuận sau thuế, ROE, tỷ lệ cổ tức — từ một đoạn văn dài 800 chữ. Làm tay 200 báo cáo sẽ mất hàng tuần.', 'Example: retail investors want to skim VNM, FPT and VCB annual reports. We need revenue, net profit, ROE, dividend payout — from an 800-word section. Doing 200 reports by hand takes weeks.'),
      T('Prompt yếu: "Tóm tắt báo cáo này". Kết quả: văn xuôi, lẫn số năm trước với năm nay, không dùng được cho phân tích. Prompt mạnh (xem mẫu JSON trong notebook): {"revenue_vnd_bn": số, "net_profit_vnd_bn": số, "roe_pct": số, "source_quote": "câu gốc chứa số", "confidence": "high/medium/low"}. Yêu cầu "source_quote" cho phép ta kiểm tra tự động.', 'Weak prompt: "Summarise this report". Result: prose, mixing last year with this year, unusable for analysis. Strong prompt (see the JSON template in the notebook): {"revenue_vnd_bn": number, "net_profit_vnd_bn": number, "roe_pct": number, "source_quote": "original sentence with the number", "confidence": "high/medium/low"}. Requiring "source_quote" lets us verify automatically.'),
      T('Mô phỏng: chọn bật/tắt từng thành phần prompt (vai trò, ví dụ few-shot, ràng buộc "chỉ dùng số trong văn bản", yêu cầu trích nguồn) rồi "chạy" trên 20 đoạn báo cáo mẫu. Xem độ chính xác trích đúng và tỷ lệ ảo giác thay đổi theo từng thành phần — ràng buộc + trích nguồn là hai yếu tố mạnh nhất.', 'Simulation: toggle each prompt component (role, few-shot examples, "only numbers in the text" constraint, citation request) and "run" on 20 sample report excerpts. Watch extraction accuracy and hallucination rate change with each component — constraint + citation are the two strongest.'),
      T('Few-shot tiếng Việt: cho 2 ví dụ đầu vào/đầu ra đúng giúp mô hình bám định dạng. Ví dụ tốt nhất nên lấy từ chính loại báo cáo (báo cáo thường niên niêm yết HOSE). Kiểm tra tự động: so "source_quote" với văn bản gốc bằng khớp chuỗi; nếu không khớp → đánh dấu ảo giác. Notebook có hàm verify_quote() làm việc này.', 'Vietnamese few-shot: 2 correct input/output examples help the model stick to the format. Best examples come from the same report type (HOSE-listed annual reports). Automatic check: match "source_quote" against the source text by string search; no match → flag as hallucination. The notebook has a verify_quote() function for this.'),
      T('Chọn mô hình: gemini-2.5-flash / gemini-3.5-flash rẻ và đủ tốt cho trích xuất; gpt-4o / gemini-2.5-pro đắt hơn khoảng 10–20 lần, dùng khi cần suy luận sâu (so sánh nhiều năm, phát hiện mâu thuẫn). Luôn ghi log prompt + phiên bản mô hình để tái lập.', 'Model choice: gemini-2.5-flash / gemini-3.5-flash are cheap and good enough for extraction; gpt-4o / gemini-2.5-pro cost about 10–20× more, use them for deeper reasoning (multi-year comparison, contradiction detection). Always log prompt + model version for reproducibility.')
    ],
    quiz: [
      { q: T('Thành phần nào giảm ảo giác mạnh nhất?', 'Which component most reduces hallucination?'),
        o: [T('Ràng buộc "chỉ dùng số trong văn bản" + trích nguồn', '"Only use figures in the text" + citation'), T('Tăng temperature', 'Higher temperature'), T('Prompt thật ngắn', 'A very short prompt')], a: 0 },
      { q: T('Đầu ra JSON có "source_quote" giúp:', 'JSON output with "source_quote" lets us:'),
        o: [T('Kiểm tra tự động bằng mã', 'Verify automatically in code'), T('In đẹp hơn', 'Print prettier'), T('Giảm token', 'Save tokens')], a: 0 },
      { q: T('Nên dùng mô hình đắt hơn khi:', 'Use a more expensive model when:'),
        o: [T('Cần suy luận sâu, đối chiếu nhiều năm', 'Deep reasoning across years is needed'), T('Luôn luôn', 'Always'), T('Chỉ để in văn bản', 'Only to print text')], a: 0 }
    ]
  },
  {
    id: '8.3', unit: 8, minutes: 14,
    title: T('RAG: trợ lý hỏi đáp dựa trên báo cáo thường niên HOSE', 'RAG: a Q&A assistant grounded in HOSE annual reports'),
    goal: T('Xây và ĐÁNH GIÁ hệ thống RAG thật: tìm tài liệu, chèn ngữ cảnh, trả lời có trích dẫn — và đo xem nó đúng bao nhiêu phần trăm.', 'Build and EVALUATE a real RAG system: retrieve, ground, answer with citations — and measure how often it is right.'),
    key: T('RAG (Retrieval-Augmented Generation, Lewis và cộng sự, 2020) = TÌM (retrieval) + ĐỌC (LLM). Chia báo cáo thành các đoạn (chunk) → mã hóa thành vector (embedding) → khi có câu hỏi, tìm k đoạn gần nhất → đưa các đoạn đó vào prompt: "Chỉ trả lời từ ngữ cảnh, ghi nguồn". RAG giảm ảo giác và giải quyết vấn đề "số liệu mới". Nhưng RAG không tự đúng: tìm sai đoạn → trả lời sai. Vì vậy phải đánh giá cả khâu tìm (retrieval recall) và khâu trả lời (answer accuracy).', 'RAG (Retrieval-Augmented Generation, Lewis et al., 2020) = RETRIEVE + READ. Split reports into chunks → encode into vectors (embeddings) → for a question, find the k nearest chunks → put them in the prompt: "Answer only from the context, cite the source". RAG reduces hallucination and solves "fresh data". But RAG is not automatically right: wrong chunk → wrong answer. So evaluate both retrieval (recall@k) and answering (answer accuracy).'),
    steps: [
      T('Kho tài liệu: báo cáo thường niên công khai của các doanh nghiệp niêm yết HOSE (VNM, FPT, VCB, HPG, MWG, VJC...) tải từ trang quan hệ nhà đầu tư hoặc HOSE, chỉ dùng cho mục đích học tập. Thêm thông tin sản phẩm công khai của ngân hàng (lãi suất tiết kiệm). PDF → trích văn bản (PyMuPDF / pdfplumber), giữ số trang để làm nguồn trích dẫn.', 'Document corpus: public annual reports of HOSE-listed companies (VNM, FPT, VCB, HPG, MWG, VJC...) from investor-relations pages or HOSE, for educational use only. Add public bank product info (deposit rates). PDF → text (PyMuPDF / pdfplumber), keeping page numbers for citations.'),
      T('Bước 1 — chia đoạn (chunking). Kích thước 300–800 token, chồng lấn 10–15%. Chunk nhỏ → chính xác nhưng thiếu bối cảnh; chunk lớn → chứa nhiều "nhiễu". Bảng số liệu (báo cáo kết quả kinh doanh) nên tách riêng, chuyển sang văn bản dạng "chỉ tiêu | năm nay | năm trước".', 'Step 1 — chunking. 300–800 tokens, 10–15% overlap. Small chunks → precise but context-poor; large chunks → noisy. Financial-statement tables should be separate, converted to text like "item | this year | last year".'),
      T('Bước 2 — embedding. Mô hình tiếng Việt tốt: AITeamVN/Vietnamese_Embedding, dangvantuan/vietnamese-embedding (SBERT) hoặc API OpenAI text-embedding-3-small. Lưu vector vào FAISS/Chroma. Hoặc baseline TF-IDF (Chương 8.5) — đôi khi đủ tốt và nhanh.', 'Step 2 — embeddings. Good Vietnamese models: AITeamVN/Vietnamese_Embedding, dangvantuan/vietnamese-embedding (SBERT) or the OpenAI text-embedding-3-small API. Store vectors in FAISS/Chroma. Or a TF-IDF baseline (8.5) — sometimes good and fast enough.'),
      T('Mô phỏng: 40 đoạn văn bản mô phỏng từ 4 báo cáo (doanh thu, lợi nhuận, ROE, cổ tức). Đặt câu hỏi hoặc chọn câu hỏi mẫu; kéo top-k (1–8) và chọn "nhỏ / vừa / lớn" cho chunk; xem các đoạn được tìm (điểm giống) và đoạn chứa đáp án có nằm trong đó không. Recall@k và độ chính xác trả lời tăng theo k nhưng có giới hạn — đó là thông điệp.', 'Simulation: 40 simulated chunks from 4 reports (revenue, profit, ROE, dividend). Ask a question or pick a sample; drag top-k (1–8) and pick small/medium/large chunks; see the retrieved chunks (similarity scores) and whether the answer chunk is among them. Recall@k and answer accuracy rise with k but plateau — that is the message.'),
      T('Bước 3 — sinh câu trả lời có trích dẫn. Prompt: "Chỉ dùng NGỮ CẢNH bên dưới. Nếu không có, trả lời \'Không có trong tài liệu\'. Ghi nguồn dạng [VNM-2024, tr.45]." Đánh giá tự động: trả lời có chứa số đúng (khớp với bảng vàng) không; trích dẫn có đúng đoạn chứa số không; tỷ lệ "từ chối trả lời" khi câu hỏi ngoài phạm vi (ví dụ: "Giá vàng hôm nay?").', 'Step 3 — cited answers. Prompt: "Use only the CONTEXT below. If missing, answer \'Not in documents\'. Cite as [VNM-2024, p.45]." Automatic evaluation: does the answer contain the correct number (match the gold table); is the citation the chunk with the number; the abstention rate on out-of-scope questions (e.g., "Gold price today?").'),
      T('Bước 4 — thử thách thực tế. (a) Câu hỏi cần gộp 2 đoạn ("Doanh thu FPT 2023 tăng bao nhiêu % so với 2022?"). (b) Câu hỏi gài bẫy có số gần giống ("ROE VCB 2022" khi kho có 2023 và 2024). (c) Câu hỏi ngoài phạm vi. RAG tốt phải đúng ở (a)(b) và từ chối ở (c). Số đoán mò trông đẹp ở (b) là loại lỗi nguy hiểm nhất với nhà đầu tư.', 'Step 4 — real challenges. (a) Questions needing two chunks ("How much did FPT revenue grow in 2023 vs 2022?"). (b) Trick questions with near-identical numbers ("VCB ROE 2022" when only 2023–2024 exist). (c) Out-of-scope questions. Good RAG is right on (a)(b) and refuses on (c). A confident wrong number on (b) is the most dangerous error for investors.'),
      T('Bước 5 — giả thuyết và kiểm định (repo private "ml-course-rag-finance"): H1 embedding đa ngữ > TF-IDF về recall@5; H2 RAG > LLM không ngữ cảnh về độ chính xác và giảm ảo giác; H3 chunk vừa (500) > nhỏ (200) hoặc lớn (1200) về độ chính xác; H4 prompt "chỉ trả lời từ ngữ cảnh" tăng tỷ lệ từ chối đúng câu hỏi ngoài phạm vi; H5 top-k = 5 đủ; k = 15 không cải thiện (nhiễu); H6 reranker (cross-encoder) cải thiện recall@1. Kết quả dạng bảng + biểu đồ cho từng giả thuyết, báo cáo đúng cả khi giả thuyết KHÔNG được ủng hộ.', 'Step 5 — hypotheses and tests (private repo "ml-course-rag-finance"): H1 multilingual embeddings > TF-IDF on recall@5; H2 RAG > LLM without context on accuracy and hallucination; H3 medium chunks (500) > small (200) or large (1200) on accuracy; H4 the "answer only from context" prompt increases correct abstention on out-of-scope questions; H5 top-k = 5 is enough; k = 15 does not help (noise); H6 a reranker (cross-encoder) improves recall@1. Tables + charts per hypothesis, reported honestly even when a hypothesis is NOT supported.')
    ],
    quiz: [
      { q: T('RAG giải quyết vấn đề gì chính?', 'What problem does RAG mainly solve?'),
        o: [T('Ảo giác và số liệu cũ', 'Hallucination and stale data'), T('Tốc độ mạng', 'Network speed'), T('Mã hóa dữ liệu', 'Data encryption')], a: 0 },
      { q: T('Tìm sai đoạn thì:', 'If retrieval picks the wrong chunk:'),
        o: [T('Câu trả lời có thể sai dù LLM giỏi', 'The answer can be wrong even with a great LLM'), T('LLM tự sửa', 'The LLM fixes it'), T('Không ảnh hưởng', 'No effect')], a: 0 },
      { q: T('Chunk quá nhỏ gây ra:', 'Chunks that are too small cause:'),
        o: [T('Thiếu bối cảnh', 'Missing context'), T('Tốn nhiều token hơn', 'More tokens'), T('Tăng recall', 'Higher recall')], a: 0 }
    ]
  },
  {
    id: '8.4', unit: 8, minutes: 9,
    title: T('LLM agent: khi mô hình tự dùng công cụ', 'LLM agents: when the model uses tools on its own'),
    goal: T('Hiểu vòng lặp agent (suy nghĩ → gọi công cụ → quan sát → lặp) qua một trợ lý tính khoản vay ngân hàng.', 'Understand the agent loop (think → call tool → observe → repeat) via a bank loan assistant.'),
    key: T('Agent = LLM + công cụ + vòng lặp. Thay vì "đoán" phép tính, mô hình gọi hàm (tra lãi suất từ API, máy tính lãi kép, tra lịch sử giá) rồi dùng kết quả để trả lời. Function calling (OpenAI) / tool use (Gemini) đưa cho mô hình "danh sách công cụ". Rủi ro: mô hình gọi sai công cụ, lặp vô hạn, hoặc thực hiện hành động nguy hiểm (chuyển tiền) → cần giới hạn, xác nhận của người, nhật ký.', 'An agent = LLM + tools + a loop. Instead of "guessing" arithmetic, the model calls functions (fetch rates from an API, a compound-interest calculator, price history) and uses the results. Function calling (OpenAI) / tool use (Gemini) gives the model a "tool list". Risks: wrong tool, infinite loops, or dangerous actions (transfer money) → need limits, human approval, logging.'),
    steps: [
      T('Kịch bản: khách hàng nhắn app ngân hàng "Tôi vay 500 triệu trong 15 năm, lãi suất bao nhiêu, mỗi tháng trả bao nhiêu?". LLM không nên "đoán" lãi suất 8,5% — lãi suất thay đổi hằng tháng. Agent cần gọi công cụ get_rate("home_loan") → 7,9%/năm; gọi calculator_pmt(500e6, 0.079, 180) → khoảng 4,76 triệu/tháng.', 'Scenario: a customer messages the bank app "I want to borrow 500 million over 15 years; what is the rate and monthly payment?". The LLM should not "guess" 8.5% — rates change monthly. The agent calls get_rate("home_loan") → 7.9%/yr; calculator_pmt(500e6, 0.079, 180) → about 4.76 million/month.'),
      T('Mô phỏng: xem từng bước của agent (Suy nghĩ → Gọi công cụ → Quan sát → Trả lời). Bật "không có công cụ": mô hình bịa lãi suất và phép tính. Đổi "lãi suất thị trường" trên slider: câu trả lời đúng thay đổi theo. Bật "tự chuyển tiền": mô phỏng hành động nguy hiểm nếu thiếu bước xác nhận.', 'Simulation: watch each agent step (Think → Call tool → Observe → Answer). Switch off "no tools": the model invents the rate and the arithmetic. Change "market rate" on the slider: the correct answer changes accordingly. Switch on "auto-transfer": simulate the dangerous action without a confirmation step.'),
      T('Thiết kế an toàn (theo khuyến nghị FinTech VN): (1) Công cụ chỉ đọc (get_rate) tự do; công cụ ghi (transfer) phải có xác nhận 2 lớp (OTP) và giới hạn số tiền. (2) Giới hạn số vòng lặp (max 5). (3) Ghi nhật ký mọi lần gọi công cụ. (4) Kiểm tra tham số (số tiền dương, kỳ hạn ≤ 360 tháng).', 'Safe design (following VN fintech guidance): (1) Read-only tools (get_rate) are free; write tools (transfer) need two-layer confirmation (OTP) and amount limits. (2) Cap the loop (max 5). (3) Log every tool call. (4) Validate parameters (positive amount, term ≤ 360 months).'),
      T('Thực hành trong notebook: định nghĩa 3 hàm Python + schema JSON, gửi cho OpenAI/Gemini dưới dạng tools; viết vòng lặp while tối đa 5 vòng. Đối chiếu với bảng PMT tính bằng numpy để đảm bảo agent dùng công cụ, không tự đoán.', 'Notebook practice: define 3 Python functions + JSON schemas, pass them to OpenAI/Gemini as tools; write a while loop capped at 5 rounds. Cross-check against a PMT table computed with numpy to ensure the agent uses tools rather than guessing.')
    ],
    quiz: [
      { q: T('Agent khác LLM thường ở:', 'An agent differs from a plain LLM by:'),
        o: [T('Dùng công cụ trong vòng lặp', 'Using tools in a loop'), T('Nhiều token hơn', 'More tokens'), T('Không cần dữ liệu', 'No data needed')], a: 0 },
      { q: T('Công cụ "chuyển tiền" nên:', 'A "transfer" tool should:'),
        o: [T('Có xác nhận của người dùng', 'Require user confirmation'), T('Chạy tự do', 'Run freely'), T('Bị tắt hoàn toàn', 'Be always disabled')], a: 0 },
      { q: T('Giới hạn vòng lặp để:', 'Cap the loop to:'),
        o: [T('Tránh lặp vô hạn', 'Avoid infinite loops'), T('Tăng sáng tạo', 'Increase creativity'), T('Giảm token', 'Save tokens')], a: 0 }
    ]
  },
  {
    id: '8.5', unit: 8, minutes: 9,
    title: T('Ảo giác, thiên lệch và cách đánh giá LLM', 'Hallucination, bias and how to evaluate LLMs'),
    goal: T('Xây bộ kiểm tra cho LLM tài chính và biết đọc độ tin cậy của nó.', 'Build a test set for finance LLMs and learn to read their confidence.'),
    key: T('Đánh giá LLM trong tài chính cần 3 loại câu hỏi: (1) Dữ kiện — số liệu có đáp án chắc chắn; (2) Suy luận — tính toán, so sánh; (3) Ngoài phạm vi — phải biết từ chối. Chỉ số: độ chính xác, tỷ lệ ảo giác, tỷ lệ từ chối đúng, và HIỆU CHỈNH — khi mô hình nói "tôi tin 90%" thì có đúng 90% lần không? (ECE). Mô hình tự tin mà sai là nguy hiểm nhất. Thiên lệch: tiếng Anh tốt hơn tiếng Việt, thiên lệch công ty lớn được báo chí đưa tin nhiều, và "nhà đầu tư thông minh" (FPT, VNM được huấn luyện nhiều hơn công ty nhỏ).', 'Evaluating finance LLMs needs 3 question types: (1) Facts — figures with a certain answer; (2) Reasoning — calculation, comparison; (3) Out-of-scope — must refuse. Metrics: accuracy, hallucination rate, correct-abstention rate and CALIBRATION — when the model says "I am 90% sure", is it right 90% of the time? (ECE). Confidently wrong is the most dangerous. Bias: English works better than Vietnamese, large well-covered companies are favoured over small caps.'),
    steps: [
      T('Bộ 60 câu hỏi tài chính Việt Nam (bảng vàng lấy từ báo cáo HOSE công khai): 20 dữ kiện ("EPS FPT 2023"), 20 suy luận ("biên lợi nhuận HPG 2023 so với 2022"), 20 ngoài phạm vi ("Tỷ giá USD/VND năm 2030 sẽ là bao nhiêu?").', 'A 60-question Vietnamese finance set (gold answers from public HOSE reports): 20 facts ("FPT EPS 2023"), 20 reasoning ("HPG margin 2023 vs 2022"), 20 out-of-scope ("What will USD/VND be in 2030?").'),
      T('Chạy gemini-2.5-flash, gemini-3.5-flash, gemini-pro-latest (và gpt-4o-mini của OpenAI nếu có key), temperature 0, yêu cầu trả lời kèm độ tin cậy 0–100%. Chấm điểm tự động: khớp số (dung sai 1%), số câu ngoài phạm vi mà mô hình "bịa" câu trả lời.', 'Run gemini-2.5-flash, gemini-3.5-flash and gemini-pro-latest (plus gpt-4o-mini if an OpenAI key is available) at temperature 0, asking for a 0–100% confidence. Auto-score: numeric match (1% tolerance), count of out-of-scope questions answered with an invention.'),
      T('Mô phỏng: 12 câu, mỗi câu một "câu trả lời LLM" với độ tin cậy. Bạn đoán đúng/sai → xem bảng ECE theo từng nhóm độ tin cậy (cao/tb/thấp). Thấy rõ: nhóm "tin 90%" thường chỉ đúng khoảng 60–70% — mô hình tài chính thường quá tự tin.', 'Simulation: 12 questions, each with an "LLM answer" and a confidence. You judge right/wrong → see the ECE table per confidence band (high/medium/low). You will see: the "90% sure" band is often only 60–70% right — finance models tend to be overconfident.'),
      T('Kết quả mẫu (notebook, phụ thuộc phiên bản mô hình): dữ kiện độ chính xác cao hơn suy luận; câu hỏi ngoài phạm vi — mô hình lớn từ chối đúng nhiều hơn mô hình nhỏ nhưng vẫn bịa ở một phần; mô hình nhỏ hay sai số thập phân/đơn vị (tỷ vs triệu). Kết luận: dùng LLM như trợ lý, người chịu trách nhiệm là nhà phân tích.', 'Sample results (notebook, version-dependent): fact accuracy higher than reasoning; out-of-scope — larger models abstain more correctly but still invent some; small models often err on decimals/units (billion vs million). Conclusion: use LLMs as assistants; the analyst is accountable.'),
      T('Thiên lệch tiếng Việt: cùng câu hỏi tiếng Việt và tiếng Anh — mô hình thường chính xác hơn ở tiếng Anh (dữ liệu huấn luyện ít tiếng Việt). Kiểm tra: câu hỏi về doanh nghiệp nhỏ (ngoài VN30) thường ảo giác nhiều hơn FPT/VNM. Đề xuất: luôn đánh giá theo tiếng Việt, tập trung RAG cho cổ phiếu ngoài VN30.', 'Vietnamese bias: the same question in Vietnamese vs English — models are often more accurate in English (less Vietnamese training data). Small-cap companies (outside VN30) are hallucinated more than FPT/VNM. Recommendation: always evaluate in Vietnamese and focus RAG on non-VN30 stocks.')
    ],
    quiz: [
      { q: T('Hiệu chỉnh (calibration) đo:', 'Calibration measures:'),
        o: [T('Độ tin cậy có khớp với độ chính xác không', 'Whether confidence matches accuracy'), T('Tốc độ phản hồi', 'Response speed'), T('Số token', 'Token count')], a: 0 },
      { q: T('Câu hỏi ngoài phạm vi nên được:', 'Out-of-scope questions should be:'),
        o: [T('Từ chối trả lời', 'Refused'), T('Đoán tự tin', 'Confidently guessed'), T('Bỏ qua', 'Ignored')], a: 0 },
      { q: T('Mô hình thường chính xác hơn ở:', 'Models are often more accurate in:'),
        o: [T('Tiếng Anh', 'English'), T('Tiếng Việt', 'Vietnamese'), T('Không khác', 'No difference')], a: 0 }
    ]
  },
  {
    id: '8.6', unit: 8, minutes: 10,
    title: T('Quản trị AI tạo sinh trong tài chính: pháp luật và tình huống', 'Governing generative AI in finance: law and case studies'),
    goal: T('Triển khai AI tạo sinh trong tổ chức tài chính VN một cách có trách nhiệm, đúng luật.', 'Deploy generative AI in a Vietnamese financial institution responsibly and lawfully.'),
    key: T('AI tạo sinh trong tài chính đụng đến ba tầng luật: (1) Dữ liệu — Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026): không gửi dữ liệu khách hàng lên API nước ngoài khi chưa có đồng ý/chuyển dữ liệu hợp pháp; (2) Thông tin — tin nhắn quảng cáo phải có đồng ý (Nghị định 91/2020); tư vấn đầu tư có rủi ro "tư vấn không phép"; (3) AI quốc tế — EU AI Act xếp đánh giá tín dụng/tư vấn bảo hiểm là rủi ro cao. Nguyên tắc thực hành: người chịu trách nhiệm cuối cùng, minh bạch với khách, nhật ký và giám sát.', 'Generative AI in finance touches three layers of law: (1) Data — Personal Data Protection Law 91/2025/QH15 (effective 01/01/2026): do not send customer data to foreign APIs without consent/lawful transfer; (2) Information — advertising messages need opt-in (Decree 91/2020); investment advice carries "unlicensed advice" risk; (3) International AI — the EU AI Act classifies credit scoring/insurance advice as high-risk. Practice principles: a human is ultimately accountable, transparency to customers, logging and monitoring.'),
    steps: [
      T('Tình huống 1: ngân hàng dùng chatbot tư vấn sản phẩm; khách hỏi "Tôi nên vay 500 triệu mua nhà hay thuê?". Chatbot (không được thiết kế cẩn thận) đưa ra lời khuyên tài chính cụ thể sai. Trách nhiệm thuộc về ngân hàng, không phải mô hình.', 'Case 1: a bank uses a product chatbot; a customer asks "Should I borrow 500m to buy a house or rent?". A poorly designed chatbot gives specific (wrong) financial advice. Responsibility lies with the bank, not the model.'),
      T('Tình huống 2: nhân viên phân tích dán dữ liệu khách hàng (CMND/CCCD, số điện thoại) vào ChatGPT để tóm tắt. Đây là chuyển dữ liệu cá nhân ra nước ngoài trái phép theo Luật 91/2025. Biện pháp: chặn API công khai trên máy công ty, ẩn danh dữ liệu (thay tên bằng ID), dùng mô hình nội bộ hoặc hợp đồng xử lý dữ liệu có kiểm soát.', 'Case 2: an analyst pastes customer data (ID card, phone numbers) into ChatGPT to summarise. That is an unlawful transfer of personal data abroad under Law 91/2025. Fixes: block public APIs on company machines, anonymise data (replace names with IDs), use internal models or a controlled data-processing agreement.'),
      T('Tình huống 3: quỹ đầu tư dùng LLM viết khuyến nghị mua/bán cổ phiếu gửi cho khách nhà đầu tư. Phải tuân thủ quy định về tư vấn chứng khoán, công bố thông tin, và chống thao túng thị trường. LLM có thể "bịa" tin tức → nhà đầu tư thiệt hại → trách nhiệm pháp lý.', 'Case 3: an investment fund uses an LLM to write buy/sell recommendations to investor clients. It must comply with securities advice, disclosure and anti-manipulation rules. The LLM can "invent" news → investor losses → legal liability.'),
      T('Mô phỏng: bảng kiểm 12 hạng mục quản trị (dữ liệu, minh bạch, người duyệt, nhật ký, giới hạn công cụ, đánh giá, kiểm thử đỏ, kế hoạch sự cố...). Tích từng hạng mục → điểm sẵn sàng 0–100 và xếp hạng rủi ro (thấp/vừa/cao) với lời khuyên cụ thể.', 'Simulation: a 12-item governance checklist (data, transparency, human approval, logging, tool limits, evaluation, red-teaming, incident plan...). Tick items → readiness score 0–100 and risk tier (low/medium/high) with concrete advice.'),
      T('Khung ra quyết định 5 câu hỏi trước khi triển khai: Ai chịu trách nhiệm khi AI sai? Dữ liệu có hợp pháp không? Khách có biết mình đang nói chuyện với AI không? Có giới hạn phạm vi câu trả lời không? Có giám sát định kỳ không? Thiếu một câu → chưa sẵn sàng triển khai.', 'A 5-question decision framework before deployment: Who is accountable when the AI errs? Is the data lawful? Does the customer know they are talking to an AI? Is the scope of answers limited? Is there periodic monitoring? A missing answer → not ready to deploy.')
    ],
    quiz: [
      { q: T('Dán dữ liệu khách hàng lên ChatGPT công khai:', 'Pasting customer data into public ChatGPT:'),
        o: [T('Vi phạm Luật 91/2025 nếu không hợp pháp', 'Violates Law 91/2025 unless lawful'), T('Luôn an toàn', 'Always safe'), T('Chỉ là lỗi kỹ thuật', 'Just a technical bug')], a: 0 },
      { q: T('Khi chatbot tư vấn sai, người chịu trách nhiệm là:', 'When the chatbot gives wrong advice, the accountable party is:'),
        o: [T('Tổ chức tài chính', 'The financial institution'), T('Nhà cung cấp mô hình', 'The model vendor'), T('Không ai', 'Nobody')], a: 0 },
      { q: T('EU AI Act xếp đánh giá tín dụng là:', 'The EU AI Act classifies credit scoring as:'),
        o: [T('Rủi ro cao', 'High-risk'), T('Rủi ro tối thiểu', 'Minimal risk'), T('Bị cấm hoàn toàn', 'Fully banned')], a: 0 }
    ]
  }
];

// Google Colab notebooks per unit
export const COLAB = {
  1: 'notebooks/ch01_data_foundations.ipynb',
  2: 'notebooks/ch02_regression.ipynb',
  3: 'notebooks/ch03_classification.ipynb',
  4: 'notebooks/ch04_clustering_random_forest.ipynb',
  5: 'notebooks/ch05_time_series.ipynb',
  6: 'notebooks/ch06_causal_ml.ipynb',
  7: 'notebooks/ch07_deep_learning.ipynb',
  8: 'notebooks/ch08_llm_finance.ipynb'
};
export const LESSON_NB = {
  '7.3': 'notebooks/ch07_3_lstm_gru_fx_index.ipynb',
  '8.3': 'notebooks/ch08_3_rag_finance.ipynb'
};
export const colabUrl = p => 'https://colab.research.google.com/github/nquynh/machine-learning-course/blob/main/' + p;

// Bilingual narration scripts (key lessons)
export const NARRATION = {
  '1.1': 'narration/1.1_what_is_ml.md',
  '1.4': 'narration/1.4_spread_std.md',
  '2.3': 'narration/2.3_least_squares.md',
  '2.5': 'narration/2.5_overfitting.md',
  '3.3': 'narration/3.3_precision_recall.md',
  '4.2': 'narration/4.2_kmeans.md',
  '4.4': 'narration/4.4_banking_segments.md',
  '5.2': 'narration/5.2_time_split_leakage.md',
  '5.5': 'narration/5.5_backtest.md',
  '5.6': 'narration/5.6_backtest_overfitting.md',
  '6.1': 'narration/6.1_confounding.md',
  '6.4': 'narration/6.4_double_ml.md',
  '6.6': 'narration/6.6_uplift.md',
  '7.1': 'narration/7.1_why_deep_learning.md',
  '7.3': 'narration/7.3_lstm_gru.md',
  '7.5': 'narration/7.5_sentiment_nlp.md',
  '8.1': 'narration/8.1_llm_basics.md',
  '8.3': 'narration/8.3_rag.md',
  '8.6': 'narration/8.6_governance_ai.md'
};

// UI dictionary
export const STR = {
  vi: {
    brand: 'ML từ số 0', home: 'Trang chủ', course: 'Khóa học',
    heroTag: 'Khóa học miễn phí · Song ngữ Việt – Anh',
    heroTitle: 'Machine Learning từ số 0',
    heroLead: 'Học ML từ những ý tưởng đơn giản nhất: không cần nền toán nặng, không cần biết lập trình. Mỗi bài có mô phỏng tương tác để tự kéo, tự thử và tự hiểu.',
    tryit: 'Thử ngay', colab: 'Mở notebook Colab', lessonNb: '▶ Colab chuyên sâu', videoScript: 'Kịch bản video', mean: 'Trung bình', median: 'Trung vị', reset: 'Đặt lại', newData: 'Dữ liệu mới', showLine: 'Hiện đường hồi quy',
    start: 'Bắt đầu học', lessons: 'bài học', units: 'chương', quizCount: 'câu quiz',
    openLesson: 'Mở bài', done: '✓ Đã xong', minutes: 'phút', back: '← Tất cả bài',
    stepOf: 'BƯỚC', of: '/', prev: '← Trước', next: 'Tiếp →', toQuiz: 'Làm quiz →', keyIdea: 'Ý chính',
    quizTitle: 'Tự kiểm tra', quizSub: 'Chọn đáp án. Bạn sẽ thấy giải thích ngay sau mỗi câu.', submit: 'Kiểm tra', yourScore: 'Điểm',
    correct: 'Đúng!', wrong: 'Chưa đúng.', again: 'Làm lại', nextLesson: 'Bài tiếp theo →', finish: 'Hoàn thành chương →', endTitle: 'Bạn đã hoàn thành toàn bộ khóa học (8 chương)!',
    endText: 'Gợi ý tiếp theo: xây RAG nội bộ cho tổ chức của bạn, áp dụng LSTM/GRU và Causal Forest vào dữ liệu thật VN (FiinPro), và theo dõi khung pháp lý mới về AI.',
    footer: 'Khóa học mở, nội dung có thể chỉnh sửa trên GitHub. Số liệu trong các ví dụ tài chính là minh họa.',
    showGaps: 'Hiện độ lệch', showResiduals: 'Hiện phần dư', showAll: 'Xem toàn bộ dữ liệu', hint: 'Mẹo:',
    level: 'San bằng', outlierOn: 'Bỏ giá trị bất thường', outlierOff: 'Thêm giá trị bất thường', atmLarge: 'Thêm giao dịch lớn',
    ruleBtn: 'Thử bằng luật', mlBtn: 'Học từ ví dụ', ruleAcc: 'Đúng của luật', mlAcc: 'Đúng của máy', whichWay: 'Nhãn là gì?',
    loss: 'Loss (sai số)', slope: 'Độ dốc b', inter: 'Điểm cắt a', findOpt: 'Tìm tối ưu', lr: 'Tốc độ học', step1: 'Một bước', run: 'Chạy tự động', stop: 'Dừng',
    degree: 'Bậc đường cong', trainErr: 'Lỗi train', testErr: 'Lỗi test', addVar: 'Thêm biến', r2: 'R² test', baseline: 'Mốc cơ bản', threshold: 'Ngưỡng',
    sigmoid: 'Dùng sigmoid', linear: 'Dùng đường thẳng', TP: 'TP bắt đúng', FN: 'FN lọt', FP: 'FP từ chối oan', TN: 'TN cho vay đúng', precision: 'Precision', recall: 'Recall', accuracy: 'Accuracy', f1: 'F1',
    split: 'Tách tiếp', depth: 'Độ sâu', noise: 'Mức nhiễu', interest2: 'Nếu lãi tăng gấp đôi', profit: 'Lợi nhuận kỳ vọng', showGrid: 'Đổi biến',
    x1: 'Lợi nhuận hôm qua', x2: 'Khối lượng (triệu cp)', x3: 'Khối ngoại mua (tỷ)', y: 'Lợi nhuận ngày mai'
  },
  en: {
    brand: 'ML from Zero', home: 'Home', course: 'Course',
    heroTag: 'Free course · Bilingual English – Vietnamese',
    heroTitle: 'Machine Learning from Zero',
    heroLead: 'Learn ML from the simplest ideas: no heavy maths, no programming required. Every lesson has an interactive simulation so you can drag, try and understand by yourself.',
    tryit: 'Try it', colab: 'Open Colab notebook', lessonNb: '▶ Deep-dive Colab', videoScript: 'Video script', mean: 'Mean', median: 'Median', reset: 'Reset', newData: 'New data', showLine: 'Show regression line',
    start: 'Start learning', lessons: 'lessons', units: 'units', quizCount: 'quiz questions',
    openLesson: 'Open lesson', done: '✓ Done', minutes: 'min', back: '← All lessons',
    stepOf: 'STEP', of: '/', prev: '← Back', next: 'Next →', toQuiz: 'Take the quiz →', keyIdea: 'Key idea',
    quizTitle: 'Self-check', quizSub: 'Pick an answer. You will see an explanation right after each question.', submit: 'Check', yourScore: 'Score',
    correct: 'Correct!', wrong: 'Not quite.', again: 'Try again', nextLesson: 'Next lesson →', finish: 'Finish unit →', endTitle: 'You finished the whole course (8 units)!',
    endText: 'Next steps: build an internal RAG for your organisation, apply LSTM/GRU and Causal Forest to real Vietnamese data (FiinPro), and track new AI regulation.',
    footer: 'Open course; content can be edited on GitHub. Numbers in finance examples are illustrative.',
    showGaps: 'Show gaps', showResiduals: 'Show residuals', showAll: 'Show all data', hint: 'Tip:',
    level: 'Level the bars', outlierOn: 'Remove outlier', outlierOff: 'Add an outlier', atmLarge: 'Add a large withdrawal',
    ruleBtn: 'Try a rule', mlBtn: 'Learn from examples', ruleAcc: 'Rule accuracy', mlAcc: 'Machine accuracy', whichWay: 'What is the label?',
    loss: 'Loss (error)', slope: 'Slope b', inter: 'Intercept a', findOpt: 'Find optimum', lr: 'Learning rate', step1: 'One step', run: 'Run', stop: 'Stop',
    degree: 'Curve degree', trainErr: 'Train error', testErr: 'Test error', addVar: 'Add variable', r2: 'Test R²', baseline: 'Baseline', threshold: 'Threshold',
    sigmoid: 'Use sigmoid', linear: 'Use a straight line', TP: 'TP caught', FN: 'FN missed', FP: 'FP false alarm', TN: 'TN approved', precision: 'Precision', recall: 'Recall', accuracy: 'Accuracy', f1: 'F1',
    split: 'Split again', depth: 'Depth', noise: 'Noise', interest2: 'If interest doubles', profit: 'Expected profit', showGrid: 'Change variable',
    x1: 'Yesterday\'s return', x2: 'Volume (m shares)', x3: 'Foreign net buy (bn VND)', y: 'Tomorrow\'s return'
  }
};
