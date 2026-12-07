// CSDL Study Lab — deterministic bank, generated practice examples based on uploaded course materials.
function buildQuestionBank(legacy) {
  let seed=19483721;
  const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
  const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
  const unique=a=>[...new Set(a)];
  const range=n=>Array.from({length:n},(_,i)=>i);
  const pick=a=>a[rand(a.length)];
  const pools=Array.from({length:11},()=>[]);
  const seen=new Set(legacy.map(x=>x.q.normalize("NFC").trim().toLowerCase()));
  const src={1:"Nhập môn CSDL · Chương 1",2:"C2_1.pptx · ER; Nhập môn CSDL · Chương 2–3",3:"C3_2.pptx · Đại số quan hệ",4:"C4_1.pptx; Daisoquanhe.ppt · Phụ thuộc hàm và chuẩn hóa",5:"Giáo trình thực hành CSDL · Bài 1–2",6:"Giáo trình thực hành CSDL · Bài 3–4",7:"Giáo trình thực hành CSDL · Bài 5",8:"Giáo trình thực hành CSDL · Bài 6; đề thực hành 2025–2026",9:"Giáo trình thực hành CSDL · Bài 7–8; đề thực hành 2025–2026",10:"Giáo trình thực hành CSDL · Bài 9–10"};
  const add=(topic,family,q,correct,wrong,exp,source=src[topic])=>{
    q=q.trim();correct=String(correct);const opts=[correct,...unique(wrong.map(String)).filter(x=>x!==correct&&x.trim()).slice(0,3)];
    const key=q.normalize("NFC").toLowerCase();
    if(opts.length!==4||seen.has(key)||!exp)return false;
    seen.add(key);pools[topic].push({topic,q,opts,exp,source,family});return true;
  };
  const num=(t,f,q,c,e,alts=[],source)=>add(t,f,q,c,unique([...alts,c+1,c-1,c+2,c+3,c+5,c*2]).filter(v=>v!==c),e,source);
  const manual=(t,rows)=>rows.trim().split('\n').filter(Boolean).forEach((r,i)=>{const [q,c,w1,w2,w3,e]=r.split('|');if(!add(t,'Lý thuyết '+i,q,c,[w1,w2,w3],e))throw Error('Invalid manual '+t+' '+i)});
  manual(1,`
Một trường lưu thông tin sinh viên, điểm và môn học. Phần thực tế được hệ thống phản ánh được gọi là gì?|Thế giới nhỏ (miniworld)|Lược đồ vật lý|Từ điển dữ liệu|Khung nhìn|Thế giới nhỏ là phạm vi thực tế được CSDL mô tả.
Một tập các tệp ngẫu nhiên không có quan hệ logic có nhất thiết là một CSDL theo giáo trình không?|Không, thiếu liên hệ logic và ý nghĩa chung|Có, chỉ cần các tệp trên máy tính|Có, nếu có nhiều bản ghi|Có, nếu tên tệp khác nhau|CSDL biểu thị các dữ liệu liên quan, có ý nghĩa.
Tập hợp CSDL cùng hệ quản trị CSDL được gọi chung là gì?|Hệ cơ sở dữ liệu|Hệ điều hành|Mô hình ER|Từ điển dữ liệu|Hệ CSDL gồm dữ liệu và hệ quản trị.
Đặc tả cấu trúc, kiểu dữ liệu và ràng buộc trước khi nhập dữ liệu thuộc công việc nào?|Định nghĩa CSDL|Xây dựng dữ liệu|Truy vấn dữ liệu|Cập nhật dữ liệu|Định nghĩa mô tả lược đồ và các ràng buộc.
Đưa dữ liệu đã thu thập vào phương tiện lưu trữ được DBMS kiểm soát là giai đoạn nào?|Xây dựng CSDL|Định nghĩa CSDL|Thiết kế khung nhìn|Truy vấn dữ liệu|Xây dựng là quá trình lưu trữ dữ liệu thực.
Lập báo cáo tổng hợp từ dữ liệu đã lưu thuộc chức năng nào?|Thao tác CSDL|Đặc tả kiểu dữ liệu|Định nghĩa miền|Thiết kế vật lý|Truy vấn, cập nhật và báo cáo là các thao tác trên CSDL.
Một nhân viên chuyển phòng và hồ sơ được sửa theo. Tính chất nào của CSDL được thể hiện?|Phản ánh thay đổi của thế giới nhỏ|Lược đồ phải thay đổi mỗi ngày|Mọi dữ liệu đều bất biến|CSDL không cần mục đích sử dụng|Trạng thái cần phản ánh trung thực thực tế.
Vì sao CSDL quản lý thư viện khác CSDL quản lý lương?|Mỗi CSDL được thiết kế cho mục đích và nhóm người dùng xác định|Mỗi CSDL phải có số bản ghi giống nhau|Mỗi CSDL phải dùng một DBMS khác|CSDL không phụ thuộc phạm vi nghiệp vụ|Mục đích và phạm vi quyết định nội dung dữ liệu.
Từ điển dữ liệu giúp phần mềm tìm kiếm thông tin nào?|Định nghĩa cấu trúc và liên kết dữ liệu|Chỉ các bản ghi điểm thi|Chỉ kết quả truy vấn cuối cùng|Chỉ các tệp sao lưu|Từ điển lưu siêu dữ liệu.
Thay đổi cách lưu trữ tệp mà ứng dụng truy vấn logic không phải đổi là mục tiêu nào?|Độc lập dữ liệu vật lý|Độc lập dữ liệu logic|Dư thừa dữ liệu|Tách khung nhìn người dùng|Độc lập vật lý cho phép đổi mức trong mà không đổi mức quan niệm.
Sửa lược đồ quan niệm mà khung nhìn không cần đổi là dạng độc lập nào?|Độc lập dữ liệu logic|Độc lập dữ liệu vật lý|Toàn vẹn tham chiếu|Đồng bộ hóa giao dịch|Độc lập logic liên quan mức quan niệm và mức ngoài.
Mức kiến trúc nào mô tả cách bản ghi được lưu trên thiết bị?|Mức trong|Mức ngoài|Mức quan niệm|Mức ứng dụng người dùng|Mức trong mô tả tổ chức lưu trữ vật lý.
Mức nào mô tả cấu trúc chung của toàn bộ CSDL cho cộng đồng người dùng?|Mức quan niệm|Mức ngoài|Mức trong|Mức tệp vật lý|Mức quan niệm là lược đồ chung.
Mức nào mô tả phần dữ liệu mà từng nhóm người dùng quan tâm?|Mức ngoài|Mức trong|Mức quan niệm|Mức đĩa|Mức ngoài cung cấp các khung nhìn.
Giảng viên chỉ xem điểm môn mình phụ trách; sinh viên chỉ xem điểm của mình. Cấu trúc thích hợp nhất là gì?|Các khung nhìn ngoài khác nhau|Hai bản sao bắt buộc của toàn bộ CSDL|Một cấu trúc vật lý riêng cho mỗi điểm|Một miền giá trị chung cho mọi thuộc tính|Khung nhìn giới hạn và trình bày dữ liệu theo nhu cầu.
Ai xác định yêu cầu dữ liệu và tổ chức cấu trúc để biểu diễn chúng?|Người thiết kế CSDL|Người dùng cuối đơn thuần|Người vận hành phần cứng|Người nhập liệu đơn thuần|Người thiết kế xác định nội dung và cấu trúc.
Người viết chương trình nhập điểm sử dụng các thao tác DBMS là vai trò nào?|Người lập trình ứng dụng|DBA trong mọi trường hợp|Người thiết kế phần cứng|Người dùng vãng lai|Lập trình viên xây dựng chương trình truy cập CSDL.
Người chỉ sử dụng giao diện có sẵn để tra cứu sách là nhóm nào?|Người dùng cuối|Người thiết kế lược đồ|Người phát triển DBMS|Người quản trị thiết bị|Người dùng cuối khai thác hệ thống.
Lệnh truy vấn lấy điểm của một sinh viên thuộc nhóm ngôn ngữ nào?|DML|DDL|Ngôn ngữ mô tả lưu trữ vật lý|Ngôn ngữ mô tả khung nhìn thuần túy|DML dùng cho thao tác và truy vấn dữ liệu.
CREATE TABLE thay đổi thành phần nào của hệ CSDL?|Lược đồ dữ liệu|Chỉ giá trị một bộ có sẵn|Chỉ khung nhìn màn hình|Chỉ báo cáo in|Tạo bảng là định nghĩa cấu trúc.
UPDATE sửa điểm của một sinh viên thường làm thay đổi gì?|Trạng thái quan hệ|Tên kiểu dữ liệu|Lược đồ quan niệm bắt buộc|Kiến trúc ba mức|UPDATE thay đổi dữ liệu, không nhất thiết đổi cấu trúc.
Hai thời điểm cùng lược đồ SINHVIEN nhưng số bản ghi khác nhau. Nhận xét nào đúng?|Cùng lược đồ, khác trạng thái|Khác lược đồ bắt buộc|Cùng trạng thái vì cùng tên bảng|Không thể biểu diễn bằng CSDL|Trạng thái là các bộ đang tồn tại tại từng thời điểm.
Mô hình dữ liệu cần mô tả đồng thời điều gì?|Cấu trúc, thao tác và ràng buộc|Chỉ hình thức tệp|Chỉ giao diện báo cáo|Chỉ số lượng bảng|Mô hình cung cấp khái niệm về cấu trúc, thao tác và ràng buộc.
Mô hình dữ liệu quan niệm dùng khái niệm gần với cách người dùng nhận thức thực tế là ví dụ nào?|Mô hình thực thể–liên kết|Tổ chức trang đĩa|Chỉ mục vật lý|Địa chỉ bộ nhớ|ER dùng thực thể, thuộc tính, liên kết.
Mô hình quan hệ biểu diễn dữ liệu logic chủ yếu dưới dạng nào?|Các quan hệ gồm bộ và thuộc tính|Các địa chỉ vật lý của tệp|Các cửa sổ báo cáo|Các trang bộ nhớ không có cấu trúc|Quan hệ được biểu diễn dưới dạng bảng.
Hệ thống cấp quyền không cho sinh viên sửa bảng điểm nhằm bảo đảm chức năng nào?|Bảo mật và riêng tư|Tăng dư thừa|Tăng số lược đồ vật lý|Loại bỏ mọi khung nhìn|DBMS kiểm soát quyền truy cập.
Sau sự cố hệ thống, phục hồi dữ liệu từ bản sao lưu là chức năng nào?|Sao lưu và phục hồi|Phép chiếu quan hệ|Thiết kế ER|Định nghĩa miền|DBMS hỗ trợ phục hồi sau lỗi.
Hai người đồng thời cập nhật dữ liệu cần chức năng gì của DBMS?|Điều khiển truy cập đồng thời|Tăng số bản sao không kiểm soát|Loại bỏ ràng buộc khóa|Đổi tên mọi bảng|Điều khiển đồng thời giúp duy trì tính đúng đắn.
Ràng buộc điểm từ 0 đến 10 nhằm bảo đảm điều gì?|Tính toàn vẹn dữ liệu|Tăng mức dư thừa|Độc lập vật lý|Thay đổi khung nhìn ngoài|Ràng buộc kiểm soát dữ liệu hợp lệ.
Tại sao cách quản lý bằng các tệp riêng của từng ứng dụng dễ phát sinh bất nhất?|Cùng thông tin có thể được lưu và sửa không đồng bộ ở nhiều nơi|Mỗi tệp bắt buộc có khóa ngoài|Tệp luôn không cho dữ liệu trùng|Mọi ứng dụng tự động chia sẻ dữ liệu|Dư thừa không kiểm soát gây bất nhất.
Một bảng khách hàng được dùng chung bởi nhiều chương trình thay vì mỗi chương trình một bản riêng. Lợi ích chính là gì?|Hạn chế dư thừa không kiểm soát|Loại bỏ nhu cầu kiểm soát quyền|Không cần duy trì toàn vẹn|Không cần cập nhật dữ liệu|Chia sẻ dữ liệu hạn chế các bản sao không cần thiết.
Một hệ CSDL có thể có nhiều khung nhìn ngoài nhưng bao nhiêu lược đồ quan niệm chung trong kiến trúc ba mức?|Một lược đồ quan niệm chung|Bắt buộc một cho mỗi người dùng|Không có lược đồ quan niệm|Một cho mỗi bản ghi|Mức quan niệm mô tả toàn bộ CSDL.
Chuyển dữ liệu giữa cách biểu diễn mức ngoài và mức quan niệm dựa vào gì?|Ánh xạ giữa các mức lược đồ|Phép xóa toàn bộ dữ liệu|Đổi tên tệp sao lưu|Tạo lại mọi bản ghi|Ánh xạ chuyển yêu cầu giữa các mức.
Những dữ liệu mô tả các bảng trong danh mục hệ thống khác dữ liệu nghiệp vụ thế nào?|Chúng mô tả cấu trúc dữ liệu thay vì sự kiện nghiệp vụ|Chúng là mọi kết quả SELECT|Chúng chỉ là dữ liệu nhị phân|Chúng là bản sao lưu không có cấu trúc|Danh mục hệ thống lưu siêu dữ liệu.
Khi yêu cầu nghiệp vụ bổ sung một thuộc tính chưa được biểu diễn, thành phần nào cần xem xét thay đổi?|Lược đồ CSDL|Chỉ số lượng người dùng|Chỉ thời điểm sao lưu|Chỉ giá trị của khóa chính|Thông tin mới có thể đòi hỏi sửa cấu trúc lược đồ.
Hệ quản trị phổ dụng khác phần mềm CSDL chuyên dụng chủ yếu ở điểm nào?|Có thể phục vụ nhiều ứng dụng khác nhau|Không cần lưu trữ dữ liệu|Không cung cấp truy vấn|Chỉ chạy một nghiệp vụ duy nhất|DBMS phổ dụng hỗ trợ nhiều ứng dụng.
Trong quy trình thiết kế, cần làm gì trước khi chọn cấu trúc lưu trữ chi tiết?|Thu thập và phân tích yêu cầu dữ liệu|Xóa tất cả bảng|Nhập mọi dữ liệu không kiểm tra|Tạo báo cáo ngẫu nhiên|Yêu cầu nghiệp vụ là cơ sở thiết kế quan niệm.
Đâu là một ví dụ về truy vấn thay vì cập nhật?|Tìm danh sách môn sinh viên đã đăng ký|Thêm một môn học|Sửa số tín chỉ|Xóa một sinh viên|Truy vấn lấy dữ liệu mà không thay đổi trạng thái.
Một người dùng chỉ cần biết dữ liệu logic, không cần biết vị trí khối đĩa. Đặc trưng nào hỗ trợ điều này?|Trừu tượng hóa dữ liệu|Phụ thuộc dữ liệu vào chương trình|Dư thừa không kiểm soát|Loại bỏ mọi mô hình|Trừu tượng hóa che giấu chi tiết lưu trữ.
Một hệ thống nhập dữ liệu không cho giá trị vi phạm kiểu đã khai báo. Cơ chế nào đang được thực hiện?|Kiểm tra ràng buộc miền|Phép chia quan hệ|Quy tắc bắc cầu|Phép hợp tập hợp|Miền giới hạn giá trị hợp lệ của thuộc tính.
`);
  manual(10,`
Cần thêm một dòng chỉ rõ hai cột id, name vào bảng T. Câu nào đúng?|INSERT INTO T(id,name) VALUES (1,'An');|INSERT T SET (1,'An');|UPDATE T VALUES (1,'An');|ALTER TABLE T VALUES (1,'An');|INSERT INTO nêu danh sách cột và giá trị tương ứng.
Muốn sửa giá trị price của đúng sản phẩm id=12 thành 80, câu nào đúng?|UPDATE products SET price=80 WHERE id=12;|UPDATE products WHERE id=12 SET price=80;|INSERT INTO products SET price=80 WHERE id=12;|ALTER TABLE products SET price=80 WHERE id=12;|SET xác định giá trị mới, WHERE chọn dòng.
Muốn xóa đúng các đơn hàng có status='Cancelled', lệnh nào đúng?|DELETE FROM orders WHERE status='Cancelled';|DROP FROM orders WHERE status='Cancelled';|DELETE orders SET status='Cancelled';|ALTER TABLE orders WHERE status='Cancelled';|DELETE với WHERE xóa các dòng thỏa điều kiện.
Cần tăng giá của mọi sản phẩm trong bảng P thêm 10%. Câu nào đúng?|UPDATE P SET price=price*1.1;|UPDATE P SET price=1.1;|UPDATE P SET price=price+10;|INSERT INTO P(price) VALUES (1.1);|Nhân giá hiện tại với 1,1 để tăng 10%.
Trong bảng T có khóa chính id=5 đã tồn tại. INSERT thêm id=5 sẽ xảy ra gì nếu không có cơ chế xử lý trùng khóa?|Vi phạm ràng buộc khóa|Tự sinh một bảng mới|Tự xóa dòng cũ trong mọi trường hợp|Tự đổi miền của id|Khóa chính phải duy nhất.
Bảng con tham chiếu khóa cha và dùng ON DELETE CASCADE. Khi xóa dòng cha hợp lệ, điều gì xảy ra?|Các dòng con tham chiếu bị xóa theo|Các dòng con giữ nguyên khóa ngoài cũ|Mọi bảng trong CSDL bị xóa|Khóa cha được chuyển thành NULL|CASCADE thực hiện xóa lan truyền theo ràng buộc.
Bảng con có khóa ngoài cho phép NULL và ON DELETE SET NULL. Khi xóa dòng cha được tham chiếu?|Khóa ngoài của các dòng con liên quan được đặt NULL|Tất cả dòng con bị xóa|Cả bảng con bị xóa|Khóa ngoài giữ nguyên giá trị không còn cha|SET NULL bỏ tham chiếu bằng cách đặt NULL.
Một bảng con có khóa ngoài NOT NULL. Hành động ON DELETE SET NULL có phù hợp không?|Không, mâu thuẫn với yêu cầu NOT NULL|Có, NULL được đổi thành 0 mặc định|Có, tự động xóa bảng con|Có, tự động bỏ khóa chính|SET NULL đòi hỏi cột nhận được NULL.
Tạo EER Diagram từ CSDL đã cài đặt trên Workbench để chụp ảnh báo cáo cần chức năng nào?|Reverse Engineer|Forward Engineer|Export Query Results|Create User|Reverse Engineer đọc cấu trúc CSDL có sẵn.
Sau khi xây dựng mô hình EER, cần sinh các bảng trong MySQL. Thao tác phù hợp là gì?|Forward Engineer|Reverse Engineer|SELECT DISTINCT|DELETE FROM|Forward Engineer chuyển mô hình thành cấu trúc CSDL.
Muốn kiểm tra trước những dòng sẽ bị xóa bởi DELETE FROM T WHERE price<20, câu nào nên chạy?|SELECT * FROM T WHERE price<20;|DROP TABLE T;|SELECT * FROM T WHERE price>=20;|UPDATE T SET price=20;|SELECT cùng điều kiện cho thấy tập dòng mục tiêu.
UPDATE T SET x=x+1 không có WHERE tác động đến tập dòng nào nếu lệnh thành công?|Tất cả dòng hiện có|Chỉ dòng đầu tiên|Chỉ dòng khóa chính nhỏ nhất|Không có dòng nào|Không có WHERE nghĩa là không lọc dòng.
Thay đổi một khóa ngoài thành giá trị không tồn tại ở bảng cha, với FK đang được kiểm tra, dẫn tới gì?|Vi phạm toàn vẹn tham chiếu|Vi phạm 1NF vì có số|Tự sinh dòng cha trong mọi trường hợp|Tự động bỏ FK|Khóa ngoài không NULL phải tham chiếu giá trị hợp lệ.
Cần giữ cấu trúc bảng T nhưng xóa mọi dòng bằng DML. Lệnh nào đúng?|DELETE FROM T;|DROP TABLE T;|ALTER TABLE T DROP id;|DROP DATABASE T;|DELETE xóa dữ liệu, không xóa định nghĩa bảng.
Khi nhập dữ liệu theo quan hệ cha–con có FK bắt buộc, thứ tự nào phù hợp?|Thêm dòng cha trước dòng con tham chiếu|Thêm dòng con trước khi có cha|Xóa dòng cha ngay sau khi thêm|Bỏ qua tất cả ràng buộc trong mọi trường hợp|Dòng cha cần tồn tại trước khi tạo tham chiếu.
Giả sử bảng T có ba dòng id 1,2,3. Lệnh DELETE FROM T WHERE id IN (1,3) thành công. Còn dòng nào?|id=2|id=1|id=3|Không còn dòng nào|Điều kiện IN chọn dòng 1 và 3 để xóa.
`);
  const domains=[
    ["BỆNH VIỆN","BỆNH NHÂN","HỒ SƠ","PHÒNG","BÁC SĨ","LẦN KHÁM","mã bệnh nhân","mã hồ sơ","ngày khám","số điện thoại"],
    ["THƯ VIỆN","ĐỘC GIẢ","THẺ","CHI NHÁNH","SÁCH","LƯỢT MƯỢN","mã độc giả","mã thẻ","ngày mượn","email"],
    ["VẬN TẢI","TÀI XẾ","GIẤY PHÉP","ĐỘI XE","XE","CHUYẾN","mã tài xế","mã giấy phép","ngày chạy","số điện thoại"],
    ["ĐÀO TẠO","SINH VIÊN","HỒ SƠ","LỚP","MÔN HỌC","ĐĂNG KÝ","mã sinh viên","mã hồ sơ","ngày đăng ký","email"],
    ["BÁN HÀNG","KHÁCH HÀNG","THẺ THÀNH VIÊN","KHU VỰC","SẢN PHẨM","GIAO DỊCH","mã khách","mã thẻ","số lượng","số điện thoại"],
    ["NHÀ MÁY","NHÂN VIÊN","HỒ SƠ","PHÂN XƯỞNG","MÁY","LƯỢT VẬN HÀNH","mã nhân viên","mã hồ sơ","số giờ","chứng chỉ"],
    ["DU LỊCH","KHÁCH","HỒ SƠ","ĐẠI LÝ","TOUR","ĐẶT TOUR","mã khách","mã hồ sơ","ngày đặt","email"],
    ["THỂ THAO","VẬN ĐỘNG VIÊN","THẺ","ĐỘI","GIẢI ĐẤU","THAM DỰ","mã vận động viên","mã thẻ","thành tích","số điện thoại"],
    ["DỰ ÁN","KỸ SƯ","HỒ SƠ","CHI NHÁNH","DỰ ÁN","PHÂN CÔNG","mã kỹ sư","mã hồ sơ","số giờ","kỹ năng"],
    ["KHÁCH SẠN","KHÁCH","THẺ","NHÓM KHÁCH","PHÒNG","ĐẶT PHÒNG","mã khách","mã thẻ","ngày đến","số điện thoại"],
    ["BẢO TRÌ","KỸ THUẬT VIÊN","HỒ SƠ","TỔ","THIẾT BỊ","LẦN SỬA","mã kỹ thuật viên","mã hồ sơ","thời gian sửa","chứng chỉ"],
    ["NGÂN HÀNG","KHÁCH HÀNG","HỒ SƠ","CHI NHÁNH","DỊCH VỤ","SỬ DỤNG","mã khách","mã hồ sơ","ngày sử dụng","điện thoại"],
    ["NHÀ XUẤT BẢN","TÁC GIẢ","HỒ SƠ","NHÓM","TÁC PHẨM","ĐÓNG GÓP","mã tác giả","mã hồ sơ","tỷ lệ đóng góp","bút danh"],
    ["CỬA HÀNG","NHÂN VIÊN","THẺ","CỬA HÀNG","CA LÀM","PHÂN CA","mã nhân viên","mã thẻ","số giờ","số điện thoại"],
    ["TRUNG TÂM NGOẠI NGỮ","HỌC VIÊN","HỒ SƠ","LỚP","KHÓA HỌC","GHI DANH","mã học viên","mã hồ sơ","ngày ghi danh","email"],
    ["KHO VẬT TƯ","NHÂN VIÊN","THẺ","KHO","VẬT TƯ","PHIẾU XUẤT","mã nhân viên","mã thẻ","số lượng","chứng chỉ"]
  ];
  for(const [d,a,b,c,z,e,ka,kb,v,m] of domains){
    const s=`Trong mô hình quản lý ${d}, `;
    add(2,"ER 1:1",s+`mỗi ${a} có tối đa một ${b}, mỗi ${b} thuộc đúng một ${a}. Tỷ số liên kết giữa hai kiểu thực thể là?`,"1:1",["1:N","N:1","M:N"],"Mỗi thực thể hai phía liên kết tối đa một thực thể phía kia.");
    add(2,"ER min-max",s+`mỗi ${a} thuộc đúng một ${c}, một ${c} có thể chưa có hoặc có nhiều ${a}. Cặp (min,max) của ${c} là?`,"(0,N)",["(1,N)","(0,1)","(1,1)"],"Phía nhóm có thể không tham gia hoặc tham gia nhiều lần.");
    add(2,"ER participation",s+`mỗi ${a} bắt buộc thuộc một ${c}, nhưng ${c} mới có thể chưa có ${a}. Kiểu tham gia nào đúng?`,`${a}: toàn bộ; ${c}: bộ phận`,[`${a}: bộ phận; ${c}: toàn bộ`,"Cả hai toàn bộ","Cả hai bộ phận"],"Tối thiểu 1 ở phía thành viên, tối thiểu 0 ở phía nhóm.");
    add(2,"ER relationship attr",s+`mỗi ${a} có thể liên kết nhiều ${z}, mỗi ${z} liên kết nhiều ${a}; mỗi cặp có một giá trị ${v}. Đặt ${v} ở đâu?`,`Thuộc tính của liên kết ${a}–${z}`,[`Thuộc tính riêng của ${a}`,`Thuộc tính riêng của ${z}`,`Khóa chính của ${c}`],"Giá trị phụ thuộc cả hai phía, không phụ thuộc riêng một thực thể.");
    add(2,"ER mapping",s+`mỗi ${a} thuộc một ${c}, mỗi ${c} có nhiều ${a}. Khi chuyển mô hình sang quan hệ, nên đặt khóa ngoài ở đâu?`,`Bảng ${a} tham chiếu ${c}`,[`Bảng ${c} tham chiếu ${a}`,"Cả hai bảng phải chứa danh sách khóa đa trị","Không cần khóa ngoài"],"Liên kết 1:N đặt khóa ngoại của phía 1 trong bảng phía N.");
    add(2,"ER weak",s+`${b} chỉ có số thứ tự duy nhất trong phạm vi một ${a}, không có khóa toàn cục. Định danh ${b} trong mô hình quan hệ là?`,`${ka} + số thứ tự`,[`${ka}`,`Số thứ tự`,`${kb} độc lập không được cấp`],"Thực thể yếu được định danh bởi khóa chủ và khóa bộ phận.");
    add(2,"ER multivalued",s+`mỗi ${a} có thể có nhiều giá trị ${m}. Muốn lưu các giá trị này theo 1NF cần tạo bảng riêng chứa gì?`,`${ka}, ${m}`,[`${m}`,`${ka}, danh sách ${m} trong một ô`,`${v}, ${m}`],"Quan hệ riêng lưu từng giá trị đa trị cùng khóa chủ.");
    add(2,"ER event",s+`mỗi ${e} có mã riêng, liên kết đúng một ${a}, đúng một ${z} và đúng một ${c}; mỗi đối tượng có thể tham gia nhiều ${e}. Nếu biểu diễn ${e} thành thực thể, có bao nhiêu liên kết 1:N trực tiếp?`,"3",["1","2","4"],"Ba liên kết từ ba thực thể đối tượng đến thực thể sự kiện, mỗi liên kết 1:N.");
    add(2,"ER relationship count",s+`có ba kiểu thực thể ${a}, ${z}, ${c}. ${a}–${z} là M:N, ${c}–${a} là 1:N. Không có thuộc tính đa trị. Sau ánh xạ thông thường cần bao nhiêu bảng?`,"4",["2","3","5"],"Ba bảng thực thể và một bảng liên kết M:N; 1:N dùng FK.");
    add(2,"ER repeated event",s+`một ${a} có thể thực hiện nhiều ${e} với cùng ${z}, mỗi ${e} có mã duy nhất. Cấu trúc nào phân biệt được những lần lặp lại?`,`Thực thể ${e} có mã riêng và FK đến hai phía`,[`Khóa duy nhất chỉ là cặp mã ${a} và ${z}`,`Chỉ lưu ${v} tại ${a}`,`Chỉ lưu ${v} tại ${z}`],"Một cặp đối tượng có thể xuất hiện nhiều sự kiện, nên cần khóa sự kiện.");
  }
  // Relational algebra: independently calculate set and join outputs.
  const setFmt=a=>a.length?'{'+a.join(', ')+'}':'∅';
  const tupFmt=a=>setFmt(a.map(x=>'('+x.join(',')+')'));
  const sortNums=a=>unique(a).sort((x,y)=>x-y);
  const setOptions=(correct,candidates,universe=[1,2,3,4,5,6,7,8])=>unique([...candidates.map(x=>setFmt(sortNums(x))),...range(12).map(()=>setFmt(sortNums(sh(universe).slice(0,rand(universe.length+1))))) ]).filter(x=>x!==correct);
  for(let i=0;i<65;i++){
    const u=range(9).map(x=>x+1),r=sortNums(sh(u).slice(0,3+rand(4))),s=sortNums(sh(u).slice(0,2+rand(5)));
    const inter=r.filter(x=>s.includes(x)),union=sortNums([...r,...s]),diff=r.filter(x=>!s.includes(x)),rev=s.filter(x=>!r.includes(x));
    const pre=`Cho R(A) = ${setFmt(r)}, S(A) = ${setFmt(s)}. `;
    const choices=[r,s,inter,union,diff,rev];
    for(const [op,c,exp] of [["R ∪ S",union,"Hợp lấy các giá trị thuộc ít nhất một quan hệ, loại trùng."],["R ∩ S",inter,"Giao lấy các giá trị chung."],["R − S",diff,"Hiệu lấy giá trị thuộc R nhưng không thuộc S."],["S − R",rev,"Hiệu theo thứ tự S rồi R."]]){
      const a=setFmt(c);add(3,op,pre+`Kết quả ${op} là gì?`,a,setOptions(a,choices,u),exp+" Kết quả "+a+".");
    }
    const rows=unique(range(9).map(()=>`${1+rand(6)},${1+rand(7)}`)).map(x=>x.split(",").map(Number));
    const lim=2+rand(5);
    const selected=rows.filter(x=>x[1]>=lim);
    const pfx=`R(A,B) = ${tupFmt(rows)}. `;
    num(3,"Selection",pfx+`σ(B ≥ ${lim})(R) có bao nhiêu bộ?`,selected.length,`Các bộ có B ≥ ${lim}: ${tupFmt(selected)}.`,[rows.length,rows.length-selected.length,unique(selected.map(x=>x[0])).length]);
    const prj=sortNums(rows.map(x=>x[0])),prjB=sortNums(rows.map(x=>x[1]));
    add(3,"Projection",pfx+"Kết quả πA(R) là gì?",setFmt(prj),setOptions(setFmt(prj),[prjB,prj.slice(1),rows.map(x=>x[0])],u),`Chiếu A và loại bỏ bộ trùng: ${setFmt(prj)}.`);
    const composed=sortNums(selected.map(x=>x[0]));add(3,"Select-project",pfx+`Tìm πA(σ(B ≥ ${lim})(R)).`,setFmt(composed),setOptions(setFmt(composed),[prj,prjB,sortNums(rows.filter(x=>x[1]<lim).map(x=>x[0]))],u),`Chọn ${tupFmt(selected)} rồi chiếu A: ${setFmt(composed)}.`);
    const other=unique(range(7).map(()=>`${1+rand(7)},${1+rand(5)}`)).map(x=>x.split(",").map(Number));
    const matched=rows.flatMap(([a,b])=>other.filter(([bb,c])=>b===bb).map(([bb,c])=>[a,b,c]));
    const jpre=`R(A,B) = ${tupFmt(rows)}, S(B,C) = ${tupFmt(other)}. `;
    num(3,"Natural join",jpre+"Phép nối tự nhiên R ⋈ S có bao nhiêu bộ?",unique(matched.map(x=>x.join(","))).length,`Ghép các bộ có B bằng nhau: ${tupFmt(matched)}.`,[rows.length*other.length,rows.length,other.length]);
    const theta=rows.flatMap(([a,b])=>other.filter(([bb,c])=>b>bb));
    num(3,"Theta join",jpre+"Phép nối theta theo R.B > S.B có bao nhiêu bộ?",theta.length,`Đếm số cặp có R.B > S.B: ${theta.length}.`,[matched.length,rows.length*other.length,rows.length]);
    const left=rows.reduce((n,[a,b])=>n+Math.max(1,other.filter(x=>x[0]===b).length),0);
    num(3,"Outer join",jpre+"Phép nối ngoài trái theo B có bao nhiêu bộ? (Bộ không khớp được bổ sung NULL.)",left,`Mỗi bộ R tạo số bộ bằng số đối ứng, tối thiểu 1; tổng ${left}.`,[matched.length,rows.length,rows.length*other.length]);
    const xs=range(4).map(x=>x+1),ys=range(4).map(x=>x+1);
    const rr=xs.flatMap(a=>ys.filter(b=>rand(4)!==0).map(b=>[a,b]));
    const ss=sortNums(sh(ys).slice(0,2+rand(2)));const result=xs.filter(a=>ss.every(b=>rr.some(x=>x[0]===a&&x[1]===b)));
    add(3,"Division",`R(A,B) = ${tupFmt(rr)}, S(B) = ${setFmt(ss)}. Tìm R ÷ S.`,setFmt(result),setOptions(setFmt(result),[xs,xs.filter(a=>ss.some(b=>rr.some(x=>x[0]===a&&x[1]===b))),xs.filter(a=>!result.includes(a))],xs),`Chỉ giữ A xuất hiện với mọi B trong S: ${setFmt(result)}.`);
    const a=2+rand(29),b=2+rand(31),d1=1+rand(5),d2=1+rand(5);
    num(3,"Cartesian cardinality",`R có ${a} bộ và ${d1} thuộc tính, S có ${b} bộ và ${d2} thuộc tính, các tên thuộc tính không trùng. R × S có bao nhiêu bộ?`,a*b,`Mỗi bộ R kết hợp mọi bộ S: ${a}×${b}=${a*b}.`,[a+b,d1+d2,a*b-1]);
    num(3,"Cartesian degree",`R và S lần lượt có ${d1} và ${d2} thuộc tính, tên thuộc tính không trùng; số bộ lần lượt là ${a} và ${b}. Bậc của R × S là?`,d1+d2,`Bậc là số thuộc tính: ${d1}+${d2}=${d1+d2}.`,[d1*d2,a+b,a*b]);
    const x=3+rand(23),y=2+rand(23),z=rand(Math.min(x,y)+1);
    num(3,"Set sizes",`Hai quan hệ khả hợp R, S có ${x}, ${y} bộ; R ∩ S có ${z} bộ. R ∪ S có bao nhiêu bộ?`,x+y-z,`|R∪S|=|R|+|S|−|R∩S|=${x}+${y}−${z}=${x+y-z}.`,[x+y,x*y,Math.max(x,y)]);
    num(3,"Difference size",`Hai quan hệ khả hợp P, Q lần lượt có ${x} và ${y} bộ. Có ${z} bộ chung. P − Q có bao nhiêu bộ?`,x-z,`Bỏ ${z} bộ chung khỏi ${x} bộ P, còn ${x-z}.`,[y-z,x+y-z,x+y]);
    const group=unique(rows.map(x=>x[0]));let g=pick(group),sum=rows.filter(x=>x[0]===g).reduce((n,x)=>n+x[1],0);
    num(3,"Extended grouping",pfx+`Gom nhóm theo A và SUM(B). Tổng của nhóm A=${g} là?`,sum,`Cộng B của các bộ A=${g}: ${rows.filter(x=>x[0]===g).map(x=>x[1]).join('+')}=${sum}.`,[rows.length,selected.length,g]);
  }
  // FDs: exact closure, all keys, normal form and decomposition via exhaustive subsets.
  const letters="ABCDEFG";
  const attrs=m=>range(7).filter(i=>m&(1<<i)).map(i=>letters[i]).join('')||'∅';
  const bits=m=>range(7).filter(i=>m&(1<<i)).map(i=>1<<i);
  const pop=m=>bits(m).length;
  const close=(m,F)=>{let old;do{old=m;for(const [x,y] of F)if((m&x)===x)m|=y}while(m!==old);return m};
  const keys=(U,F)=>range(U+1).filter(x=>close(x,F)===U&&!bits(x).some(b=>close(x^b,F)===U));
  const fstr=F=>F.map(([x,y])=>attrs(x)+'→'+attrs(y)).join(', ');
  const kstr=K=>K.map(attrs).join('; ');
  const equivalent=(F,G)=>F.every(([x,y])=>(close(x,G)&y)===y)&&G.every(([x,y])=>(close(x,F)&y)===y);
  const projected=(U,F)=>range(U+1).filter(x=>(x&U)===x).flatMap(x=>bits((close(x,F)&U)&~x).map(y=>[x,y]));
  const fdCases=new Set();
  const form=(U,F,K)=>{
    const prime=K.reduce((a,b)=>a|b,0);
    const all=projected(U,F);
    if(all.every(([x,y])=>close(x,F)===U))return 'BCNF';
    if(all.every(([x,y])=>close(x,F)===U||(prime&y)===y))return '3NF';
    if(all.every(([x,y])=>(prime&y)!==0||!K.some(k=>(x&k)===x&&x!==k)))return '2NF';
    return '1NF';
  };
  for(let i=0;i<400;i++){
    const n=4+rand(3),U=(1<<n)-1;
    let F=[];for(let j=0;j<3+rand(5);j++){let y=1<<rand(n),x=pick(bits(U&~y));if(rand(2))x|=pick(bits(U&~y));if(!F.some(([a,b])=>a===x&&b===y))F.push([x,y])}
    const code=n+':'+F.map(x=>x.join('>')).sort().join('|');
    if(fdCases.has(code))continue;fdCases.add(code);
    const K=keys(U,F),prime=K.reduce((a,b)=>a|b,0),pre=`R(${attrs(U)}), F = {${fstr(F)}}. `,all=range(U+1);
    const x=pick(all.filter(a=>a>0&&a<U)),cl=close(x,F);
    const wrongMasks=sh(all.filter(a=>a!==cl&&(a&x)===x)).concat(sh(all.filter(a=>a!==cl)));
    add(4,"Closure",pre+`Tính ${attrs(x)}⁺.`,attrs(cl),wrongMasks.map(attrs),`Khởi tạo ${attrs(x)}; áp dụng F đến khi không tăng thêm. Bao đóng = ${attrs(cl)}.`);
    const supers=sh(all.filter(a=>close(a,F)===U)),non=sh(all.filter(a=>close(a,F)!==U));
    add(4,"Superkey",pre+"Tập nào sau đây là siêu khóa?",attrs(pick(supers)),non.map(attrs),`Siêu khóa có bao đóng ${attrs(U)}; các lựa chọn còn lại không xác định toàn bộ R.`);
    const nonKeys=sh(all.filter(a=>a&&!K.includes(a)));
    add(4,"Candidate key",pre+"Tập nào là một khóa dự tuyển?",attrs(pick(K)),nonKeys.map(attrs),`Các khóa dự tuyển là ${kstr(K)}. Mỗi khóa có bao đóng toàn bộ R và tối thiểu.`);
    const keyAlternatives=unique([...K.map(k=>attrs(k)),...nonKeys.slice(0,6).map(attrs),...K.map((k,j)=>kstr([...K.slice(0,j),...K.slice(j+1)])),kstr([...K,nonKeys[0]])]).filter(a=>a&&a!=='∅');
    add(4,"All keys",pre+"Tập đầy đủ các khóa dự tuyển là gì? (Dấu ; phân tách các khóa.)",kstr(K),keyAlternatives,`Duyệt các tập con: ${kstr(K)} có bao đóng ${attrs(U)}, bỏ bất kỳ thuộc tính nào khỏi mỗi khóa đều không còn là siêu khóa.`);
    num(4,"Number of keys",pre+"Có bao nhiêu khóa dự tuyển?",K.length,`Các khóa dự tuyển: ${kstr(K)}.`,[K.length+1,Math.max(0,K.length-1),K.length+2,supers.length]);
    add(4,"Prime attributes",pre+"Tập tất cả thuộc tính khóa (thuộc ít nhất một khóa dự tuyển) là gì?",attrs(prime),sh(all.filter(a=>a!==prime)).map(attrs),`Hợp các khóa ${kstr(K)} là ${attrs(prime)}.`);
    const trueFD=[],falseFD=[];
    for(const a of all.filter(a=>a>0&&a<U))for(const b of bits(U&~a))((close(a,F)&b)?trueFD:falseFD).push([a,b]);
    if(trueFD.length&&falseFD.length>=3){const fd=pick(trueFD);add(4,"FD implication",pre+"Phụ thuộc hàm không tầm thường nào được suy diễn từ F?",fstr([fd]),sh(falseFD).slice(0,3).map(v=>fstr([v])),`${attrs(fd[0])}⁺=${attrs(close(fd[0],F))} chứa ${attrs(fd[1])}; các lựa chọn sai không thỏa kiểm tra bao đóng.`);}
    const nf=form(U,F,K);
    add(4,"Normal form",pre+"Giả sử R đạt 1NF và chỉ xét phụ thuộc hàm. Dạng chuẩn cao nhất trong 1NF, 2NF, 3NF, BCNF là gì?",nf,["1NF","2NF","3NF","BCNF"],`Khóa: ${kstr(K)}; thuộc tính khóa: ${attrs(prime)}. ${nf==="BCNF"?"Mọi FD không tầm thường có vế trái là siêu khóa.":nf==="1NF"?"Có phụ thuộc bộ phận từ tập con thực sự của khóa dự tuyển đến thuộc tính không khóa.":nf==="2NF"?"Không có phụ thuộc bộ phận đến thuộc tính không khóa, nhưng tồn tại FD không tầm thường có vế trái không là siêu khóa và vế phải không là thuộc tính khóa.":"Mọi FD thỏa điều kiện 3NF, nhưng có FD với vế trái không là siêu khóa."}`);
    const violations=projected(U,F).filter(([a,b])=>close(a,F)!==U);
    const nonviolate=projected(U,F).filter(([a,b])=>close(a,F)===U);
    if(violations.length&&nonviolate.length>=3){const bad=pick(violations);add(4,"BCNF violation",pre+"FD nào sau đây vi phạm BCNF?",fstr([bad]),sh(nonviolate).slice(0,3).map(v=>fstr([v])),`FD không tầm thường ${fstr([bad])}, nhưng ${attrs(bad[0])}⁺=${attrs(close(bad[0],F))} khác ${attrs(U)}.`);}
    const projectionCache=new Map();const projectionOf=m=>{if(!projectionCache.has(m))projectionCache.set(m,projected(m,F));return projectionCache.get(m)};const dec=[];
    for(let a=1;a<U;a++)for(let b=a+1;b<U;b++)if((a|b)===U){let c=close(a&b,F);dec.push({a,b,ok:(c&a)===a||(c&b)===b});}
    const loss=dec.filter(v=>v.ok),lossy=dec.filter(v=>!v.ok),dstr=v=>`R₁(${attrs(v.a)}), R₂(${attrs(v.b)})`;
    if(loss.length&&lossy.length>=3){const d=pick(loss);add(4,"Lossless",pre+"Phép tách nhị phân nào nối không mất mát đối với F?",dstr(d),sh(lossy).slice(0,3).map(dstr),`Giao ${attrs(d.a&d.b)} có bao đóng ${attrs(close(d.a&d.b,F))}, chứa toàn bộ ít nhất một lược đồ con.`);}
    if(dec.length){const d=pick(dec);const preserve=dec.map(v=>({...v,keep:equivalent(F,[...projectionOf(v.a),...projectionOf(v.b)])}));const yes=preserve.filter(v=>v.keep),no=preserve.filter(v=>!v.keep);if(yes.length&&no.length>=3){const z=pick(yes);add(4,"Dependency preservation",pre+"Phép tách nào bảo toàn phụ thuộc hàm?",dstr(z),sh(no).slice(0,3).map(dstr),`Hợp các phụ thuộc chiếu lên ${attrs(z.a)} và ${attrs(z.b)} suy diễn được toàn bộ F.`);}}
    const removable=F.filter((fd,j)=>(close(fd[0],F.filter((_,k)=>k!==j))&fd[1])===fd[1]);
    const essential=F.filter(fd=>!removable.includes(fd));
    if(removable.length&&essential.length>=3){const fd=pick(removable);add(4,"Redundant FD",pre+"Có thể bỏ phụ thuộc nào mà không đổi F⁺?",fstr([fd]),sh(essential).slice(0,3).map(x=>fstr([x])),`Sau khi bỏ ${fstr([fd])}, bao đóng ${attrs(fd[0])} vẫn chứa ${attrs(fd[1])}; phụ thuộc này suy diễn từ phần còn lại.`);}
    const excess=[],notExcess=[];
    F.forEach(([a,b])=>bits(a).forEach(v=>{if(pop(a)>1)((close(a^v,F)&b)?excess:notExcess).push({a,b,v})}));
    const exstr=v=>`${attrs(v.v)} trong ${attrs(v.a)}→${attrs(v.b)}`;
    if(excess.length&&notExcess.length>=3){const z=pick(excess);add(4,"Extraneous attribute",pre+"Thuộc tính nào thừa ở vế trái của FD tương ứng?",exstr(z),sh(notExcess).slice(0,3).map(exstr),`Bỏ ${attrs(z.v)} khỏi vế trái vẫn suy diễn được ${attrs(z.a^z.v)}→${attrs(z.b)} từ F.`);}
    if(F.length>=3){let good=[...F];for(let j=good.length-1;j>=0;j--){let v=good[j],g=good.filter((_,k)=>k!==j);if((close(v[0],g)&v[1])===v[1])good=g}
      const wrongs=sh(good.map((_,j)=>good.filter((_,k)=>j!==k))).filter(g=>!equivalent(F,g));
      if(wrongs.length>=3)add(4,"Equivalent cover",pre+"Tập phụ thuộc nào tương đương F (cùng bao đóng)?",`{${fstr(good)}}`,wrongs.slice(0,3).map(g=>`{${fstr(g)}}`),`Mỗi FD trong F suy diễn được từ tập đã chọn và ngược lại; bỏ bất kỳ FD thiết yếu nào sẽ không còn tương đương.`);
    }
  }
  // SQL table design, SELECT, functions, aggregation and join practice.
  const tables=["sanpham","khachhang","nhanvien","sinhvien","monhoc","donhang","vattu","thietbi","kho","tour","chuyenxe","sach","tacgia","duan","phongban","cuahang","lop","hocvien"];
  for(const t of tables){
    add(5,"DDL create",`Cần tạo bảng ${t} có id kiểu INT làm khóa chính, ten là VARCHAR(80). Câu lệnh đúng?`,`CREATE TABLE ${t}(id INT PRIMARY KEY, ten VARCHAR(80));`,[`CREATE TABLE ${t}(id INT, ten VARCHAR(80) PRIMARY KEY);`,`CREATE TABLE ${t}(id VARCHAR(80) PRIMARY KEY, ten INT);`,`CREATE TABLE ${t}(id INT, ten VARCHAR(80));`],"PRIMARY KEY đặt trên id kiểu INT; ten có kiểu VARCHAR(80).");
    add(5,"DDL add",`Bảng ${t}(id, ten) đã tồn tại. Thêm cột mota kiểu VARCHAR(120) mà giữ dữ liệu cũ bằng lệnh nào?`,`ALTER TABLE ${t} ADD mota VARCHAR(120);`,[`ALTER TABLE ${t} DROP mota;`,`UPDATE ${t} SET mota=VARCHAR(120);`,`CREATE TABLE ${t}(mota VARCHAR(120));`],"ALTER TABLE ADD thêm cột vào bảng đã tồn tại.");
    add(5,"DDL drop column",`Bảng ${t} có cột ghichu không còn cần và không có ràng buộc liên quan. Xóa riêng cột bằng lệnh nào?`,`ALTER TABLE ${t} DROP COLUMN ghichu;`,[`DELETE FROM ${t} WHERE ghichu IS NULL;`,`DROP TABLE ${t};`,`UPDATE ${t} SET ghichu=NULL;`],"DROP COLUMN xóa định nghĩa cột, không xóa cả bảng.");
  }
  for(let i=0;i<55;i++){
    const arr=range(7).map(()=>1+rand(29)),lo=2+rand(12),hi=lo+2+rand(10),limit=2+rand(4),skip=rand(5),t=pick(tables);
    const p=`Bảng ${t}(id,gia) có các dòng (id,gia): ${tupFmt(arr.map((x,j)=>[j+1,x]))}. `;
    const selected=arr.flatMap((x,j)=>x>=lo&&x<=hi?[j+1]:[]);
    const a=setFmt(selected);add(6,"BETWEEN rows",p+`SELECT id FROM ${t} WHERE gia BETWEEN ${lo} AND ${hi} trả tập id nào?`,a,setOptions(a,[arr.flatMap((x,j)=>x>lo&&x<hi?[j+1]:[]),arr.flatMap((x,j)=>x<lo||x>hi?[j+1]:[]),arr.flatMap((x,j)=>x>=lo?[j+1]:[])],range(7).map(j=>j+1)),"BETWEEN bao gồm cả hai cận; tập id = "+a+".");
    const ordered=arr.map((x,j)=>[x,j+1]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(skip,skip+limit).map(x=>x[1]);
    const correct=ordered.join(', ')||'Không có dòng';
    add(6,"ORDER LIMIT",p+`SELECT id FROM ${t} ORDER BY gia DESC,id ASC LIMIT ${skip},${limit} trả danh sách id theo thứ tự nào?`,correct,[...range(9).map(()=>sh(range(7).map(j=>j+1)).slice(0,ordered.length||1).join(', ')),ordered.slice().reverse().join(', ')],"Sắp xếp giá giảm, id tăng khi bằng nhau, bỏ "+skip+" dòng rồi lấy tối đa "+limit+": "+correct+".");
    const count=unique(arr).length;
    num(6,"Distinct count",p+`SELECT DISTINCT gia FROM ${t} có bao nhiêu dòng?`,count,`Có ${count} giá khác nhau: ${setFmt(sortNums(arr))}.`,[arr.length,arr.length-count,Math.max(...arr)]);
    const names=["Anh","An","Binh","Minh","Lan","Lam","Linh","Long","Nam","Nga","Ngoc","Ngan","Phuc","Phong","Thao","Thang","Trang","Tram","Tuan","Tung"];
    const ns=sh(names).slice(0,6),prefix=pick(ns)[0],ids=ns.flatMap((s,j)=>s.startsWith(prefix)?[j+1]:[]);
    const a2=setFmt(ids);
    add(6,"LIKE prefix",`T(id,ten) = ${tupFmt(ns.map((s,j)=>[j+1,s]))}. SELECT id FROM T WHERE ten LIKE '${prefix}%' trả tập id nào?`,a2,setOptions(a2,[ns.flatMap((s,j)=>s.endsWith(prefix)?[j+1]:[]),range(6).map(j=>j+1),range(6).map(j=>j+1).filter(j=>!ids.includes(j))],range(6).map(j=>j+1)),`% đại diện cho chuỗi bất kỳ, tên phải bắt đầu bằng ${prefix}; id ${a2}.`);
    const word=pick(["DATABASE","RELATION","MYSQLQUERY","WORKBENCH","CLASSICMODELS","NORMALFORM","FUNCTIONAL","TRANSACTION","CUSTOMERS","PRODUCTS"]);
    const pos=1+rand(word.length-2),len=1+rand(Math.min(4,word.length-pos+1)),sub=word.slice(pos-1,pos-1+len);
    add(7,"SUBSTRING",`SELECT SUBSTRING('${word}',${pos},${len}); trả về chuỗi nào?`,sub,[word.slice(pos,pos+len),word.slice(pos-1,pos+len),word.slice(Math.max(0,pos-2),Math.max(0,pos-2)+len),...range(8).map(j=>word.slice(j,j+len))],"MySQL SUBSTRING đếm từ 1; lấy "+len+" ký tự từ vị trí "+pos+": "+sub+".");
    const day1=1+rand(15),day2=16+rand(12),month=String(1+rand(12)).padStart(2,'0');
    const d1=`2025-${month}-${String(day1).padStart(2,'0')}`,d2=`2025-${month}-${String(day2).padStart(2,'0')}`;
    num(7,"DATEDIFF",`SELECT DATEDIFF('${d2}','${d1}'); trả về bao nhiêu ngày?`,day2-day1,`Hai ngày cùng tháng, lấy ${day2}−${day1}=${day2-day1}.`,[day1-day2,day2+day1,day2-day1+1]);
    const a3=rand(20),b3=rand(20),threshold=5+rand(15);
    num(7,"IF",`SELECT IF(${a3}+${b3} >= ${threshold}, ${a3+2}, ${b3+24}); trả về gì?`,a3+b3>=threshold?a3+2:b3+24,`Điều kiện ${a3+b3} ≥ ${threshold} ${a3+b3>=threshold?'đúng':'sai'}; IF lấy nhánh ${a3+b3>=threshold?'thứ hai':'thứ ba'}.`,[a3+2,b3+24,a3+b3,threshold]);
    const p1=pick(["AB","CD","XY","PQ","MN"]),p2=pick(["12","34","56","78"]),p3=pick(["X","Y","Z","K"]);
    const phrase=p1+p2+p1+p3;
    add(7,"REPLACE",`SELECT REPLACE('${phrase}','${p1}','${p3}'); trả chuỗi nào?`,p3+p2+p3+p3,[p3+p2+p1+p3,p1+p2+p3+p3,p1+p2+p1+p3,p3+p2+p3],`REPLACE thay tất cả hai lần xuất hiện ${p1} bằng ${p3}.`);
    const arr2=range(6).map(()=>rand(4)===0?null:1+rand(18)),non=arr2.filter(x=>x!==null);if(non.length){
      const p2x=`T(x) có các dòng x: ${arr2.map(x=>x===null?'NULL':x).join(', ')}. `;
      num(8,"COUNT nonnull",p2x+"SELECT COUNT(x) FROM T trả gì?",non.length,`COUNT(x) bỏ NULL; có ${non.length} giá trị khác NULL.`,[arr2.length,unique(non).length,arr2.length-non.length]);
      num(8,"COUNT DISTINCT",p2x+"SELECT COUNT(DISTINCT x) FROM T trả gì?",unique(non).length,`Bỏ NULL và giá trị trùng, còn ${unique(non).length} giá trị.`,[arr2.length,non.length,unique(arr2).length]);
      num(8,"SUM",p2x+"SELECT SUM(x) FROM T trả gì?",non.reduce((s,x)=>s+x,0),`Cộng các giá trị không NULL: ${non.join('+')}.`,[arr2.length,Math.max(...non),non.length]);
      const avg=non.reduce((s,x)=>s+x,0)/non.length;
      const fmt=x=>Number(x).toFixed(2);
      add(8,"AVG",p2x+"SELECT AVG(x) FROM T, làm tròn hai chữ số thập phân, trả gì?",fmt(avg),[fmt(non.reduce((s,x)=>s+x,0)/arr2.length),fmt(avg+1),fmt(avg-1),fmt(avg+2)],`AVG chia tổng các giá trị không NULL cho ${non.length}; kết quả ${fmt(avg)}.`);
    }
    const sales=range(6).map(()=>[1+rand(3),1+rand(8)]),g=1+rand(3),tot=sales.filter(x=>x[0]===g).reduce((s,x)=>s+x[1],0);
    if(sales.some(x=>x[0]===g))num(8,"GROUP BY SUM",`T(kho,sl) gồm các dòng ${tupFmt(sales)} (SQL cho phép dòng trùng). SELECT kho,SUM(sl) FROM T GROUP BY kho. SUM(sl) của kho ${g} là?`,tot,`Chỉ cộng các dòng kho=${g}: ${tot}.`,[sales.reduce((s,x)=>s+x[1],0),sales.filter(x=>x[0]===g).length,g]);
    const sums=range(3).map(j=>sales.filter(x=>x[0]===j+1).reduce((s,x)=>s+x[1],0)),lim=2+rand(10);
    const groups=range(3).flatMap(j=>sums[j]>lim?[j+1]:[]),gc=setFmt(groups);
    add(8,"HAVING",`T(kho,sl) gồm các dòng ${tupFmt(sales)}. SELECT kho FROM T GROUP BY kho HAVING SUM(sl)>${lim} trả tập kho nào?`,gc,setOptions(gc,[range(3).map(j=>j+1),range(3).flatMap(j=>sums[j]>=lim?[j+1]:[]),range(3).map(j=>j+1).filter(j=>!groups.includes(j))],[1,2,3]),`Tổng các nhóm 1,2,3 lần lượt ${sums.join(', ')}; chỉ nhóm có tổng > ${lim}.`);
    const qty=2+rand(13),price=10*(2+rand(10)),discount=pick([0,.1,.2,.25,.5]),rev=Math.round(qty*price*(1-discount)*100)/100;
    num(8,"Revenue",`Một dòng order_items có quantity=${qty}, list_price=${price}, discount=${discount}. Theo công thức doanh thu của đề thực hành 2025–2026, doanh thu là?`,rev,`${qty}×${price}×(1−${discount})=${rev}.`,[qty*price,qty*price*discount,price*(1-discount)]);
    const customer=range(5).map(j=>j+1),orders=range(8).map(()=>1+rand(5));
    const pairs=orders.map((x,j)=>[j+1,x]),pre9=`customers(id) = ${setFmt(customer)}, orders(id,customer_id) gồm ${tupFmt(pairs)}. `;
    const no=customer.filter(x=>!orders.includes(x));
    num(9,"Left join count",pre9+"SELECT COUNT(*) FROM customers c LEFT JOIN orders o ON c.id=o.customer_id trả gì?",orders.length+no.length,`Có ${orders.length} dòng khớp và ${no.length} khách không khớp.`,[orders.length,customer.length,customer.length*orders.length]);
    const id=1+rand(5),cnt=orders.filter(x=>x===id).length;
    num(9,"Left join count FK",pre9+`Sau LEFT JOIN như trên, GROUP BY c.id và COUNT(o.id), kết quả của khách ${id} là?`,cnt,`COUNT(o.id) đếm ${cnt} đơn của khách ${id}; nếu không có đơn thì NULL không được đếm.`,[Math.max(1,cnt),orders.length,unique(orders).length]);
    const nc=setFmt(no);
    add(9,"Anti join",pre9+"SELECT c.id FROM customers c LEFT JOIN orders o ON c.id=o.customer_id WHERE o.id IS NULL trả tập nào?",nc,setOptions(nc,[customer,sortNums(orders),customer.filter(x=>orders.filter(y=>x===y).length===1)],customer),`Chỉ khách không có đơn: ${nc}.`);
    const ac=setFmt(sortNums(orders));
    add(9,"EXISTS",pre9+"SELECT c.id FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id) trả tập nào?",ac,setOptions(ac,[customer,no,customer.filter(x=>orders.filter(y=>x===y).length===1)],customer),`EXISTS đúng nếu có ít nhất một đơn; tập khách là ${ac}.`);
    const av=arr.reduce((s,x)=>s+x,0)/arr.length,over=arr.flatMap((x,j)=>x>av?[j+1]:[]),ans=setFmt(over);
    add(9,"Subquery AVG",p+`SELECT id FROM ${t} WHERE gia>(SELECT AVG(gia) FROM ${t}) trả tập id nào?`,ans,setOptions(ans,[arr.flatMap((x,j)=>x<av?[j+1]:[]),arr.flatMap((x,j)=>x===Math.max(...arr)?[j+1]:[]),range(7).map(j=>j+1)],range(7).map(j=>j+1)),`Giá trung bình = ${arr.reduce((s,x)=>s+x,0)}/${arr.length}; lấy các id có giá lớn hơn: ${ans}.`);
  }
  // Distribution is exact; round robin across families avoids dominance of one generator.
  const practice=[0,25,65,125,155,20,25,15,25,35,10];
  const exam=[0,2,6,12,16,2,3,2,3,3,1];
  const oldCounts=range(11).map(t=>legacy.filter(q=>q.topic===t).length);
  const needed=practice.map((n,t)=>n+10*exam[t]-oldCounts[t]);
  let chosen=Array.from({length:11},()=>[]);
  for(let t=1;t<=10;t++){
    let groups=new Map();for(const q of pools[t]){if(!groups.has(q.family))groups.set(q.family,[]);groups.get(q.family).push(q)}
    let buckets=sh([...groups.values()].map(sh));while(chosen[t].length<needed[t]&&buckets.some(b=>b.length)){for(const b of buckets)if(b.length&&chosen[t].length<needed[t])chosen[t].push(b.pop());}
    if(chosen[t].length!==needed[t])throw Error(`Topic ${t}: need ${needed[t]}, got ${chosen[t].length}`);
  }
  const out=legacy.map(q=>({...q,exam:0,family:'Câu gốc'}));
  let id=90;
  for(let t=1;t<=10;t++)for(let j=0;j<practice[t]-oldCounts[t];j++)out.push({...chosen[t].shift(),id:id++,exam:0});
  for(let e=1;e<=10;e++){
    const group=[];for(let t=1;t<=10;t++)for(let j=0;j<exam[t];j++)group.push(chosen[t].shift());
    for(const q of sh(group))out.push({...q,id:id++,exam:e});
  }
  if(out.length!==1000||id!==1001||new Set(out.map(q=>q.q.normalize('NFC').trim().toLowerCase())).size!==1000||new Set(out.map(q=>q.id)).size!==1000||out.some(q=>q.opts.length!==4||new Set(q.opts).size!==4||q.opts.some(x=>!x)||!q.exp))throw Error("Final bank failed validation");
  return out;
}
