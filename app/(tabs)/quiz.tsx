import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { Trophy, Zap, AlertCircle, CheckCircle2 } from 'lucide-react-native';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const QUESTIONS = [
  {
    id: 1,
    question: "What is the primary function of DNA?",
    options: ["Energy production", "Genetic storage", "Cell structural support", "Waste removal"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
  }
];

const QuizScreen = () => {
  const [activeQuiz, setActiveQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleNext = () => {
    if (selectedOption === QUESTIONS[currentQuestion].correctAnswer) {
      setScore(score + 10);
    }

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setShowResults(true);
    }
  };

  if (activeQuiz) {
    if (showResults) {
      return (
        <SafeAreaView style={styles.container}>
          <View style={styles.resultsContent}>
            <Trophy color={Colors.accent} size={80} />
            <Text style={styles.congrats}>Fantastic Work!</Text>
            <Text style={styles.resultSummary}>You earned {score} XP</Text>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => {
                setActiveQuiz(false);
                setShowResults(false);
                setCurrentQuestion(0);
                setSelectedOption(null);
                setScore(0);
              }}
            >
              <Text style={styles.actionBtnText}>Back to Quizzes</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      );
    }

    const question = QUESTIONS[currentQuestion];

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.quizHeader}>
          <Text style={styles.progressText}>Question {currentQuestion + 1}/{QUESTIONS.length}</Text>
          <View style={styles.scoreBadge}>
            <Zap color={Colors.accent} size={16} fill={Colors.accent} />
            <Text style={styles.scoreText}>{score} XP</Text>
          </View>
        </View>

        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>{question.question}</Text>
          
          <View style={styles.optionsList}>
            {question.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionCard,
                  selectedOption === index && styles.optionSelected,
                ]}
                onPress={() => setSelectedOption(index)}
              >
                <Text style={[
                  styles.optionText,
                  selectedOption === index && styles.optionTextSelected
                ]}>{option}</Text>
                {selectedOption === index && (
                  <CheckCircle2 color={Colors.primary} size={20} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.nextBtn, !selectedOption && styles.nextBtnDisabled]}
            disabled={selectedOption === null}
            onPress={handleNext}
          >
            <Text style={styles.nextBtnText}>
              {currentQuestion === QUESTIONS.length - 1 ? 'Finish' : 'Next Question'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Challenge Zone</Text>
        <Text style={styles.subtitle}>Test your knowledge and earn XP</Text>

        <TouchableOpacity 
          style={styles.quizStartCard}
          onPress={() => setActiveQuiz(true)}
        >
          <View style={styles.quizStartIcon}>
            <Zap color="#FFFFFF" size={32} fill="#FFFFFF" />
          </View>
          <View style={styles.quizStartInfo}>
            <Text style={styles.quizStartTitle}>Daily Challenge</Text>
            <Text style={styles.quizStartDesc}>24 Mixed Questions • Win 500 XP</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionHeader}>Popular Categories</Text>
        <View style={styles.categoryGrid}>
          {['Science', 'History', 'Math', 'Language'].map((cat) => (
            <TouchableOpacity key={cat} style={styles.catCard}>
              <Text style={styles.catText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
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
  quizStartCard: {
    backgroundColor: Colors.primary,
    borderRadius: 24,
    padding: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  quizStartIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quizStartInfo: {
    marginLeft: Spacing.lg,
  },
  quizStartTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
  },
  quizStartDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  catCard: {
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    minWidth: (width - 48 - 16) / 2,
    alignItems: 'center'
  },
  catText: {
    color: Colors.text,
    fontWeight: '600',
    fontSize: 16,
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  progressText: {
    color: Colors.textMuted,
    fontWeight: '700',
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  scoreText: {
    color: Colors.accent,
    fontWeight: '800',
  },
  questionContainer: {
    flex: 1,
    padding: Spacing.xl,
  },
  questionText: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    lineHeight: 34,
    marginBottom: 40,
  },
  optionsList: {
    gap: Spacing.md,
  },
  optionCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.xl,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  optionText: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '600',
  },
  optionTextSelected: {
    color: Colors.primary,
  },
  footer: {
    padding: Spacing.xl,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    padding: Spacing.lg,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextBtnDisabled: {
    opacity: 0.5,
  },
  nextBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  resultsContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  congrats: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 24,
  },
  resultSummary: {
    fontSize: 18,
    color: Colors.textMuted,
    marginTop: 8,
    marginBottom: 40,
  },
  actionBtn: {
    backgroundColor: Colors.surface,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionBtnText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
  }
});

export default QuizScreen;
