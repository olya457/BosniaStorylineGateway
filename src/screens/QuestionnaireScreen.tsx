import React, {useMemo, useState} from 'react';
import {
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {assets} from '../assets';
import {AppBackground} from '../components/AppBackground';
import {Button} from '../components/Buttons';
import {ContentCard} from '../components/ContentCard';
import {HeaderBlock} from '../components/HeaderBlock';
import {
  locations,
  questionnairePriority,
  questionnaireQuestions,
  questionnaireRecommendations,
} from '../data/content';
import {colors, fonts, platformInsets, shadow} from '../theme/tokens';
import type {
  LocationItem,
  QuestionnaireCategory,
  QuestionnaireOption,
} from '../types/content';

type QuestionnaireScreenProps = {
  isFavorite: (id: string) => boolean;
  onFavorite: (location: LocationItem) => void;
  onShare: (location: LocationItem) => void;
  onOpenLocation: (location: LocationItem) => void;
};

type Mode = 'intro' | 'active' | 'result';

const countScores = (answers: QuestionnaireCategory[]) => {
  const scores = questionnairePriority.reduce(
    (acc, category) => ({...acc, [category]: 0}),
    {} as Record<QuestionnaireCategory, number>,
  );
  answers.forEach(category => {
    scores[category] += 1;
  });
  return scores;
};

const resolveResult = (answers: QuestionnaireCategory[]) => {
  const scores = countScores(answers);
  const max = Math.max(...Object.values(scores));
  const tied = questionnairePriority.filter(
    category => scores[category] === max,
  );
  if (tied.length === 1) {
    return tied[0];
  }
  const lastTie = [...answers]
    .reverse()
    .find(category => tied.includes(category));
  if (lastTie) {
    return lastTie;
  }
  return (
    questionnairePriority.find(category => tied.includes(category)) ?? tied[0]
  );
};

export function QuestionnaireScreen({
  isFavorite,
  onFavorite,
  onShare,
  onOpenLocation,
}: QuestionnaireScreenProps) {
  const [mode, setMode] = useState<Mode>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireCategory[]>([]);
  const [result, setResult] = useState<QuestionnaireCategory | undefined>();
  const [showCancel, setShowCancel] = useState(false);
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const question = questionnaireQuestions[questionIndex];
  const progress =
    mode === 'active' ? (questionIndex + 1) / questionnaireQuestions.length : 0;

  const resultLocations = useMemo(() => {
    if (!result) {
      return [];
    }
    return questionnaireRecommendations[result]
      .map(id => locations.find(location => location.id === id))
      .filter((location): location is LocationItem => Boolean(location));
  }, [result]);

  const begin = () => {
    setAnswers([]);
    setQuestionIndex(0);
    setResult(undefined);
    setMode('active');
  };

  const selectOption = (option: QuestionnaireOption) => {
    const nextAnswers = [...answers, option.category];
    if (questionIndex === questionnaireQuestions.length - 1) {
      setAnswers(nextAnswers);
      setResult(resolveResult(nextAnswers));
      setMode('result');
      return;
    }
    setAnswers(nextAnswers);
    setQuestionIndex(value => value + 1);
  };

  const reset = () => {
    setShowCancel(false);
    setMode('intro');
    setAnswers([]);
    setQuestionIndex(0);
    setResult(undefined);
  };

  if (mode === 'active') {
    return (
      <AppBackground>
        <View style={styles.activeWrap}>
          <View style={styles.questionTop}>
            <Text style={styles.questionCount}>
              Question {questionIndex + 1} of {questionnaireQuestions.length}
            </Text>
            <Pressable
              onPress={() => setShowCancel(true)}
              style={styles.cancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, {width: `${progress * 100}%`}]}
            />
          </View>
          <ImageBackground
            source={assets.onboardingLocations}
            resizeMode="cover"
            imageStyle={styles.questionHeroImage}
            style={[
              styles.questionHero,
              compact && styles.questionHeroCompact,
            ]}>
            <View style={styles.questionShade} />
            <Text style={styles.questionTitle}>{question.title}</Text>
          </ImageBackground>
          <View style={styles.options}>
            {question.options.map(option => (
              <Pressable
                key={option.text}
                accessibilityRole="button"
                onPress={() => selectOption(option)}
                style={({pressed}) => [
                  styles.option,
                  pressed && styles.optionPressed,
                ]}>
                <Text style={styles.optionText}>{option.text}</Text>
                <Text style={styles.optionArrow}>➡️</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Modal visible={showCancel} transparent animationType="fade">
          <View style={styles.modalShade}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Interrupt Questionnaire?</Text>
              <Text style={styles.modalText}>
                Your current progress will be lost.
              </Text>
              <View style={styles.modalActions}>
                <Button
                  label="Cancel"
                  tone="ghost"
                  onPress={() => setShowCancel(false)}
                  style={styles.modalButton}
                />
                <Button
                  label="Confirm"
                  tone="danger"
                  onPress={reset}
                  style={styles.modalButton}
                />
              </View>
            </View>
          </View>
        </Modal>
      </AppBackground>
    );
  }

  if (mode === 'result') {
    return (
      <AppBackground>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            compact && styles.contentCompact,
          ]}>
          <HeaderBlock
            eyebrow="Your Results"
            title="Recommended for You"
            subtitle={result ? `Based on your match: ${result}` : undefined}
            compact={compact}
          />
          {resultLocations.map((location, index) => (
            <View key={location.id} style={styles.resultCardWrap}>
              <View style={styles.rank}>
                <Text style={styles.rankText}>{index + 1}</Text>
              </View>
              <ContentCard
                title={location.title}
                tag={location.tag}
                description={location.shortDescription}
                image={location.image}
                meta={`📍 ${location.coordinates.latitude.toFixed(
                  4,
                )}, ${location.coordinates.longitude.toFixed(4)}`}
                compact={compact}
                favorite={isFavorite(location.id)}
                onFavorite={() => onFavorite(location)}
                onShare={() => onShare(location)}
                onPress={() => onOpenLocation(location)}
              />
              <Button
                label="Explore Location  ➡️"
                onPress={() => onOpenLocation(location)}
                style={styles.resultButton}
              />
            </View>
          ))}
          <Button label="Restart Questionnaire" tone="gold" onPress={begin} />
        </ScrollView>
      </AppBackground>
    );
  }

  return (
    <AppBackground>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          compact && styles.contentCompact,
          styles.introContent,
        ]}>
        <HeaderBlock
          eyebrow="Personalized Discovery"
          title="Questionnaire"
          compact={compact}
        />
        <ImageBackground
          source={assets.onboardingLocations}
          resizeMode="cover"
          imageStyle={styles.introImage}
          style={[styles.introCard, compact && styles.introCardCompact]}>
          <View style={styles.introShade} />
          <Text style={styles.introTitle}>
            Find your perfect Bosnian journey
          </Text>
          <Text style={styles.introText}>
            Answer 5 quick questions and discover the locations that match your
            spirit.
          </Text>
        </ImageBackground>
        <View style={styles.infoGrid}>
          {[
            ['5 Questions', 'Per session'],
            ['2 Results', 'Locations matched'],
            ['Random', 'Every session'],
          ].map(item => (
            <View key={item[0]} style={styles.infoBox}>
              <Text style={styles.infoTitle}>{item[0]}</Text>
              <Text style={styles.infoText}>{item[1]}</Text>
            </View>
          ))}
        </View>
        <Button
          label="Begin Questionnaire  ➡️"
          tone="gold"
          onPress={begin}
          style={styles.beginButton}
        />
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 26,
    paddingBottom: 122 + platformInsets.navBottom,
  },
  contentCompact: {
    paddingHorizontal: 18,
  },
  introContent: {
    flexGrow: 1,
  },
  introCard: {
    minHeight: 218,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 18,
    marginBottom: 24,
  },
  introCardCompact: {
    minHeight: 182,
  },
  introImage: {
    borderRadius: 20,
  },
  introShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
  },
  introTitle: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  },
  introText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  infoBox: {
    flex: 1,
    minHeight: 86,
    borderRadius: 12,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: 'rgba(47, 140, 255, 0.28)',
    justifyContent: 'center',
    padding: 12,
  },
  infoTitle: {
    color: colors.gold,
    fontFamily: fonts.display,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
  },
  infoText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  beginButton: {
    marginTop: 4,
  },
  activeWrap: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 122 + platformInsets.navBottom,
  },
  questionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  questionCount: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
  },
  cancel: {
    padding: 8,
  },
  cancelText: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '600',
  },
  progressTrack: {
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    marginBottom: 44,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.gold,
  },
  questionHero: {
    minHeight: 164,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    marginBottom: 24,
  },
  questionHeroCompact: {
    minHeight: 132,
    marginBottom: 18,
  },
  questionHeroImage: {
    borderRadius: 18,
  },
  questionShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.48)',
  },
  questionTitle: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '700',
    textAlign: 'center',
  },
  options: {
    gap: 12,
  },
  option: {
    minHeight: 58,
    borderRadius: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: 'rgba(47, 140, 255, 0.28)',
  },
  optionPressed: {
    opacity: 0.86,
    transform: [{scale: 0.99}],
  },
  optionText: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 20,
  },
  optionArrow: {
    marginLeft: 12,
    fontSize: 16,
  },
  modalShade: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.74)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 22,
    backgroundColor: '#255a9a',
    padding: 24,
    ...shadow,
  },
  modalTitle: {
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '800',
  },
  modalText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 22,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  modalButton: {
    flex: 1,
  },
  resultCardWrap: {
    marginBottom: 20,
  },
  rank: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 3,
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '800',
  },
  resultButton: {
    marginTop: -4,
  },
});
