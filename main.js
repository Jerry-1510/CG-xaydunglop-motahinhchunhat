const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

let rect = new Rectangle(150, 100, 50, 50, "orange");

rect.draw(ctx);

const info = document.getElementById("info");
info.innerHTML = `Diện tích: ${rect.getArea()} <br> Chu vi: ${rect.getPerimeter()}`;

setTimeout(() => {
  rect.setLength(300);
  rect.setWidth(150);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  rect.draw(ctx);

  info.innerHTML = `Sau khi thay đổi:<br>Diện tích: ${rect.getArea()} <br> Chu vi: ${rect.getPerimeter()}`;
}, 2000);
