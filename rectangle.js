function Rectangle(length, width, x, y, color) {
  this.length = length;
  this.width = width;
  this.x = x;
  this.y = y;
  this.color = color || "blue";

  this.getArea = function () {
    return this.length * this.width;
  };

  this.getPerimeter = function () {
    return 2 * (this.length + this.width);
  };

  this.draw = function (ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.length, this.width);
  };

  this.setLength = function (newLength) {
    this.length = newLength;
  };

  this.setWidth = function (newWidth) {
    this.width = newWidth;
  };
}
