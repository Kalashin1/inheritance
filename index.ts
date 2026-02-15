abstract class Shape {
  type: string;
  area: number;

  fillColor: string;
  outlineColor: string;
  outlineThickness: number;

  constructor(type: string) {
    this.type = type;
  }

  draw(...agrs: unknown[]) {
    console.table([...agrs]);
    return this;
  }
}

class Sphere extends Shape {
  radius: number;
  circumference: number;
  diameter: number;

  draw(radius: number) {
    this.area = Math.pow(Math.PI * radius, 2);
    this.radius = radius;
    this.diameter = radius * 2;
    this.circumference = 2 * Math.PI * radius;
    return this;
  }
}

class Polygon extends Shape {
  width: number;
  length: number;

  draw(length: number, width: number) {
    this.length = length;
    this.width = width;
    this.area = this.length * this.width;
    return this;
  }
}

const circle = new Sphere("circle");

circle.draw(20);

const square = new Polygon("square");

square.draw(10, 10);

class ShapeCreator {
  private circle: Sphere = new Sphere("cricle");
  private square: Polygon = new Polygon("square");
  private rectangle: Polygon = new Polygon("rectangle");

  drawCircle(radius: number) {
    return this.circle.draw(radius);
  }

  drawSquare(side_length: number) {
    return this.square.draw(side_length, side_length);
  }

  drawRectangle(length: number, width: number) {
    return this.rectangle.draw(length, width);
  }
}

class ColorTool {
  fill(color: string, shape: Shape) {
    shape.fillColor = color;
  }

  setOutline(shape: Shape, color: string, width = 2) {
    shape.outlineColor = color;
    shape.outlineThickness = width;
  }
}

const shapeCreatorTool = new ShapeCreator();

shapeCreatorTool.drawCircle(10);
shapeCreatorTool.drawSquare(10);
shapeCreatorTool.drawRectangle(10, 20);

class ToolBox {
  constructor(
    private shapeCreator: ShapeCreator,
    private colorTool: ColorTool,
  ) {}

  createCircle(radius: number) {
    const circle = this.shapeCreator.drawCircle(radius);
    this.colorTool.fill("white", circle);
    this.colorTool.setOutline(circle, "black");
    return circle;
  }

  createSquare(side_length: number) {
    const square = this.shapeCreator.drawSquare(side_length);
    this.colorTool.fill("white", square);
    this.colorTool.setOutline(square, "black");
    return square;
  }

  setFillColor(shape: Shape, color: string) {
    this.colorTool.fill(color, shape);
    return this;
  }
}

const toolBox = new ToolBox(new ShapeCreator(), new ColorTool());

const sphere = toolBox.createCircle(10)
toolBox.setFillColor(sphere, "red")
