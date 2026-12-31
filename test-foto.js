/* NUR in rounds-test: Die KI-Tester haben keine Kamera. Jede Bildauswahl liefert ein Beispielbild. Nie in die echte App übernehmen. */
document.addEventListener('click', function (e) {
  var input = e.target;
  if (!input || input.type !== 'file') return;
  e.preventDefault();
  var c = document.createElement('canvas');
  c.width = 1200; c.height = 900;
  var g = c.getContext('2d');
  g.fillStyle = '#3d2a1c'; g.fillRect(0, 0, 1200, 900);
  g.fillStyle = '#e8b04a'; g.fillRect(450, 200, 300, 550);
  g.fillStyle = '#fff6e0'; g.fillRect(450, 150, 300, 90);
  g.font = '40px sans-serif'; g.fillText('Testbild ' + new Date().toLocaleTimeString('de-DE'), 40, 860);
  c.toBlob(function (b) {
    var d = new DataTransfer();
    d.items.add(new File([b], 'test.jpg', { type: 'image/jpeg' }));
    input.files = d.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, 'image/jpeg', 0.9);
}, true);
