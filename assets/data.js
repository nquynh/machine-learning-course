// data.js — bilingual course content (Vietnamese is the default language).
export const UNITS = [
  { id: 1, title: { vi: 'Nền tảng dữ liệu', en: 'Data Foundations' },
    sub: { vi: 'Hiểu dữ liệu trước khi học máy', en: 'Understand data before you let machines learn' } },
  { id: 2, title: { vi: 'Hồi quy: dự đoán con số', en: 'Regression: predicting numbers' },
    sub: { vi: 'Từ đường thẳng đơn giản đến cách máy "tự tìm" lời giải', en: 'From a simple line to how machines find a solution by themselves' } },
  { id: 3, title: { vi: 'Phân loại: dự đoán nhãn', en: 'Classification: predicting categories' },
    sub: { vi: 'Vay được duyệt hay không? Email này có phải lừa đảo không?', en: 'Will the loan be approved? Is this email a scam?' } }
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
  }
];

// UI dictionary
export const STR = {
  vi: {
    brand: 'ML từ số 0', home: 'Trang chủ', course: 'Khóa học',
    heroTag: 'Khóa học miễn phí · Song ngữ Việt – Anh',
    heroTitle: 'Machine Learning từ số 0',
    heroLead: 'Học ML từ những ý tưởng đơn giản nhất: không cần nền toán nặng, không cần biết lập trình. Mỗi bài có mô phỏng tương tác để tự kéo, tự thử và tự hiểu.',
    tryit: 'Thử ngay', mean: 'Trung bình', median: 'Trung vị', reset: 'Đặt lại', newData: 'Dữ liệu mới', showLine: 'Hiện đường hồi quy',
    start: 'Bắt đầu học', lessons: 'bài học', units: 'chương', quizCount: 'câu quiz',
    openLesson: 'Mở bài', done: '✓ Đã xong', minutes: 'phút', back: '← Tất cả bài',
    stepOf: 'BƯỚC', of: '/', prev: '← Trước', next: 'Tiếp →', toQuiz: 'Làm quiz →', keyIdea: 'Ý chính',
    quizTitle: 'Tự kiểm tra', quizSub: 'Chọn đáp án. Bạn sẽ thấy giải thích ngay sau mỗi câu.', submit: 'Kiểm tra', yourScore: 'Điểm',
    correct: 'Đúng!', wrong: 'Chưa đúng.', again: 'Làm lại', nextLesson: 'Bài tiếp theo →', finish: 'Hoàn thành chương →', endTitle: 'Bạn đã hoàn thành bản MVP!',
    endText: 'Tiếp theo khóa học sẽ được mở rộng: clustering, random forest nâng cao, mạng nơ-ron, ML nhân quả (causal ML) và dữ liệu thị trường VN.',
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
    tryit: 'Try it', mean: 'Mean', median: 'Median', reset: 'Reset', newData: 'New data', showLine: 'Show regression line',
    start: 'Start learning', lessons: 'lessons', units: 'units', quizCount: 'quiz questions',
    openLesson: 'Open lesson', done: '✓ Done', minutes: 'min', back: '← All lessons',
    stepOf: 'STEP', of: '/', prev: '← Back', next: 'Next →', toQuiz: 'Take the quiz →', keyIdea: 'Key idea',
    quizTitle: 'Self-check', quizSub: 'Pick an answer. You will see an explanation right after each question.', submit: 'Check', yourScore: 'Score',
    correct: 'Correct!', wrong: 'Not quite.', again: 'Try again', nextLesson: 'Next lesson →', finish: 'Finish unit →', endTitle: 'You finished the MVP!',
    endText: 'Next, the course will expand: clustering, advanced random forests, neural networks, causal ML and Vietnamese market data.',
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
