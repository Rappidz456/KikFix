import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Pressable,
} from 'react-native';
import * as LucideIcons from 'lucide-react-native';
import CustomButton from '@/components/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { colors, typography } from '@/design-system';
import { verticalScale } from '@/utils/screenSize';
import { useLanguage } from '@/i18n/LanguageContext';
import { useTranslation } from 'react-i18next';

const ChangeLanguage = () => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const { currentLanguage, availableLanguages, changeLanguage } = useLanguage();
  const { t } = useTranslation();

  const handleLanguageSelect = async (languageCode: string) => {
    await changeLanguage(languageCode);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <CustomButton
          onPress={() => navigation.goBack()}
          className="p-2 bg-gray-100 rounded-full"
          element={<LucideIcons.ArrowLeft size={20} color="black" />}
          title=""
        />
        <Text style={styles.headerText}>{t('settings.title')}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.languageLabel}>{t('settings.language')}</Text>

        {availableLanguages.map((lang: any) => {
          const isSelected = currentLanguage === lang.code;
          return (
            <Pressable
              key={lang.code}
              onPress={() => handleLanguageSelect(lang.code)}
              style={[
                styles.languageButton,
                isSelected && styles.selectedLanguageButton,
              ]}
            >
              <Text
                style={[
                  styles.languageText,
                  isSelected && styles.selectedLanguageText,
                ]}
              >
                {lang.nativeName}
              </Text>
              {isSelected && (
                <LucideIcons.CheckCircle
                  size={22}
                  color={colors.secondary[500] || 'green'}
                />
              )}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white[100],
  },
  header: {
    padding: verticalScale(20),
    marginTop: verticalScale(40),
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    ...typography.h3,
    marginLeft: 20,
    color: colors.black[900],
  },
  buttonContent: {
    flexDirection: 'row', // text + icon in one row
    alignItems: 'center',
    justifyContent: 'space-between', // text left, icon right
  },
  content: {
    alignItems: 'center',
    marginTop: verticalScale(30),
  },
  languageLabel: {
    ...typography.h4,
    color: colors.black[900],
    marginBottom: verticalScale(10),
  },
  languageButton: {
    width: 300,
    height: 50,
    marginTop: verticalScale(20),
    backgroundColor: colors.gray[100],
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 16,
  },
  selectedLanguageButton: {
    backgroundColor: '#E6F8EC', // light green background
    borderColor: '#34A853', // green border
  },
  languageText: {
    ...typography.h4,
    color: colors.black[900],
  },
  selectedLanguageText: {
    color: colors.secondary[500], // dark green text
  },
});

export default ChangeLanguage;
