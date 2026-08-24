// utils/navigationHelpers.ts
import { NavigationProp } from '@react-navigation/native';
import StackParamList from '../types/stack';

/**
 * Navigates to a specific screen within the app.
 *
 * @param navigation - The navigation object from React Navigation.
 * @param screen - The name of the target screen.
 * @param params - Optional parameters to pass to the target screen.
 */
export const navigateToScreen = <T extends keyof StackParamList>(
  navigation: NavigationProp<StackParamList>,
  screen: T,
  params?: StackParamList[T],
): void => {
  if (params !== undefined) {
    navigation.navigate(screen as any, params);
  } else {
    navigation.navigate(screen as any);
  }
};

/**
 * Resets the navigation stack and redirects the user to a single screen.
 * Useful for logout, onboarding completion, or navigation resets.
 *
 * @param navigation - The navigation object from React Navigation.
 * @param screen - The name of the screen to navigate to after reset.
 */
export const resetNavigation = <T extends keyof StackParamList>(
  navigation: NavigationProp<StackParamList>,
  screen: T,
): void => {
  navigation.reset({
    index: 0,
    routes: [{ name: screen }],
  });
};
