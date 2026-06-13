import { useEffect, useRef, useState, useCallback } from 'react';
import { Platform } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import {
  LEVEL_THRESHOLD_DEG,
  MAX_BUBBLE_OFFSET,
  SMOOTHING_FACTOR,
  SENSOR_INTERVAL_MS,
  MAX_TILT_DEG,
} from '../constants';
import { calculateTiltAngle, clampToCircle, lowPassFilter } from '../utils';

const ZERO_OFFSET = { x: 0, y: 0 };

export function useBubbleLevel() {
  const [permissionStatus, setPermissionStatus] = useState(null);
  const [angles, setAngles] = useState(ZERO_OFFSET);
  const [bubblePosition, setBubblePosition] = useState(ZERO_OFFSET);
  const [isLevel, setIsLevel] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [calibration, setCalibration] = useState(ZERO_OFFSET);

  const smoothed = useRef({ x: 0, y: 0 });
  const wasLevelRef = useRef(false);
  // Ref para capturar os angulos correntes sem depender do estado (evita stale closure)
  const anglesRef = useRef(ZERO_OFFSET);

  const requestPermission = useCallback(async () => {
    if (Platform.OS === 'ios') {
      const { status } = await Accelerometer.requestPermissionsAsync();
      setPermissionStatus(status === 'granted');
    } else {
      setPermissionStatus(true);
    }
  }, []);

  useEffect(() => {
    requestPermission();
  }, [requestPermission]);

  useEffect(() => {
    if (permissionStatus !== true || isLocked) return;

    Accelerometer.setUpdateInterval(SENSOR_INTERVAL_MS);

    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      smoothed.current.x = lowPassFilter(smoothed.current.x, x, SMOOTHING_FACTOR);
      smoothed.current.y = lowPassFilter(smoothed.current.y, y, SMOOTHING_FACTOR);

      const rawX = calculateTiltAngle(smoothed.current.x, smoothed.current.y, z);
      const rawY = calculateTiltAngle(smoothed.current.y, smoothed.current.x, z);

      const calibratedX = rawX - calibration.x;
      const calibratedY = rawY - calibration.y;

      anglesRef.current = { x: calibratedX, y: calibratedY };
      setAngles(anglesRef.current);

      const scale = MAX_BUBBLE_OFFSET / MAX_TILT_DEG;
      const clamped = clampToCircle(
        calibratedX * scale,
        -calibratedY * scale,
        MAX_BUBBLE_OFFSET,
      );
      setBubblePosition(clamped);

      const leveled =
        Math.abs(calibratedX) <= LEVEL_THRESHOLD_DEG &&
        Math.abs(calibratedY) <= LEVEL_THRESHOLD_DEG;
      setIsLevel(leveled);

      if (leveled && !wasLevelRef.current) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      wasLevelRef.current = leveled;
    });

    return () => subscription.remove();
  }, [permissionStatus, isLocked, calibration]);

  const calibrate = useCallback(() => {
    const current = anglesRef.current;
    setCalibration((prev) => ({
      x: prev.x + current.x,
      y: prev.y + current.y,
    }));
  }, []);

  const resetCalibration = useCallback(() => {
    setCalibration(ZERO_OFFSET);
  }, []);

  const toggleLock = useCallback(() => {
    setIsLocked((prev) => !prev);
  }, []);

  return {
    permissionStatus,
    angles,
    bubblePosition,
    isLevel,
    isLocked,
    requestPermission,
    calibrate,
    resetCalibration,
    toggleLock,
  };
}
