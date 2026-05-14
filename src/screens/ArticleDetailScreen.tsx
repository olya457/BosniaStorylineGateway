import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {AppBackground} from '../components/AppBackground';
import {CircleButton} from '../components/Buttons';
import {colors, fonts, platformInsets} from '../theme/tokens';
import type {ArticleItem} from '../types/content';

type ArticleDetailScreenProps = {
  article: ArticleItem;
  favorite: boolean;
  completed: boolean;
  onBack: () => void;
  onFavorite: () => void;
  onShare: () => void;
  onComplete: () => void;
};

export function ArticleDetailScreen({
  article,
  favorite,
  completed,
  onBack,
  onFavorite,
  onShare,
  onComplete,
}: ArticleDetailScreenProps) {
  const [answers, setAnswers] = useState<(boolean | undefined)[]>([]);
  const completionReported = useRef(false);
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const small = height < 670 || width < 350;

  const answeredAll = useMemo(
    () =>
      article.statements.every(
        (_, index) => typeof answers[index] === 'boolean',
      ),
    [answers, article.statements],
  );

  useEffect(() => {
    setAnswers([]);
    completionReported.current = false;
  }, [article.id]);

  useEffect(() => {
    if (!completed && answeredAll && !completionReported.current) {
      completionReported.current = true;
      onComplete();
    }
  }, [answeredAll, completed, onComplete]);

  const chooseAnswer = (statementIndex: number, value: boolean) => {
    setAnswers(current => {
      const next = [...current];
      next[statementIndex] = value;
      return next;
    });
  };

  return (
    <AppBackground image={article.image} overlayOpacity={0.76}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          compact && styles.contentCompact,
          small && styles.contentSmall,
        ]}>
        <ImageBackground
          source={article.image}
          resizeMode="cover"
          imageStyle={styles.heroImage}
          style={[
            styles.hero,
            compact && styles.heroCompact,
            small && styles.heroSmall,
          ]}>
          <View style={styles.heroShade} />
          <View style={styles.topActions}>
            <CircleButton icon="⬅️" onPress={onBack} />
            <View style={styles.rightActions}>
              <CircleButton icon="🔗" onPress={onShare} />
              <CircleButton
                icon={favorite ? '💛' : '🤍'}
                active={favorite}
                onPress={onFavorite}
              />
            </View>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{article.category}</Text>
          </View>
        </ImageBackground>
        <View style={styles.body}>
          <Text
            style={[
              styles.title,
              compact && styles.titleCompact,
              small && styles.titleSmall,
            ]}
            adjustsFontSizeToFit
            minimumFontScale={0.76}>
            {article.title}
          </Text>
          <View style={styles.divider} />
          <Text style={[styles.description, small && styles.descriptionSmall]}>
            {article.fullDescription}
          </Text>
          <View style={[styles.quiz, small && styles.quizSmall]}>
            <View style={styles.quizHeader}>
              <Text style={styles.quizTitle}>📖 True or False</Text>
              {completed ? (
                <Text style={styles.completedText}>✓ Completed</Text>
              ) : null}
            </View>
            {article.statements.map((statement, index) => {
              const selected = answers[index];
              return (
                <View key={statement.text} style={styles.statement}>
                  <Text style={styles.statementText}>
                    {index + 1}. {statement.text}
                  </Text>
                  <View
                    style={[styles.answerRow, small && styles.answerColumn]}>
                    {[true, false].map(value => {
                      const isSelected = selected === value;
                      const showCorrect =
                        typeof selected === 'boolean' &&
                        statement.answer === value;
                      const wrong =
                        isSelected &&
                        typeof selected === 'boolean' &&
                        selected !== statement.answer;
                      return (
                        <Pressable
                          key={String(value)}
                          accessibilityRole="button"
                          onPress={() => chooseAnswer(index, value)}
                          style={[
                            styles.answerButton,
                            showCorrect && styles.answerCorrect,
                            wrong && styles.answerWrong,
                            isSelected && styles.answerSelected,
                          ]}>
                          <Text style={styles.answerText}>
                            {value ? 'True' : 'False'}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 22,
    paddingTop: 56,
    paddingBottom: 126 + platformInsets.navBottom,
  },
  contentCompact: {
    paddingHorizontal: 18,
    paddingTop: 44,
  },
  contentSmall: {
    paddingHorizontal: 16,
    paddingTop: 34,
  },
  hero: {
    height: 264,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'space-between',
    backgroundColor: colors.night,
  },
  heroCompact: {
    height: 212,
  },
  heroSmall: {
    height: 168,
  },
  heroImage: {
    borderRadius: 20,
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  rightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  tag: {
    alignSelf: 'flex-start',
    margin: 16,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: 'rgba(151, 100, 24, 0.86)',
  },
  tagText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  body: {
    paddingTop: 22,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '700',
  },
  titleCompact: {
    fontSize: 25,
    lineHeight: 31,
  },
  titleSmall: {
    fontSize: 23,
    lineHeight: 29,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 18,
  },
  description: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
  },
  descriptionSmall: {
    fontSize: 13,
    lineHeight: 21,
  },
  quiz: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(47, 140, 255, 0.3)',
    backgroundColor: colors.panel,
  },
  quizSmall: {
    marginTop: 18,
    padding: 12,
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  quizTitle: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  completedText: {
    color: '#8ad9a9',
    fontFamily: fonts.body,
    fontSize: 11,
    fontWeight: '700',
  },
  statement: {
    gap: 10,
    marginBottom: 14,
  },
  statementText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
  },
  answerRow: {
    flexDirection: 'row',
    gap: 10,
  },
  answerColumn: {
    gap: 8,
  },
  answerButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerSelected: {
    borderColor: 'rgba(255, 255, 255, 0.28)',
  },
  answerCorrect: {
    backgroundColor: 'rgba(63, 158, 109, 0.24)',
    borderColor: 'rgba(63, 158, 109, 0.54)',
  },
  answerWrong: {
    backgroundColor: 'rgba(184, 55, 45, 0.28)',
    borderColor: 'rgba(184, 55, 45, 0.54)',
  },
  answerText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '700',
  },
});
