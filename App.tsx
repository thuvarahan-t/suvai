import { RootNavigator } from './src/app/navigation/RootNavigator';
import { AppProviders } from './src/app/providers';

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
