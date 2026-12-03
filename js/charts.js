/* Chart Drawing */
function drawSpark(cv, hist, up) {
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var w = cv.width, h = cv.height;
  ctx.clearRect(0, 0, w, h);
  var min = Math.min.apply(null, hist);
  var max = Math.max.apply(null, hist);
  var range = (max - min) || 1;
  var pad = 5;
  ctx.beginPath();
  for (var i = 0; i < hist.length; i++) {
    var x = pad + (i / (hist.length - 1)) * (w - pad * 2);
    var y = h - pad - ((hist[i] - min) / range) * (h - pad * 2);
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  }
  ctx.strokeStyle = up ? '#22c55e' : '#f43f5e';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
}
