import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { Motion } from '@capacitor/motion';

export type MotionPermissionState =
  | 'checking'
  | 'prompt-needed'
  | 'granted'
  | 'denied'
  | 'unsupported';

interface DeviceMotionConstructorWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

interface UseShakeDetectionOptions {
  onShake: () => void;
  enabled?: boolean;
  threshold?: number;
  cooldownMs?: number;
}

function getInitialMotionPermission(): MotionPermissionState {
  if (Capacitor.isNativePlatform()) {
    return 'granted';
  }
  if (typeof window === 'undefined' || !('DeviceMotionEvent' in window)) {
    return 'unsupported';
  }
  const dm = window.DeviceMotionEvent as unknown as DeviceMotionConstructorWithPermission;
  return typeof dm.requestPermission === 'function' ? 'prompt-needed' : 'granted';
}

export function useShakeDetection({
  onShake,
  enabled = true,
  threshold = 17,
  cooldownMs = 1500,
}: UseShakeDetectionOptions) {
  const [permission, setPermission] = useState<MotionPermissionState>(
    getInitialMotionPermission,
  );
  const lastTriggerRef = useRef<number>(0);
  const lastAccelRef = useRef<{ x: number; y: number; z: number } | null>(null);
  const onShakeRef = useRef(onShake);

  useEffect(() => {
    onShakeRef.current = onShake;
  }, [onShake]);

  const requestMotionPermission = useCallback(async (): Promise<boolean> => {
    if (Capacitor.isNativePlatform()) {
      setPermission('granted');
      return true;
    }

    if (typeof window === 'undefined' || !('DeviceMotionEvent' in window)) {
      setPermission('unsupported');
      return false;
    }

    const dm = window.DeviceMotionEvent as unknown as DeviceMotionConstructorWithPermission;
    if (typeof dm.requestPermission !== 'function') {
      setPermission('granted');
      return true;
    }

    try {
      const result = await dm.requestPermission();
      if (result === 'granted') {
        setPermission('granted');
        return true;
      }
      setPermission('denied');
      return false;
    } catch {
      setPermission('denied');
      return false;
    }
  }, []);

  useEffect(() => {
    if (!enabled || permission !== 'granted') return;

    const handleAccelerationSample = (x: number, y: number, z: number) => {
      const now = Date.now();
      if (now - lastTriggerRef.current < cooldownMs) {
        lastAccelRef.current = { x, y, z };
        return;
      }

      const prev = lastAccelRef.current;
      lastAccelRef.current = { x, y, z };
      if (!prev) return;

      const deltaX = Math.abs(x - prev.x);
      const deltaY = Math.abs(y - prev.y);
      const deltaZ = Math.abs(z - prev.z);
      const deltaMagnitude = Math.sqrt(deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ);

      if (deltaMagnitude > threshold) {
        lastTriggerRef.current = now;
        onShakeRef.current();
      }
    };

    if (Capacitor.isNativePlatform()) {
      let handle: PluginListenerHandle | undefined;
      let cancelled = false;

      Motion.addListener('accel', (event) => {
        const accel = event.accelerationIncludingGravity ?? event.acceleration;
        if (!accel) return;
        handleAccelerationSample(accel.x, accel.y, accel.z);
      })
        .then((listener) => {
          if (cancelled) {
            listener.remove();
          } else {
            handle = listener;
          }
        })
        .catch(() => {
          // Native accelerometer unavailable
        });

      return () => {
        cancelled = true;
        handle?.remove();
      };
    }

    const onDeviceMotion = (event: DeviceMotionEvent) => {
      const accel = event.acceleration ?? event.accelerationIncludingGravity;
      if (!accel) return;
      const x = accel.x ?? 0;
      const y = accel.y ?? 0;
      const z = accel.z ?? 0;

      if (event.acceleration && event.acceleration.x !== null) {
        const linearMag = Math.sqrt(x * x + y * y + z * z);
        const now = Date.now();
        if (linearMag > threshold * 0.72 && now - lastTriggerRef.current >= cooldownMs) {
          lastTriggerRef.current = now;
          onShakeRef.current();
          return;
        }
      }

      handleAccelerationSample(x, y, z);
    };

    window.addEventListener('devicemotion', onDeviceMotion);
    return () => window.removeEventListener('devicemotion', onDeviceMotion);
  }, [enabled, permission, threshold, cooldownMs]);

  return {
    permission,
    requestMotionPermission,
  };
}
