// Öffnungsstatus und Scroll-Reveal, kein Framework
(function(){
  var H = [[11.5,22],[11.5,22],[11.5,22],[11.5,22],[11.5,22],[13,22],[15,21.5]];
  var now = new Date();
  var d = (now.getDay() + 6) % 7;            // 0 = Montag
  var h = now.getHours() + now.getMinutes()/60;
  function isOpen(){
    var r = H[d];
    if (r && h >= r[0] && h < Math.min(r[1], 24)) return true;
    var prev = H[(d + 6) % 7];               // Öffnung über Mitternacht
    return !!(prev && prev[1] > 24 && h < prev[1] - 24);
  }
  var el = document.getElementById('status');
  if (el) {
    var open = isOpen();
    el.className = 'status ' + (open ? 'open' : 'closed');
    el.querySelector('.txt').textContent = open ? 'Jetzt geöffnet' : 'Gerade geschlossen';
  }
  var row = document.querySelector('tr[data-day="' + d + '"]');
  if (row) row.classList.add('today');
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    items.forEach(function(i){ io.observe(i); });
  } else { items.forEach(function(i){ i.classList.add('in'); }); }
})();
