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
          <Ionicons name="close-circle" size={24} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* Rewards Header */}
      <View style={styles.pointsBanner}>
        <View style={styles.pointsBadge}>
          <Ionicons name="trophy" size={20} color="#F59E0B" />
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
              {l.completed && <Ionicons name="checkmark-circle" size={14} color="#34D399" />}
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
          <Ionicons name="help-circle" size={18} color="#F59E0B" />
          <Text style={styles.quizTitle}>Prize Quiz Question:</Text>
        </View>
        <Text style={styles.quizQuestion}>{selectedLesson.quiz.question}</Text>

        {selectedLesson.quiz.options.map((opt, idx) => {
          const isSelected = selectedAnswer === idx;
          const isCorrect = idx === selectedLesson.quiz.correctIndex;
          let btnStyle = styles.optionBtn;

          if (hasSubmittedAnswer) {
            if (isCorrect) btnStyle = { ...btnStyle, borderColor: '#34D399', backgroundColor: '#064E3B40' };
            else if (isSelected) btnStyle = { ...btnStyle, borderColor: '#EF4444', backgroundColor: '#7F1D1D40' };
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
                <Ionicons name="checkmark-circle" size={16} color="#34D399" />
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
    backgroundColor: '#0B0F19',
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
    color: '#F8FAFC',
  },
  subtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  closeBtn: {
    padding: 4,
  },
  pointsBanner: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 12,
    marginBottom: 14,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pointsVal: {
    color: '#F59E0B',
    fontSize: 14,
    fontWeight: '800',
  },
  pointsDesc: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 1,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#CBD5E1',
    marginBottom: 8,
  },
  carouselScroll: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  carouselCard: {
    width: 200,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 10,
    marginRight: 10,
  },
  carouselCardActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#F59E0B15',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardCat: {
    color: '#38BDF8',
    fontSize: 9,
    fontWeight: '800',
  },
  cardTitle: {
    color: '#F8FAFC',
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
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 14,
  },
  lessonHeading: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  lessonSummary: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
    lineHeight: 16,
  },
  lessonText: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 18,
  },
  quizCard: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  quizTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '800',
  },
  quizQuestion: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    lineHeight: 17,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1E293B',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 10,
    marginBottom: 8,
  },
  optionLetter: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '800',
  },
  optionText: {
    color: '#CBD5E1',
    fontSize: 12,
    flex: 1,
  }
});
