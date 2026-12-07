/* Step-by-step explanations for Study Lab. Pure functions, no external services. */
function studyExplanation(q,choice){
  const options=q.opts.map((o,i)=>typeof o==='string'?{text:o,correct:i===0}:o);
  const answer=options.find(o=>o.correct)?.text||'';
  const f=q.family||'Câu gốc', stem=q.q;
  const base={answer,steps:[q.exp],why:choice==null?'Bạn chưa chọn đáp án.':choice===answer?'Phương án bạn chọn phù hợp với kết quả.':'Phương án bạn chọn không khớp với kết luận: '+answer+'.',note:''};
  const fmt=a=>a.length?'{'+a.join(', ')+'}':'∅';
  const uniq=a=>[...new Set(a)];
  const nums=a=>uniq(a).sort((x,y)=>x-y);
  const numset=s=>s==='∅'?[]:s.replace(/[{}]/g,'').split(',').filter(x=>x.trim()).map(Number);
  const tup=s=>[...s.matchAll(/\(([^()]+)\)/g)].map(m=>m[1].split(',').map(x=>{x=x.trim();return /^-?\d+(\.\d+)?$/.test(x)?Number(x):x}));
  const tuples=a=>fmt(a.map(x=>'('+x.join(',')+')'));
  const compare=(actual,picked)=>{if(picked==null)return 'Bạn chưa chọn đáp án.';if(picked===answer)return 'Bạn đã chọn đúng.';return 'Kết quả tính được là '+actual+', không phải '+picked+'.'};
  function fd(){
    const m=stem.match(/R\(([A-Z,\s]+)\),\s*F\s*=\s*\{([^}]+)\}/);
    if(!m)return false;
    const U=uniq(m[1].match(/[A-Z]/g)||[]).sort();
    const F=m[2].split(',').map(s=>s.trim().split(/→|->/).map(x=>x.trim().replace(/\s/g,'')));
    if(!U.length||U.length>10||F.some(x=>x.length!==2||!/^[A-Z]+$/.test(x[0])||!/^[A-Z]+$/.test(x[1])))return false;
    const mask=s=>[...s].reduce((n,c)=>U.includes(c)?n|(1<<U.indexOf(c)):n,0), all=(1<<U.length)-1;
    const arr=Array.from({length:all+1},(_,i)=>i), show=n=>U.filter((_,i)=>n&(1<<i)).join('')||'∅';
    const rules=F.map(([a,b])=>[mask(a),mask(b)]);
    const bits=x=>arr.filter(v=>v&&(v&(v-1))===0&&(v&x)===v);
    function close(x,G=rules,trace=false){
      let prev,steps=['Khởi tạo '+show(x)+'.'];
      do{prev=x;for(const [a,b] of G)if((x&a)===a&&(x|b)!==x){let old=x;x|=b;if(trace)steps.push('Dùng '+show(a)+' → '+show(b)+': '+show(old)+' ⇒ '+show(x)+'.');}}while(prev!==x);
      return trace?{x,steps:[...steps,'Không bổ sung được thuộc tính nào nữa: bao đóng = '+show(x)+'.']}:x;
    }
    const keys=arr.filter(x=>close(x)===all&&!bits(x).some(v=>close(x^v)===all));
    const prime=keys.reduce((a,b)=>a|b,0);
    const fdText=(x,y)=>show(x)+' → '+show(y);
    const ruleList=arr.flatMap(x=>bits(close(x)&~x).map(y=>[x,y]));
    const keyText=keys.map(show).join('; ');
    const closureOf=s=>close(mask(s),rules,true);
    const showKey=s=>{const x=mask(s),v=close(x);return show(x)+'⁺ = '+show(v)+(v===all?' (siêu khóa)':' (thiếu '+show(all&~v)+')');};
    const common=['Lược đồ gồm các thuộc tính '+U.join(', ')+'.','Các phụ thuộc hàm được dùng: '+F.map(x=>x.join(' → ')).join('; ')+'.'];
    let steps=[...common],why=base.why,matched=true;
    const cm=stem.match(/Tính\s+([A-Z]+)⁺|Bao đóng\s+([A-Z]+)⁺/i);
    if(f==='Closure'||cm){
      const x=cm?.[1]||cm?.[2];if(!x)return false;
      const r=closureOf(x.toUpperCase());steps.push(...r.steps);
      if(choice!=null&&choice!==answer){const w=mask(choice),missing=r.x&~w,extra=w&~r.x;why=[missing?'Bạn bỏ sót '+show(missing)+'.':'',extra?'Bạn thêm '+show(extra)+' nhưng không suy ra được từ tập xuất phát.':''].filter(Boolean).join(' ')||compare(show(r.x),choice);}
    }else if(['Superkey','Candidate key','All keys','Number of keys','Prime attributes'].includes(f)){
      steps.push('Tính bao đóng cho các tập con của R; tập có bao đóng bằng toàn bộ R là siêu khóa.');
      for(const k of keys.slice(0,8)){steps.push('Khóa '+show(k)+': '+close(k,rules,true).steps.join(' '));steps.push(bits(k).map(v=>'Bỏ '+show(v)+': '+show(k^v)+'⁺ = '+show(close(k^v))).join('; ')+'.');}
      steps.push('Tất cả khóa dự tuyển: '+keyText+'. Số khóa: '+keys.length+'. Thuộc tính khóa: '+show(prime)+'.');
      if(choice!=null&&choice!==answer){
        if(f==='Superkey'||f==='Candidate key'){let x=mask(choice);why=showKey(choice)+'.';if(close(x)===all&&f==='Candidate key'){let k=keys.find(k=>(k&x)===k&&k!==x);if(k!==undefined)why+=' Tập này không tối thiểu vì chứa khóa '+show(k)+'.';}}
        else if(f==='All keys')why='Danh sách đầy đủ phải là '+keyText+'. Kiểm tra cả tính xác định toàn bộ R và tính tối thiểu; không chỉ tìm một khóa.';
        else if(f==='Number of keys')why='Có đúng '+keys.length+' khóa tối thiểu: '+keyText+'.';
        else why='Hợp của tất cả khóa là '+show(prime)+', không phải chỉ các thuộc tính của một khóa được chọn.';
      }
    }else if(f==='Normal form'){
      steps.push('Khóa dự tuyển: '+keyText+'. Thuộc tính khóa: '+show(prime)+'. Thuộc tính không khóa: '+show(all&~prime)+'.');
      const partial=ruleList.find(([x,y])=>!(prime&y)&&keys.some(k=>x!==k&&(x&k)===x));
      const bad3=ruleList.find(([x,y])=>close(x)!==all&&!(prime&y));
      const badB=ruleList.find(([x,y])=>close(x)!==all);
      steps.push(partial?'2NF: vi phạm bởi '+fdText(...partial)+'; vế trái là tập con thực sự của một khóa và vế phải không khóa.':'2NF: không có phụ thuộc bộ phận đến thuộc tính không khóa.');
      steps.push(bad3?'3NF: vi phạm bởi '+fdText(...bad3)+'; vế trái không là siêu khóa, vế phải không là thuộc tính khóa.':'3NF: mọi FD không tầm thường có vế trái là siêu khóa hoặc vế phải là thuộc tính khóa.');
      steps.push(badB?'BCNF: vi phạm bởi '+fdText(...badB)+' vì '+show(badB[0])+'⁺ = '+show(close(badB[0]))+' ≠ '+show(all)+'.':'BCNF: mọi FD không tầm thường có vế trái là siêu khóa.');
      if(choice!=null&&choice!==answer)why='Dạng chuẩn cao nhất phải là '+answer+'. '+(partial?'Điều kiện 2NF đã không thỏa.':bad3?'Điều kiện 3NF không thỏa.':badB?'Điều kiện BCNF không thỏa.':'Cả các điều kiện đến BCNF đều thỏa.');
    }else if(f==='FD implication'||f==='BCNF violation'||f==='Redundant FD'){
      const explainOption=o=>{const p=o.match(/^([A-Z]+)\s*→\s*([A-Z]+)$/);if(!p)return o;
        const x=mask(p[1]),y=mask(p[2]);let G=rules;
        if(f==='Redundant FD')G=rules.filter(([a,b])=>a!==x||b!==y);
        const c=close(x,G),holds=(c&y)===y;
        return o+': '+show(x)+'⁺ = '+show(c)+(f==='Redundant FD'?' sau khi bỏ FD này':'')+'. '+(f==='BCNF violation'?(holds&&c!==all?'Vế trái không là siêu khóa, nên vi phạm BCNF.':'Không phải một vi phạm BCNF theo điều kiện câu hỏi.'):(holds?'Suy diễn được.':'Không suy diễn được.'));
      };steps.push(...options.map(o=>explainOption(o.text)));if(choice!=null&&choice!==answer)why=explainOption(choice);
    }else if(f==='Extraneous attribute'){
      const explainOption=o=>{const p=o.match(/^([A-Z]+) trong ([A-Z]+)→([A-Z]+)$/);if(!p)return o;const x=mask(p[2])&~mask(p[1]),y=mask(p[3]),c=close(x);return o+': sau khi bỏ thuộc tính, '+show(x)+'⁺ = '+show(c)+'. '+((c&y)===y?'Vẫn suy ra vế phải, thuộc tính thừa.':'Không suy ra vế phải, thuộc tính không thừa.');};
      steps.push(...options.map(o=>explainOption(o.text)));if(choice!=null&&choice!==answer)why=explainOption(choice);
    }else if(f==='Lossless'||f==='Dependency preservation'){
      function explainOption(o){const m=o.match(/R₁\(([A-Z]+)\), R₂\(([A-Z]+)\)/);if(!m)return o;const a=mask(m[1]),b=mask(m[2]),inter=a&b,c=close(inter);
        if(f==='Lossless')return o+': giao = '+show(inter)+', giao⁺ = '+show(c)+'. '+((c&a)===a||(c&b)===b?'Giao xác định ít nhất một lược đồ con: nối không mất mát.':'Giao không xác định trọn vẹn lược đồ con nào: không bảo đảm nối không mất mát.');
        const proj=(z)=>arr.filter(x=>(x&z)===x).flatMap(x=>bits(close(x)&z&~x).map(y=>[x,y]));
        const G=[...proj(a),...proj(b)],bad=rules.find(([x,y])=>(close(x,G)&y)!==y);
        return o+': '+(bad?'Không suy ra được '+fdText(...bad)+' từ hợp các FD chiếu; không bảo toàn phụ thuộc.':'Hợp các FD chiếu suy ra tất cả FD gốc; bảo toàn phụ thuộc.');
      }steps.push(...options.map(o=>explainOption(o.text)));if(choice!=null&&choice!==answer)why=explainOption(choice);
    }else if(f==='Equivalent cover'){
      const ex=o=>{const G=o.replace(/[{}]/g,'').split(',').map(s=>s.trim().split('→').map(mask));const bad=rules.find(([x,y])=>(close(x,G)&y)!==y)||G.find(([x,y])=>(close(x)&y)!==y);return o+': '+(bad?'Không bảo đảm tương đương; FD '+fdText(...bad)+' không được suy diễn theo một chiều.':'Hai tập suy diễn lẫn nhau, cùng bao đóng.');};
      steps.push(...options.map(o=>ex(o.text)));if(choice!=null&&choice!==answer)why=ex(choice);
    }else matched=false;
    if(!matched)return false;
    base.steps=steps;base.why=why;return true;
  }
  if(q.topic===4&&fd())return base;
  // For relational operations, recompute intermediate tuples from the question.
  const rel=stem.match(/R\(A(?:,B)?\)\s*=\s*(\{[^}]*\}|∅)/),other=stem.match(/S\((?:A|B,C|B)\)\s*=\s*(\{[^}]*\}|∅)/);
  if(q.topic===3&&rel){
    const R=rel[1],S=other?.[1],rows=tup(R),second=S?tup(S):[];
    let steps=[],result=answer;
    if(['R ∪ S','R ∩ S','R − S','S − R'].includes(f)&&S){let r=numset(R),s=numset(S);const common=r.filter(x=>s.includes(x));steps=['Các bộ chỉ thuộc R: '+fmt(r.filter(x=>!s.includes(x)))+'.','Các bộ chung: '+fmt(common)+'.','Các bộ chỉ thuộc S: '+fmt(s.filter(x=>!r.includes(x)))+'.',q.exp];}
    else if(f==='Selection'||f==='Select-project'){
      const n=Number(stem.match(/B\s*≥\s*(\d+)/)?.[1]);if(Number.isFinite(n)){const pass=rows.filter(x=>x[1]>=n),fail=rows.filter(x=>x[1]<n);steps=['Kiểm tra B ≥ '+n+' trên từng bộ.','Các bộ giữ lại: '+tuples(pass)+'.','Các bộ loại: '+tuples(fail)+'.',f==='Selection'?'Đếm các bộ giữ lại: '+pass.length+'.':'Chiếu A và loại trùng: '+fmt(nums(pass.map(x=>x[0])))+'.'];}}
    else if(f==='Projection'){steps=['Đọc cột A: '+rows.map(x=>x[0]).join(', ')+'.','Loại bỏ giá trị lặp vì đại số quan hệ dùng ngữ nghĩa tập hợp.','Kết quả: '+fmt(nums(rows.map(x=>x[0])))+'.'];}
    else if(['Natural join','Theta join','Outer join'].includes(f)&&S){
      const cmp=f==='Theta join'?((b,c)=>b>c):((b,c)=>b===c);
      const per=rows.map(([a,b])=>{const hit=second.filter(([c])=>cmp(b,c));return {a,b,hit,n:f==='Outer join'?Math.max(1,hit.length):hit.length};});
      steps=['Điều kiện nối: '+(f==='Theta join'?'R.B > S.B':'R.B = S.B')+'.',...per.map(v=>'Bộ ('+v.a+','+v.b+'): '+v.hit.length+' bộ đối ứng'+(f==='Outer join'&&!v.hit.length?' → 1 bộ bổ sung NULL':'')+'.'),'Tổng số bộ = '+per.map(v=>v.n).join(' + ')+' = '+per.reduce((n,v)=>n+v.n,0)+'.'];}
    else if(f==='Division'&&S){let wanted=numset(S);steps=['Phép chia yêu cầu mỗi A kết hợp với mọi B trong S: '+S+'.',...nums(rows.map(x=>x[0])).map(a=>{let got=nums(rows.filter(x=>x[0]===a).map(x=>x[1])),missing=wanted.filter(x=>!got.includes(x));return 'A='+a+': B hiện có '+fmt(got)+'. '+(missing.length?'Thiếu '+fmt(missing)+', loại.':'Đủ tất cả B, giữ lại.');}),q.exp];}
    else if(f==='Extended grouping'){const g=Number(stem.match(/nhóm A=(\d+)/)?.[1]);const selected=rows.filter(x=>x[0]===g);steps=['Lọc các bộ có A='+g+': '+tuples(selected)+'.',q.exp];}
    if(steps.length){base.steps=steps;base.why=compare(result,choice);return base;}
  }
  // Method notes are paired with each item's data-specific original solution.
  const methods={
    'ER 1:1':'Xác định số đối tượng tối đa ở cả hai phía. 1:1 nếu mỗi phía có tối đa một đối tượng đối ứng; số tối thiểu không làm thay đổi tỷ số.',
    'ER min-max':'Đọc phía thực thể được hỏi. min=0 nếu tham gia không bắt buộc, min=1 nếu bắt buộc; max=N nếu có thể tham gia nhiều lần.',
    'ER participation':'Tách hai phía của liên kết. Nếu mọi thực thể bắt buộc tham gia thì toàn bộ; nếu cho phép không tham gia thì bộ phận.',
    'ER relationship attr':'Kiểm tra giá trị có xác định được từ khóa của một phía không. Nếu phụ thuộc cặp đối tượng, nó thuộc liên kết.',
    'ER mapping':'Xác định phía một và phía nhiều. Một giá trị khóa ngoài ở mỗi dòng phía nhiều đủ biểu diễn tham chiếu; không lưu danh sách trong một ô.',
    'ER weak':'Kiểm tra khóa bộ phận có duy nhất toàn cục không. Nếu chỉ duy nhất trong phạm vi chủ, ghép nó với khóa của chủ.',
    'ER multivalued':'Mỗi ô chỉ lưu một giá trị theo 1NF. Chuyển mỗi giá trị đa trị thành một bộ trong bảng riêng có khóa chủ.',
    'ER event':'Một sự kiện có khóa riêng và tham chiếu đúng một đối tượng ở mỗi phía. Đếm từng liên kết trực tiếp; không đếm các cặp liên kết suy diễn.',
    'ER relationship count':'Tính một bảng cho mỗi thực thể, thêm một bảng cho mỗi liên kết M:N, còn liên kết 1:N dùng khóa ngoại ở phía nhiều.',
    'ER repeated event':'Cặp mã hai phía chỉ xác định quan hệ giữa đối tượng; nếu một cặp lặp nhiều lần thì khóa cặp không phân biệt sự kiện.',
    'Cartesian cardinality':'Số bộ của tích Đề-các là tích số bộ hai quan hệ, không phải tổng.',
    'Cartesian degree':'Bậc quan hệ là số thuộc tính. Tích Đề-các ghép tất cả cột hai phía; số bộ không tham gia tính bậc.',
    'Set sizes':'Khi cộng số bộ của R và S, các bộ chung bị tính hai lần; trừ đi đúng một lần số bộ chung.',
    'Difference size':'Hiệu P−Q có hướng: bắt đầu từ P, chỉ bỏ các bộ xuất hiện trong Q.',
    'DDL create':'Đọc từng yêu cầu: tên bảng, tên cột, kiểu dữ liệu và khóa chính. CREATE TABLE khai báo đúng tất cả các thành phần đó.',
    'DDL add':'ALTER TABLE thay đổi cấu trúc bảng có sẵn; ADD thêm cột, còn UPDATE chỉ sửa giá trị trong cột.',
    'DDL drop column':'Phân biệt DROP COLUMN (xóa một cột), DROP TABLE (xóa cả bảng) và DELETE (xóa các dòng).',
    'BETWEEN rows':'Đánh giá từng dòng bằng điều kiện gia >= cận dưới AND gia <= cận trên. Hai cận đều được tính.',
    'ORDER LIMIT':'Thực hiện ORDER BY trước: gia giảm dần, nếu bằng nhau thì id tăng dần. Sau đó bỏ số dòng offset và lấy tối đa count.',
    'Distinct count':'SELECT DISTINCT gia chiếu chỉ cột gia rồi loại bỏ các giá trị trùng; không đếm id.',
    'LIKE prefix':'Trong LIKE, % khớp chuỗi dài bất kỳ kể cả rỗng. Đặt % ở cuối mẫu nghĩa là so khớp tiền tố.',
    'SUBSTRING':'Vị trí ký tự trong MySQL bắt đầu từ 1, tham số thứ ba là độ dài cần lấy, không phải vị trí kết thúc.',
    'DATEDIFF':'DATEDIFF(later, earlier) tính ngày thứ nhất trừ ngày thứ hai; không cộng thêm 1 để đếm hai đầu.',
    'IF':'Tính biểu thức điều kiện trước. Nếu đúng trả đối số thứ hai, nếu sai trả đối số thứ ba.',
    'REPLACE':'Tìm tất cả lần xuất hiện của chuỗi cần thay; thay mỗi lần bằng chuỗi mới, giữ phần khác nguyên vẹn.',
    'COUNT nonnull':'COUNT(cột) bỏ NULL nhưng giữ các giá trị lặp; COUNT(*) đếm tất cả dòng.',
    'COUNT DISTINCT':'Bỏ NULL, sau đó loại các giá trị lặp rồi đếm.',
    'SUM':'Bỏ NULL và cộng tất cả giá trị còn lại, kể cả những giá trị lặp.',
    'AVG':'Lấy SUM(cột) chia COUNT(cột), không chia COUNT(*) khi cột chứa NULL.',
    'GROUP BY SUM':'Phân nhóm theo kho trước, rồi cộng sl riêng trong nhóm được hỏi. Không loại dòng trùng trừ khi có DISTINCT.',
    'HAVING':'Tính SUM cho từng nhóm, rồi mới áp dụng HAVING lên tổng của nhóm. Điều kiện > không bao gồm giá trị bằng ngưỡng.',
    'Revenue':'Doanh thu sau chiết khấu = số lượng × đơn giá × (1−discount). Discount là tỷ lệ giảm, không phải tỷ lệ còn lại.',
    'Left join count':'Đếm các cặp khách–đơn khớp khóa. Mỗi khách không có đơn vẫn tạo một dòng với phía đơn NULL; COUNT(*) tính dòng đó.',
    'Left join count FK':'COUNT(o.id) bỏ dòng có o.id NULL, vì vậy khách không có đơn có số đếm 0 dù LEFT JOIN vẫn giữ khách.',
    'Anti join':'LEFT JOIN giữ khách không có đơn với các cột phía đơn NULL. WHERE o.id IS NULL chỉ chọn các khách đó nếu id đơn không NULL.',
    'EXISTS':'Với mỗi khách, kiểm tra có ít nhất một đơn có customer_id bằng id khách. EXISTS không yêu cầu đúng một đơn.',
    'Subquery AVG':'Tính giá trung bình toàn bộ bảng một lần, sau đó so sánh giá từng dòng với ngưỡng bằng dấu >.'
  };
  let method=methods[f];
  if(!method&&q.topic===1)method='Phân biệt đối tượng đang được hỏi: dữ liệu thực tế, lược đồ mô tả dữ liệu, mô hình biểu diễn hay chức năng quản trị. Đối chiếu từng phương án với định nghĩa.';
  if(!method&&q.topic===2)method='Xác định thực thể, thuộc tính và liên kết; đọc các ràng buộc số lượng và tham gia riêng ở từng phía.';
  if(!method&&q.topic===3)method='Xác định phép toán và ngữ nghĩa tập hợp; kiểm tra số thuộc tính, điều kiện trên bộ và việc loại trùng.';
  if(!method&&q.topic===4)method='Phân biệt phụ thuộc hàm, bao đóng, khóa tối thiểu và các điều kiện dạng chuẩn. Không suy ngược X→Y thành Y→X nếu chưa có chứng minh.';
  if(!method&&q.topic===5)method='Phân biệt cấu trúc bảng, kiểu dữ liệu, khóa và ràng buộc toàn vẹn.';
  if(!method&&q.topic===6)method='Đọc đúng cột được SELECT, điều kiện WHERE, cách loại trùng và sắp xếp; chỉ lấy số dòng LIMIT sau sắp xếp nếu có.';
  if(!method&&q.topic===7)method='Kiểm tra kiểu tham số, thứ tự đối số và quy tắc xử lý NULL của hàm MySQL được hỏi.';
  if(!method&&q.topic===8)method='Xác định tập dòng đầu vào, cách gom nhóm, hàm tổng hợp và cách xử lý NULL.';
  if(!method&&q.topic===9)method='Kiểm tra khóa nối, điều kiện đối ứng, kiểu JOIN và phạm vi truy vấn con.';
  if(!method&&q.topic===10)method='Phân biệt thao tác trên dữ liệu (INSERT, UPDATE, DELETE), thay đổi cấu trúc và chuyển đổi mô hình; xét các ràng buộc trước khi cập nhật.';
  base.steps=[method,q.exp].filter(Boolean);
  if(choice!=null&&choice!==answer)base.why='Bạn chọn “'+choice+'”. Theo quy tắc áp dụng cho câu này, đáp án phải là “'+answer+'”. '+q.exp;
  return base;
}
