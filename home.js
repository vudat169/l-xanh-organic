// ===== Banner: chuyển qua trái / phải =====
var slides = document.querySelectorAll('.slide'), current = 0;
function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach(function (s, k) { s.hidden = k !== current; });
}
if (slides.length) { // chỉ trang chủ mới có banner
  document.querySelector('.prev').addEventListener('click', function () { show(current - 1); });
  document.querySelector('.next').addEventListener('click', function () { show(current + 1); });
}

// ===== Lọc câu hỏi theo loại da =====
var chips = document.querySelectorAll('.chip');
function setFilter(skin) {
  chips.forEach(function (c) {
    var on = c.dataset.skin === skin;
    c.classList.toggle('active', on);
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  var shown = 0;
  document.querySelectorAll('#comment-list .comment').forEach(function (cm) {
    var ok = skin === 'all' || cm.dataset.skin === skin;
    cm.hidden = !ok;
    if (ok) shown++;
  });
  document.getElementById('no-result').hidden = shown !== 0;
}
chips.forEach(function (c) {
  c.addEventListener('click', function () { setFilter(c.dataset.skin); });
});

// ===== Gửi câu hỏi: thêm bình luận mới (chỉ trên trang, không lưu) =====
document.getElementById('qa-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var ten = document.getElementById('ten').value.trim();
  var da = document.getElementById('loai-da').value;
  var ch = document.getElementById('cau-hoi').value.trim();
  if (!ten || !ch) return;
  var box = document.createElement('div');
  box.className = 'comment';
  box.dataset.skin = da;
  var who = document.createElement('span'); who.className = 'who'; who.textContent = ten;
  var tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = da;
  var p = document.createElement('p'); p.textContent = ch;
  box.appendChild(who); box.appendChild(tag); box.appendChild(p);
  document.getElementById('comment-list').prepend(box);
  e.target.reset();
  setFilter('all'); // hiện tất cả để thấy câu hỏi vừa gửi
});

  // ===== Tự chuyển banner sau 3 giây =====
  if (slides.length) {
    var banner = document.querySelector('.banner');
    var timer;
    var stopAuto = function () { clearInterval(timer); };
    var startAuto = function () {
      stopAuto();
      timer = setInterval(function () { show(current + 1); }, 3000);
    };
    banner.addEventListener('mouseenter', stopAuto);   // rê chuột vào thì dừng
    banner.addEventListener('mouseleave', startAuto);  // rời chuột thì chạy tiếp
    document.querySelector('.prev').addEventListener('click', startAuto);
    document.querySelector('.next').addEventListener('click', startAuto);
    startAuto();
  }