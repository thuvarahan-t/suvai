import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from '../../../components/Chip';
import { sizes, spacing } from '../../../theme';
import { recipeCategories, type RecipeCategory } from '../model';

type CategoryChipsProps = {
  selected: RecipeCategory;
  onChange: (category: RecipeCategory) => void;
};

export function CategoryChips({ selected, onChange }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      keyboardShouldPersistTaps="handled"
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.chips}
    >
      {recipeCategories.map(category => (
        <Chip
          key={category}
          label={category}
          selected={category === selected}
          onPress={() => onChange(category)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chips: {
    alignItems: 'center',
    gap: spacing[8],
    paddingHorizontal: sizes.screenPadding,
    paddingTop: spacing[8],
  },
});
