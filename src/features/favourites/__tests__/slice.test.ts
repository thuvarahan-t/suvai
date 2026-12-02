import {
  favouritesReducer,
  removeFavourite,
  replaceFavourites,
  selectFavourites,
  selectIsFavourite,
  toggleFavourite,
  type Favourite,
} from '../slice';

const rice: Favourite = {
  id: '1',
  title: 'Rice',
  thumbnail: 'https://example.com/rice.png',
  category: 'Vegetarian',
  area: 'Sri Lankan',
};
const dhal: Favourite = { ...rice, id: '2', title: 'Dhal' };

describe('favourites reducer', () => {
  it('puts the most recently saved recipe first', () => {
    const previous = favouritesReducer(undefined, toggleFavourite(rice));
    const favourites = favouritesReducer(previous, toggleFavourite(dhal));

    expect(selectFavourites({ favourites })).toEqual([dhal, rice]);
    expect(previous).toEqual([rice]);
  });

  it('toggles an existing recipe off by its ID', () => {
    const saved = favouritesReducer(undefined, toggleFavourite(rice));
    const favourites = favouritesReducer(
      saved,
      toggleFavourite({ ...rice, title: 'Updated' }),
    );

    expect(selectIsFavourite({ favourites: saved }, rice.id)).toBe(true);
    expect(selectIsFavourite({ favourites }, rice.id)).toBe(false);
  });

  it('removes only the requested ID and leaves repeat removals unchanged', () => {
    const favourites = favouritesReducer(
      [rice, dhal],
      removeFavourite(rice.id),
    );

    expect(favourites).toEqual([dhal]);
    expect(favouritesReducer(favourites, removeFavourite(rice.id))).toBe(
      favourites,
    );
  });

  it('replaces the entire list when loading a different account', () => {
    expect(favouritesReducer([rice], replaceFavourites([dhal]))).toEqual([
      dhal,
    ]);
    expect(favouritesReducer([rice], replaceFavourites([]))).toEqual([]);
  });
});
