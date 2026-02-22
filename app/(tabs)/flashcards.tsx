import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { Library, ChevronRight, RotateCcw } from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  interpolate,
  Extrapolate 
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const FLASHCARD_DECKS = [
  { id: 1, title: 'Calculus I', count: 24, progress: 0.6, color: '#FF453A' },
  { id: 2, title: 'Organic Chemistry', count: 42, progress: 0.3, color: '#32D74B' },
  { id: 3, title: 'World History', count: 15, progress: 0.9, color: '#BF5AF2' },
];

const Flashcard = ({ front, back, isFlipped, onFlip }: any) => {
  const rotateY = useSharedValue(0);

  React.useEffect(() => {
    rotateY.value = withTiming(isFlipped ? 180 : 0, { duration: 500 });
  }, [isFlipped]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(rotateY.value, [0, 180], [0, 180], Extrapolate.CLAMP);
    return {
      transform: [{ rotateY: `${rotateValue}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(rotateY.value, [0, 180], [180, 360], Extrapolate.CLAMP);
    return {
      transform: [{ rotateY: `${rotateValue}deg` }],
      backfaceVisibility: 'hidden',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    };
  });

  return (
    <TouchableOpacity onPress={onFlip} activeOpacity={1} style={styles.cardContainer}>
      <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
        <Text style={styles.cardLabel}>QUESTION</Text>
        <Text style={styles.cardText}>{front}</Text>
        <RotateCcw color={Colors.textMuted} size={20} style={styles.flipIcon} />
      </Animated.View>
      <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle]}>
        <Text style={[styles.cardLabel, { color: Colors.primary }]}>ANSWER</Text>
        <Text style={styles.cardText}>{back}</Text>
        <RotateCcw color={Colors.primary} size={20} style={styles.flipIcon} />
      </Animated.View>
    </TouchableOpacity>
  );
};

const FlashcardsScreen = () => {
  const [studyMode, setStudyMode] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  if (studyMode) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setStudyMode(false)}>
            <Text style={styles.backButton}>Exit Study</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Calculus I</Text>
          <View style={{ width: 60 }} />
        </View>

        <View style={styles.studyContent}>
          <Flashcard 
            front="What is the derivative of sin(x)?"
            back="cos(x)"
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped(!isFlipped)}
          />
          <Text style={styles.tapTip}>Tap card to flip</Text>
        </View>

        <View style={styles.studyFooter}>
          <TouchableOpacity style={[styles.studyBtn, styles.knowBtn]}>
            <Text style={styles.studyBtnText}>I Know This</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.studyBtn, styles.againBtn]}>
            <Text style={styles.studyBtnText}>Study Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Your Library</Text>
        <Text style={styles.subtitle}>Manage and study your flashcards</Text>

        <View style={styles.deckList}>
          {FLASHCARD_DECKS.map((deck) => (
            <TouchableOpacity 
              key={deck.id} 
              style={styles.deckCard}
              onPress={() => setStudyMode(true)}
            >
              <View style={[styles.deckIcon, { backgroundColor: deck.color + '20' }]}>
                <Library color={deck.color} size={24} />
              </View>
              <View style={styles.deckInfo}>
                <Text style={styles.deckTitle}>{deck.title}</Text>
                <Text style={styles.deckCount}>{deck.count} Cards</Text>
              </View>
              <ChevronRight color={Colors.textMuted} size={20} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.createBtn}>
          <Text style={styles.createBtnText}>+ Create New Deck</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textMuted,
    marginTop: 4,
    marginBottom: Spacing.xl,
  },
  backButton: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  deckList: {
    gap: Spacing.md,
  },
  deckCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  deckIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deckInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  deckTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  deckCount: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 2,
  },
  createBtn: {
    marginTop: Spacing.xl,
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: 20,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  createBtnText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  studyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  cardContainer: {
    width: width - 40,
    height: 400,
  },
  card: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.surface,
    borderRadius: 30,
    padding: Spacing.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  cardFront: {
    backgroundColor: Colors.surface,
  },
  cardBack: {
    backgroundColor: Colors.background,
    borderColor: Colors.primary,
  },
  cardLabel: {
    position: 'absolute',
    top: 30,
    fontSize: 12,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 2,
  },
  cardText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 34,
  },
  flipIcon: {
    position: 'absolute',
    bottom: 30,
  },
  tapTip: {
    marginTop: Spacing.xl,
    color: Colors.textMuted,
    fontSize: 14,
  },
  studyFooter: {
    flexDirection: 'row',
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  studyBtn: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: 16,
    alignItems: 'center',
  },
  knowBtn: {
    backgroundColor: Colors.primary,
  },
  againBtn: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  studyBtnText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default FlashcardsScreen;
