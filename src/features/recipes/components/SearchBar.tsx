import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { Icon } from '../../../components/Icon';
import { colors, radii, sizes, spacing, typography } from '../../../theme';
import { recipeColors, recipeLayout } from '../recipeTheme';

type SearchBarProps = {
  query: string;
  searching: boolean;
  onChange: (query: string) => void;
  onClear: () => void;
};

export function SearchBar({
  query,
  searching,
  onChange,
  onClear,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      {focused && <View pointerEvents="none" style={styles.focusRing} />}
      <Icon
        name="search"
        size={recipeLayout.iconSmall}
        color={colors.tertiary}
      />
      <TextInput
        accessibilityLabel="Search recipes"
        autoCapitalize="none"
        autoCorrect={false}
        onBlur={() => setFocused(false)}
        onChangeText={onChange}
        onFocus={() => setFocused(true)}
        placeholder="Recipes, dishes, ingredients"
        placeholderTextColor={colors.tertiary}
        returnKeyType="search"
        style={styles.input}
        value={query}
      />
      {searching ? (
        <ActivityIndicator
          accessibilityLabel="Searching"
          color={colors.accent}
          style={styles.spinner}
        />
      ) : query ? (
        <Pressable
          accessibilityLabel="Clear search"
          accessibilityRole="button"
          onPress={onClear}
          style={styles.clear}
        >
          <Icon
            name="x-circle"
            size={recipeLayout.iconSmall}
            color={colors.tertiary}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: recipeLayout.searchRadius,
    flexDirection: 'row',
    gap: spacing[8],
    height: Math.max(sizes.searchHeight, sizes.touch),
    marginHorizontal: sizes.screenPadding,
    marginTop: spacing[18],
    paddingLeft: spacing[12],
  },
  focusRing: {
    position: 'absolute',
    top: -recipeLayout.searchRing,
    right: -recipeLayout.searchRing,
    bottom: -recipeLayout.searchRing,
    left: -recipeLayout.searchRing,
    borderColor: recipeColors.focusRing,
    borderRadius: radii.button,
    borderWidth: recipeLayout.searchRing,
  },
  input: {
    ...typography.body,
    color: colors.ink,
    flex: 1,
    height: '100%',
    minWidth: 0,
    padding: 0,
  },
  spinner: {
    marginRight: spacing[16],
  },
  clear: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: sizes.touch,
    width: sizes.touch,
  },
});
