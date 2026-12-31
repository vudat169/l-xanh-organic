  // ===== Tiền: 289000 -> 289.000đ =====
  function vnd(n) { return n.toLocaleString('vi-VN') + 'đ'; }

  var PRICE = Number(document.querySelector('.price').dataset.price); // đơn giá
  var FREE_SHIP_FROM = 399000;  // miễn phí giao hàng từ mức này
  var SHIP_FEE = 30000;         // phí giao hàng nếu chưa đủ mức

  // ===== Tính tổng tiền theo số lượng =====
  var qtyInput = document.getElementById('so-luong');
  function updateTotal() {
    var qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    var sub = PRICE * qty;
    var ship = sub >= FREE_SHIP_FROM ? 0 : SHIP_FEE;
    var total = sub + ship;
    document.getElementById('tam-tinh').textContent = vnd(sub);
    document.getElementById('phi-ship').textContent = ship === 0 ? 'Miễn phí' : vnd(ship);
    document.getElementById('tong-tien').textContent = vnd(total);
    document.getElementById('qr-amount').textContent = vnd(total);
    return { qty: qty, total: total };
  }
  qtyInput.addEventListener('input', updateTotal);
  updateTotal();

  // ===== Hiện/ẩn QR minh họa theo cách thanh toán =====
  var radios = document.querySelectorAll('input[name="pay"]');
  var qrPanel = document.getElementById('qr-panel');
  var qrApp = document.getElementById('qr-app');
  radios.forEach(function (r) {
    r.addEventListener('change', function () {
      if (r.value === 'cod') {
        qrPanel.classList.remove('show');
      } else {
        qrApp.textContent = r.value === 'momo' ? 'MoMo' : 'VNPAY';
        qrPanel.classList.add('show');
      }
    });
  });

  // ===== Nút đặt hàng (chỉ minh họa): kiểm tra thông tin giao hàng =====
  var orderMsg = document.getElementById('order-msg');
  document.getElementById('btn-order').addEventListener('click', function () {
    var ten = document.getElementById('ho-ten').value.trim();
    var sdt = document.getElementById('sdt').value.replace(/\s/g, '');
    var diaChi = document.getElementById('dia-chi').value.trim();
    orderMsg.classList.remove('error');
    if (!ten || !diaChi) {
      orderMsg.classList.add('error');
      orderMsg.textContent = 'Vui lòng nhập họ tên và địa chỉ nhận hàng.';
      return;
    }
    if (!/^0\d{9}$/.test(sdt)) {
      orderMsg.classList.add('error');
      orderMsg.textContent = 'Số điện thoại cần có 10 số và bắt đầu bằng 0.';
      return;
    }
    var info = updateTotal();
    var pay = document.querySelector('input[name="pay"]:checked').value;
    var names = { momo: 'MoMo', vnpay: 'VNPAY', cod: 'COD' };
    orderMsg.textContent = '';
    var code = 'LX' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('ok-title').textContent = pay === 'cod' ? 'Đặt hàng thành công' : 'Thanh toán thành công';
    document.getElementById('ok-detail').textContent = 'Mã đơn ' + code + ' · ' + ten + ' · ' +
      info.qty + ' × ' + document.getElementById('buy-title').textContent + ' · ' +
      vnd(info.total) + ' · ' + names[pay];
    document.getElementById('success').showModal();
  });

  // ===== Hộp giải thích SSL: bấm dòng bảo mật để mở/đóng =====
  var sslToggle = document.getElementById('ssl-toggle');
  var sslPanel = document.getElementById('ssl-panel');
  function setSsl(open) {
    sslPanel.hidden = !open;
    sslToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  sslToggle.addEventListener('click', function () { setSsl(sslPanel.hidden); });
  document.getElementById('ssl-close').addEventListener('click', function () {
    setSsl(false);
    sslToggle.focus();
  });

