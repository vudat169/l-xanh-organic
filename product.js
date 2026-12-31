// ===== Nội dung review theo sản phẩm: san-pham.html?sp=1..4 =====
var SP = {
    2: { name: 'Sữa rửa mặt Trà Xanh 100ml', price: 159000, img: 'sữa rửa mặt trà xanh.jpg',
      lead: 'Sữa rửa mặt dạng gel cho da dầu, cảm nhận sau 4 tuần dùng sáng và tối.',
      rows: [['Chiết xuất trà xanh', 'Chống oxy hóa', 'Ít gây kích ứng'], ['Glycerin', 'Giữ ẩm', 'Hợp nhiều loại da']],
      exp: 'Bọt ít, rửa xong da sạch mà không quá căng.', pros: ['Dịu nhẹ', 'Mùi thơm nhẹ'], cons: ['Không tẩy trang được lớp trang điểm đậm'],
      step: 'Lấy một lượng vừa đủ, tạo bọt, massage nhẹ rồi rửa sạch.' },
    3: { name: 'Toner Hoa Cúc 150ml', price: 189000, img: 'toner hoa cúc.jpg',
      lead: 'Toner không cồn cho da nhạy cảm, ghi lại sau 4 tuần sử dụng.',
      rows: [['Nước hoa cúc', 'Làm dịu da', 'Người dị ứng họ cúc nên tránh'], ['Panthenol', 'Hỗ trợ phục hồi', 'Ít gây kích ứng']],
      exp: 'Thấm nhanh, da mềm hơn và bớt khô sau khi rửa mặt.', pros: ['Không cồn', 'Không bết'], cons: ['Cấp ẩm ở mức vừa phải'],
      step: 'Thấm toner ra bông hoặc lòng bàn tay, vỗ nhẹ lên da.' },
    4: { name: 'Kem dưỡng Nha Đam 50ml', price: 229000, img: 'kem dưỡng nha đam.jpg',
      lead: 'Kem dưỡng kết cấu mỏng, ghi lại sau 4 tuần dùng buổi tối.',
      rows: [['Gel nha đam', 'Làm mát, cấp ẩm', 'Nên thử trước'], ['Squalane thực vật', 'Khóa ẩm', 'Hợp da khô']],
      exp: 'Kem thấm khá nhanh, sáng dậy da đỡ khô.', pros: ['Nhẹ mặt', 'Cấp ẩm tốt'], cons: ['Da rất dầu có thể thấy hơi bóng'],
      step: 'Thoa một lớp mỏng sau serum.' }
  };
  var p = SP[new URLSearchParams(location.search).get('sp')];
  if (p) { // sp=1 (serum) dùng nội dung viết sẵn trong HTML
    var q = function (s) { return document.querySelector(s); };
    var li = function (a) { return a.map(function (x) { return '<li>' + x + '</li>'; }).join(''); };
    var money = p.price.toLocaleString('vi-VN') + 'đ';
    document.title = 'Review ' + p.name + ' | Lá Xanh Organic';
    q('article h1').textContent = 'Review ' + p.name;
    q('article .lead').textContent = p.lead;
    q('.hero-img').innerHTML = '<img src="images/' + p.img + '" alt="' + p.name + '" onerror="this.remove()"><span>Ảnh sản phẩm</span>';
    q('article tbody').innerHTML = p.rows.map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('');
    document.querySelectorAll('article h2')[1].nextElementSibling.textContent = p.exp;
    var ul = document.querySelectorAll('.proscons ul');
    ul[0].innerHTML = li(p.pros);
    ul[1].innerHTML = li(p.cons);
    q('.steps').innerHTML = li([p.step]);
    q('.skin-guide').innerHTML = '<div>Hãy thử trên vùng da nhỏ trước khi dùng, nhất là với da nhạy cảm.</div>';
    q('.inline-cta p').textContent = 'Muốn thử sản phẩm này? Giá ' + money + '.';
    q('#buy-title').textContent = p.name;
    q('.price').textContent = money;
    q('.price').dataset.price = p.price;
  }
