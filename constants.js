// Dimensoes do nivel (em pixels)
export const CIRCLE_DIAMETER = 260;
export const BUBBLE_DIAMETER = 50;
export const MAX_BUBBLE_OFFSET = (CIRCLE_DIAMETER - BUBBLE_DIAMETER) / 2;

// Configuracao do sensor
export const SENSOR_INTERVAL_MS = 30;
export const SMOOTHING_FACTOR = 0.8;

// Limites de angulo
export const LEVEL_THRESHOLD_DEG = 1;
export const MAX_TILT_DEG = 45;

// Interacao
export const LONG_PRESS_DELAY_MS = 600;

// Proporcoes dos aneis de referencia
export const RING_LARGE_RATIO = 0.66;
export const RING_SMALL_RATIO = 0.33;

// Paleta de cores
export const COLORS = {
  background: '#1a1a2e',
  surface: '#0f0f23',
  primary: '#2ecc40',
  inactive: '#555',
  bubbleInactive: '#aaa',
  text: '#eee',
  textSecondary: '#ddd',
  textMuted: '#888',
  textHint: '#666',
  button: '#2a2a4a',
  buttonActive: '#3a3a6a',
  buttonBorder: '#6a6aff',
};
