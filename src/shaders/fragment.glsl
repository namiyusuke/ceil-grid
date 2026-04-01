precision highp float;

uniform sampler2D texture;
uniform float time;
uniform float moveScale;
uniform float ar;
uniform float imageAr;
uniform vec2 pointer;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 suv = vUv;

  // Aspect ratio correction so grid cells are square
  if (ar >= 1.0) {
    suv.y -= 0.5;
    suv.y /= ar;
    suv.y += 0.5;
  } else {
    suv.x -= 0.5;
    suv.x *= ar;
    suv.x += 0.5;
  }

  vec2 correctedPointer = pointer;
  if (ar >= 1.0) {
    correctedPointer.y -= 0.5;
    correctedPointer.y /= ar;
    correctedPointer.y += 0.5;
  } else {
    correctedPointer.x -= 0.5;
    correctedPointer.x *= ar;
    correctedPointer.x += 0.5;
  }

  // Snap to grid
  float div = 20.0;
  float sx = ceil(suv.x * div) / div;
  float sy = ceil(suv.y * div) / div;

  // Direction & distance to pointer
  vec2 diff = correctedPointer - vec2(sx, sy);
  float angle = atan(diff.y, diff.x);
  float d = 1.0 - min(length(diff) * 2.0, 1.0);
  d = pow(d, 2.0);

  // Displace UV toward pointer
  float move = 0.02 * d * moveScale;
  uv.x += move * cos(angle);
  uv.y += move * sin(angle);

  // Cover-style UV adjustment (like CSS background-size: cover)
  float ratio = ar / imageAr;
  if (ratio > 1.0) {
    uv.y = (uv.y - 0.5) / ratio + 0.5;
  } else {
    uv.x = (uv.x - 0.5) * ratio + 0.5;
  }

  vec4 color = texture2D(texture, uv);
  gl_FragColor = color;
}
