import { Redirect } from 'expo-router';

export default function Index() {
  // In a real app, check if user has seen onboarding
  const hasSeenOnboarding = false;

  if (!hasSeenOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}
