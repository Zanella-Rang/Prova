const RAD_TO_DEG = 180 / Math.PI;

/**
 * Calcula o angulo de inclinacao de um eixo em graus,
 * usando atan2 sobre os valores do acelerometro.
 */
export function calculateTiltAngle(primaryAxis, secondaryAxis, zAxis) {
  return Math.atan2(primaryAxis, Math.hypot(secondaryAxis, zAxis)) * RAD_TO_DEG;
}

/**
 * Limita uma posicao (x, y) ao interior de um circulo de raio maximo.
 * Retorna a posicao original se ja estiver dentro, ou a projeta na borda.
 */
export function clampToCircle(x, y, maxRadius) {
  const distance = Math.hypot(x, y);
  if (distance <= maxRadius) return { x, y };

  const ratio = maxRadius / distance;
  return { x: x * ratio, y: y * ratio };
}

/**
 * Filtro passa-baixa para suavizar leituras ruidosas do sensor.
 * factor proximo de 1 = mais suave (mais inercial).
 */
export function lowPassFilter(previous, current, factor) {
  return previous * factor + current * (1 - factor);
}
