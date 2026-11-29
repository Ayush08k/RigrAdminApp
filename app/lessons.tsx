import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { EquipmentLesson } from '@/src/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LessonsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { lessons, userRewardPoints, completeLessonQuiz } = useAppStore();

  const [selectedLesson, setSelectedLesson] = useState<EquipmentLesson>(lessons[0]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState(false);

  const handleQuizAnswer = (index: number) => {
    if (hasSubmittedAnswer) return;
    setSelectedAnswer(index);
    setHasSubmittedAnswer(true);

    if (index === selectedLesson.quiz.correctIndex) {
      completeLessonQuiz(selectedLesson.id, selectedLesson.rewardPoints);
      showAppAlert(
        'Correct! +100 Points Earned',
        `Congratulations! ${selectedLesson.quiz.explanation}\n\nYour reward points have been added for maintenance vouchers.`,
        'success'
      );
    } else {
      showAppAlert(
        'Incorrect Answer',
        `Not quite: ${selectedLesson.quiz.explanation}`,
        'warning'
      );
    }
  };

  const handleSelectLesson = (l: EquipmentLesson) => {
    setSelectedLesson(l);
    setSelectedAnswer(null);
    setHasSubmittedAnswer(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t('services.lessonsTitle')}</Text>
          <Text style={styles.subtitle}>Bite-sized machine care masterclasses • Win maintenance prizes</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close-circle" size={24} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Rewards Header */}
      <View style={styles.pointsBanner}>
        <View style={styles.pointsBadge}>
          <Ionicons name="trophy" size={20} color="#D97706" />
          <View>
            <Text style={styles.pointsVal}>{userRewardPoints} RIGR Perks Points</Text>
            <Text style={styles.pointsDesc}>Redeemable for 10% off hydraulic oils and depot parking fees</Text>
          </View>
        </View>
      </View>

      {/* Lesson Selector Carousel */}
      <Text style={styles.sectionHeading}>Daily Machine Masterclasses</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carouselScroll}>
        {lessons.map(l => (
          <TouchableOpacity 
            key={l.id}
            style={[styles.carouselCard, selectedLesson.id === l.id && styles.carouselCardActive]}
            onPress={() => handleSelectLesson(l)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardCat}>{l.category.replace('_', ' ').toUpperCase()}</Text>
              {l.completed && <Ionicons name="checkmark-circle" size={14} color="#059669" />}
            </View>
            <Text style={styles.cardTitle} numberOfLines={2}>{l.title}</Text>
            <Text style={styles.cardReadTime}>⏱ {l.readTimeMinutes} min read • +{l.rewardPoints} Pts</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Active Lesson Content */}
      <View style={styles.lessonBodyCard}>
        <Text style={styles.lessonHeading}>{selectedLesson.title}</Text>
        <Text style={styles.lessonSummary}>{selectedLesson.summary}</Text>
        <Text style={styles.lessonText}>{selectedLesson.content}</Text>
      </View>

      {/* Interactive Prize Quiz (Feature 22) */}
      <View style={styles.quizCard}>
        <View style={styles.quizHeader}>
          <Ionicons name="help-circle" size={18} color="#D97706" />
          <Text style={styles.quizTitle}>Prize Quiz Question:</Text>
        </View>
        <Text style={styles.quizQuestion}>{selectedLesson.quiz.question}</Text>

        {selectedLesson.quiz.options.map((opt, idx) => {
          const isSelected = selectedAnswer === idx;
          const isCorrect = idx === selectedLesson.quiz.correctIndex;
          let btnStyle = styles.optionBtn;

          if (hasSubmittedAnswer) {
            if (isCorrect) btnStyle = { ...btnStyle, borderColor: '#059669', backgroundColor: '#ECFDF5' };
            else if (isSelected) btnStyle = { ...btnStyle, borderColor: '#DC2626', backgroundColor: '#FEF2F2' };
          }

          return (
            <TouchableOpacity 
              key={idx}
              style={btnStyle}
              onPress={() => handleQuizAnswer(idx)}
              disabled={hasSubmittedAnswer}
            >
              <Text style={styles.optionLetter}>{String.fromCharCode(65 + idx)}.</Text>
              <Text style={styles.optionText}>{opt}</Text>
              {hasSubmittedAnswer && isCorrect && (
                <Ionicons name="checkmark-circle" size={16} color="#059669" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 14,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  closeBtn: {
    padding: 4,
  },
  pointsBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pointsVal: {
    color: '#D97706',
    fontSize: 14,
    fontWeight: '800',
  },
  pointsDesc: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 1,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  carouselScroll: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  carouselCard: {
    width: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  carouselCardActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardCat: {
    color: '#D97706',
    fontSize: 9,
    fontWeight: '800',
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
    marginVertical: 4,
    lineHeight: 16,
  },
  cardReadTime: {
    color: '#64748B',
    fontSize: 10,
  },
  lessonBodyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  lessonHeading: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  lessonSummary: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
    lineHeight: 16,
  },
  lessonText: {
    color: '#334155',
    fontSize: 12,
    lineHeight: 18,
  },
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  quizTitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '800',
  },
  quizQuestion: {
    color: '#1E293B',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    lineHeight: 17,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginBottom: 8,
  },
  optionLetter: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '800',
  },
  optionText: {
    color: '#334155',
    fontSize: 12,
    flex: 1,
  }
});
