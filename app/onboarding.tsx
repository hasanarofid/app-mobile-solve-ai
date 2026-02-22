import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Spacing } from '../src/theme';
import { Button } from '../src/components/Button';
import Animated, { FadeIn, FadeOut, SlideInRight, SlideOutLeft } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const ONBOARDING_DATA = [
  {
    id: 1,
    title: 'Solve Anything',
    description: 'Powerful AI tools at your fingertips to solve math, write essays, and more.',
    color: Colors.primary,
  },
  {
    id: 2,
    title: 'Smart Flashcards',
    description: 'Transform your notes into interactive flashcards for effortless learning.',
    color: Colors.secondary,
  },
  {
    id: 3,
    title: 'Gamified Quizzes',
    description: 'Challenge yourself with quizzes and earn points to level up your knowledge.',
    color: Colors.accent,
  },
];

const OnboardingScreen = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleNext = () => {
    if (currentStep < ONBOARDING_DATA.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.replace('/(tabs)');
    }
  };

  const step = ONBOARDING_DATA[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          {ONBOARDING_DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressBar,
                {
                  backgroundColor: index <= currentStep ? Colors.primary : Colors.border,
                  width: (width - Spacing.xxl * 2) / ONBOARDING_DATA.length - 8,
                },
              ]}
            />
          ))}
        </View>
        <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Animated.View
          key={currentStep}
          entering={SlideInRight.duration(500)}
          exiting={SlideOutLeft.duration(500)}
          style={styles.slide}
        >
          <View style={[styles.imagePlaceholder, { backgroundColor: step.color + '20' }]}>
             <View style={[styles.circle, { backgroundColor: step.color }]} />
          </View>
          <Text style={styles.title}>{step.title}</Text>
          <Text style={styles.description}>{step.description}</Text>
        </Animated.View>
      </View>

      <View style={[styles.footer, { paddingBottom: Math.max(Spacing.xl, insets.bottom) }]}>
        <Button
          title={currentStep === ONBOARDING_DATA.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
  },
  skipText: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  slide: {
    width: '100%',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 40,
    marginBottom: Spacing.xxl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: 16,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});

export default OnboardingScreen;
