import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { FeatureCard } from '../../src/components/FeatureCard';
import { 
  AskAnythingIcon, 
  ChatIcon, 
  EssayIcon, 
  MathIcon,
  GrammarIcon,
  SummarizeIcon
} from '../../src/components/FeatureIcons';
import { Trophy, Star, ChevronRight, Search, Mic } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

const DashboardScreen = () => {
  const features = [
    { title: 'Ask Anything', icon: <AskAnythingIcon />, color: '#FFA500' },
    { title: 'Chat AI', icon: <ChatIcon />, color: '#1E90FF' },
    { title: 'Math Solver', icon: <MathIcon />, color: '#228B22' },
    { title: 'Essay Drafter', icon: <EssayIcon />, color: '#8A2BE2' },
    { title: 'Fix Grammar', icon: <GrammarIcon />, color: '#FF6347' },
    { title: 'Summarizer', icon: <SummarizeIcon />, color: '#20B2AA' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Solve AI</Text>
            <Text style={styles.subtitle}>Unlock your full potential</Text>
          </View>
          <TouchableOpacity style={styles.profileBadge}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>6</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Search color={Colors.textMuted} size={20} />
          <TextInput 
            placeholder="Search AI Tools..." 
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
          />
          <Mic color={Colors.primary} size={20} />
        </View>

        <Animated.View entering={FadeInUp.delay(200)} style={styles.statsCard}>
          <View style={styles.statItem}>
            <Trophy color={Colors.accent} size={20} />
            <Text style={styles.statValue}>1,240</Text>
            <Text style={styles.statLabel}>XP</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Star color={Colors.secondary} size={20} />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
        </Animated.View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Tools</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {features.map((item, index) => (
            <FeatureCard
              key={index}
              title={item.title}
              icon={item.icon}
              color={item.color}
              onPress={() => {}}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.premiumBanner}>
          <View style={styles.premiumIconContainer}>
             <Star color="#FFFFFF" size={24} fill="#FFFFFF" />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Go Premium</Text>
            <Text style={styles.bannerDesc}>Enjoy unlimited features & ad-free experience</Text>
          </View>
          <ChevronRight color={Colors.textMuted} size={20} />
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 4,
  },
  profileBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  levelBadge: {
    backgroundColor: Colors.accent,
    width: 20,
    height: 20,
    borderRadius: 10,
    position: 'absolute',
    bottom: -4,
    right: -4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  levelText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    height: 54,
    borderRadius: 16,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    color: Colors.text,
    fontSize: 14,
    marginLeft: 10,
  },
  statsCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  premiumBanner: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  premiumIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  bannerDesc: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});

export default DashboardScreen;
