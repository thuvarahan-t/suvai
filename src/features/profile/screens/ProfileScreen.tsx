import { useState } from 'react';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { AppTabsParamList } from '../../../app/navigation/types';
import { Icon } from '../../../components/Icon';
import { useToast } from '../../../components/Toast';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { getUserAvatarSource } from '../../auth/avatar';
import { isDemoAccount } from '../../auth/demoAccount';
import { signOut } from '../../auth/session';
import { clearSession } from '../../auth/slice';
import { selectFavourites } from '../../favourites/slice';

type Props = BottomTabScreenProps<AppTabsParamList, 'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const user = useAppSelector(state => state.auth.user);
  const total = useAppSelector(state => selectFavourites(state).length);
  const dispatch = useAppDispatch();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);

  const logOut = async () => {
    if (pending) {
      return;
    }
    setPending(true);
    setSignOutFailed(false);
    try {
      await signOut();
      toast('Signed out');
      dispatch(clearSession());
    } catch {
      setSignOutFailed(true);
      setPending(false);
    }
  };

  if (!user) {
    return null;
  }

  const avatarSource = getUserAvatarSource(user);
  const demoProfile = isDemoAccount(user);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: Math.max(62, insets.top + spacing[12]) },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text accessibilityRole="header" style={styles.title}>
        Profile
      </Text>
      <Animated.View
        entering={FadeInDown.duration(600).delay(50)}
        style={styles.identity}
      >
        <View style={styles.avatarRing}>
          {avatarSource && !avatarFailed ? (
            <Image
              source={avatarSource}
              resizeMode="cover"
              style={styles.avatar}
              onError={() => setAvatarFailed(true)}
              accessible={false}
            />
          ) : (
            <View style={styles.avatar}>
              <Icon
                name="user"
                size={sizes.iconHero}
                color={colors.secondary}
              />
            </View>
          )}
        </View>
        <Text style={styles.name}>
          {[user.firstName, user.lastName].filter(Boolean).join(' ')}
        </Text>
        <Text style={styles.handle}>@{user.username}</Text>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.duration(600).delay(120)}
        style={styles.group}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Saved recipes, ${total}`}
          onPress={() => navigation.navigate('Favourites')}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <View style={[styles.tile, styles.savedTile]}>
            <Icon name="heart" size={sizes.iconSmall} color={colors.white} />
          </View>
          <Text style={styles.rowLabel}>Saved recipes</Text>
          <Text style={styles.count}>{total}</Text>
          <Icon
            name="chevron-right"
            size={sizes.iconSmall}
            color={colors.chevron}
          />
        </Pressable>
        <View style={styles.separator} />
        <View style={styles.row}>
          <View style={styles.tile}>
            <Icon name="mail" size={sizes.iconSmall} color={colors.white} />
          </View>
          <Text style={[styles.rowLabel, demoProfile && styles.demoEmailLabel]}>
            Email
          </Text>
          <Text
            style={[
              styles.email,
              demoProfile ? styles.demoEmail : styles.emailLimit,
            ]}
            numberOfLines={demoProfile ? undefined : 1}
          >
            {user.email}
          </Text>
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.duration(600).delay(180)}
        style={[styles.group, styles.logoutGroup]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ busy: pending, disabled: pending }}
          disabled={pending}
          onPress={logOut}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          {pending ? (
            <ActivityIndicator color={colors.danger} />
          ) : (
            <Icon
              name="log-out"
              size={sizes.iconMedium}
              color={colors.danger}
            />
          )}
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </Animated.View>
      <Text style={styles.note}>
        Your session is kept in the device's secure Keychain and cleared when
        you log out.
      </Text>
      {signOutFailed && (
        <Text
          accessibilityLiveRegion="polite"
          style={[styles.note, styles.error]}
        >
          Could not log out. Please try again.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: {
    paddingHorizontal: sizes.screenPadding,
    paddingBottom: spacing[28],
  },
  title: { ...typography.largeTitle, color: colors.ink },
  identity: { alignItems: 'center', gap: spacing[4], paddingTop: spacing[26] },
  avatarRing: {
    padding: spacing[4],
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.separator,
    borderRadius: radii.pill,
    marginBottom: spacing[8],
  },
  avatar: {
    width: sizes.profileAvatar,
    height: sizes.profileAvatar,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...typography.h2,
    fontSize: 22,
    color: colors.ink,
    textAlign: 'center',
  },
  handle: { ...typography.callout, fontWeight: '400', color: colors.tertiary },
  group: {
    marginTop: spacing[30],
    borderRadius: radii.row,
    backgroundColor: colors.row,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[14],
    minHeight: sizes.profileRow,
    paddingHorizontal: spacing[16],
  },
  pressed: { backgroundColor: colors.pressedRow },
  rowLabel: { ...typography.body, flex: 1, color: colors.ink },
  demoEmailLabel: { flex: 0, flexGrow: 1 },
  count: { ...typography.body, color: colors.tertiary },
  email: {
    ...typography.callout,
    fontWeight: '400',
    color: colors.tertiary,
    flexShrink: 1,
  },
  demoEmail: { textAlign: 'right' },
  emailLimit: { maxWidth: sizes.profileEmail },
  tile: {
    width: sizes.profileIconTile,
    height: sizes.profileIconTile,
    borderRadius: radii.tile,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedTile: { backgroundColor: colors.accent },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: spacing[16] + sizes.profileIconTile + spacing[14],
    backgroundColor: colors.groupSeparator,
  },
  logoutGroup: { marginTop: spacing[20] },
  logoutText: { ...typography.body, color: colors.danger },
  note: {
    ...typography.footnote,
    fontWeight: '400',
    lineHeight: 19,
    color: colors.muted,
    marginTop: spacing[12],
    marginHorizontal: spacing[16],
  },
  error: { color: colors.danger },
});
