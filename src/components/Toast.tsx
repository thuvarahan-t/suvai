import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, sizes, spacing, typography } from '../theme';
import { Icon } from './Icon';

type ShowToast = (message: string) => void;
const ToastContext = createContext<ShowToast | undefined>(undefined);

export function useToast(): ShowToast {
  const toast = useContext(ToastContext);
  if (!toast) {
    throw new Error('useToast must be used inside ToastProvider');
  }
  return toast;
}

export function ToastProvider({ children }: PropsWithChildren) {
  const [toast, setToast] = useState<{ message: string; id: number }>();
  const sequence = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const insets = useSafeAreaInsets();

  const showToast = useCallback((message: string) => {
    if (timer.current) {
      clearTimeout(timer.current);
    }
    setToast({ message, id: ++sequence.current });
    timer.current = setTimeout(() => {
      timer.current = null;
      setToast(undefined);
    }, 2200);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <View
        pointerEvents="none"
        style={[styles.overlay, { top: Math.max(insets.top + spacing[8], 58) }]}
      >
        {toast && (
          <Animated.View
            key={toast.id}
            entering={FadeInDown.duration(250)}
            exiting={FadeOutUp.duration(200)}
            accessibilityLiveRegion="polite"
            style={styles.toast}
          >
            <Icon name="check" size={sizes.iconSmall} color={colors.white} />
            <Text style={styles.message}>{toast.message}</Text>
          </Animated.View>
        )}
      </View>
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 20,
    alignItems: 'center',
    paddingHorizontal: spacing[20],
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    minHeight: sizes.toastHeight,
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[8],
    borderRadius: radii.pill,
    backgroundColor: colors.toast,
  },
  message: { ...typography.toast, color: colors.white, flexShrink: 1 },
});
