import { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  SafeAreaView,
  TextInput,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Edit, Plus, Trash } from 'lucide-react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import StackParamList from '@/types/stack';
import { navigateToScreen } from '@/utils/navigation';
import InputField from '@/components/TextInput';
import CustomButton from '@/components/Button';
import { colors } from '@/design-system';
import { styles } from './styles';
import { formatExpiryInput, createValidationSchema } from '@/utils/cardsFormat';
import { useUserSteps } from '@/utils/reduxVar';
import { verticalScale } from '@/utils/screenSize';
import { useBottomSheet } from '@/context/BottomSheetContext';
import { useCreditCard } from '@/hooks/useCreditCardData';

const CreditCardManager = () => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const cvvRef = useRef<TextInput | null>(null);
  const booking_steps = useUserSteps();
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();
  const {
    isAdding,
    cards,
    fetchCardList,
    deleteUserCreditCard,
    editingCard,
    setEditingCard,
    setIsAdding,
    handleCreateCard,
    handleUpdateCard,
    loading,
  } = useCreditCard();

  const validationSchema = createValidationSchema({
    name: true,
    number: true,
    expiration: true,
    cvv: true,
  });

  useEffect(() => {
    fetchCardList();
  }, []);

  const handleSheet = (id: string | number) => {
    openBottomSheet(
      <View style={{ alignItems: 'center' }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.h4Red500}>Delete Card ?</Text>
          <Text style={styles.bodyXs}>
            Are You sure you want to delete the card ?
          </Text>
        </View>
        <View style={styles.bottomSheetInnerView}>
          <CustomButton
            title={`No, Don't Delete`}
            onPress={closeBottomSheet}
            style={styles.btnCancel}
            textStyle={styles.btnCancelText}
          />
          <CustomButton
            onPress={() => {
              closeBottomSheet();
              deleteUserCreditCard(id);
            }}
            title="Yes, Delete"
            style={styles.btnCancelYes}
            textStyle={styles.linkWhite100}
          />
        </View>
      </View>,
      ['30%'],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="transparent" barStyle="dark-content" />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Header */}
          <View style={styles.headerWrapper}>
            <View style={styles.headerRow}>
              <CustomButton
                element={<ArrowLeft size={15} />}
                style={styles.backBtn}
                onPress={() => {
                  if ((booking_steps ?? 0) > 6) {
                    navigateToScreen(navigation, 'Cust', {
                      step: 7,
                      step_data: 7,
                    });
                    return;
                  }
                  navigation.goBack();
                }}
                title=""
              />
              <Text style={styles.headerTitle}>
                {editingCard
                  ? 'Edit Credit Card'
                  : isAdding
                  ? 'Add Credit Card'
                  : 'Your Cards'}
              </Text>

              {!isAdding && !editingCard && cards.length > 0 && (
                <CustomButton
                  style={styles.addBtn}
                  onPress={() => {
                    setIsAdding(true);
                  }}
                  title="Add"
                  textStyle={styles.addBtnText}
                  element={<Plus size={16} color={colors.white[100]} />}
                />
              )}
            </View>
          </View>

          {/* Add/Edit Card Form */}
          {(isAdding || editingCard) && (
            <Formik
              initialValues={{
                name: editingCard?.name || '',
                number: editingCard?.number?.replace(/\*/g, '').trim() || '',
                expiration: editingCard?.expiry_date || '',
                cvv: editingCard?.cvv || '',
              }}
              validationSchema={validationSchema}
              onSubmit={(values, helpers) =>
                editingCard
                  ? handleUpdateCard(values, helpers)
                  : handleCreateCard(values, helpers)
              }
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <View style={styles.formCard}>
                  <InputField
                    label="Card Holder Name"
                    placeholder="Enter card holder name"
                    value={values.name}
                    onChangeText={handleChange('name')}
                    onBlur={() => handleBlur('name')}
                    error={errors.name}
                    touched={touched.name}
                  />

                  <InputField
                    label="Card Number"
                    placeholder="1234 5678 9012 3456"
                    keyboardType="numeric"
                    maxLength={19}
                    value={values.number}
                    onChangeText={(text: string) =>
                      handleChange('number')(
                        text
                          .replace(/\D+/g, '')
                          .replace(/(.{4})/g, '$1 ')
                          .trim(),
                      )
                    }
                    onBlur={() => handleBlur('number')}
                    error={errors.number}
                    touched={touched.number}
                  />

                  <InputField
                    label="Expiration Date"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={values.expiration as string}
                    onChangeText={(text: string) => {
                      const formatted = formatExpiryInput(text);
                      handleChange('expiration')(formatted);
                      if (formatted.length === 5) {
                        setTimeout(() => cvvRef.current?.focus(), 50);
                      }
                    }}
                    onBlur={() => handleBlur('expiration')}
                    error={errors.expiration}
                    touched={touched.expiration}
                  />

                  <InputField
                    ref={cvvRef}
                    label="CVV"
                    maxLength={3}
                    placeholder="123"
                    keyboardType="numeric"
                    value={values.cvv}
                    onChangeText={handleChange('cvv')}
                    onBlur={() => handleBlur('cvv')}
                    error={errors.cvv}
                    touched={touched.cvv}
                  />

                  <CustomButton
                    title={
                      loading
                        ? 'Saving...'
                        : editingCard
                        ? 'Update Card'
                        : 'Save Card'
                    }
                    onPress={handleSubmit as any}
                    style={styles.saveBtn}
                    textStyle={styles.saveBtnText}
                    disabled={loading}
                  />

                  <CustomButton
                    style={styles.cancelBtn}
                    onPress={() => {
                      setIsAdding(false);
                      setEditingCard(null);
                    }}
                    textStyle={styles.cancelText}
                    title="Cancel"
                  />
                </View>
              )}
            </Formik>
          )}

          {/* Card List */}
          {loading && !isAdding && !editingCard ? (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <ActivityIndicator size="large" color={colors.secondary[500]} />
            </View>
          ) : (
            !isAdding &&
            !editingCard && (
              <>
                {!cards || cards.length === 0 ? (
                  <View style={styles.noCardsContainer}>
                    <Text style={styles.noCardsText}>
                      No credit cards added yet
                    </Text>
                    <CustomButton
                      onPress={() => setIsAdding(true)}
                      title="Add New Card"
                      style={styles.addNewBtn}
                      textStyle={styles.addBtnText}
                      element={<Plus size={16} color={colors.white[100]} />}
                    />
                  </View>
                ) : (
                  cards.map(card => (
                    <View
                      key={card.id}
                      style={{
                        alignItems: 'center',
                        marginTop: verticalScale(20),
                      }}
                    >
                      <View style={[styles.cardItem]}>
                        <View style={styles.cardRow}>
                          <View style={styles.cardInfo}>
                            <Image
                              source={{
                                uri:
                                  card.image ||
                                  'https://img.icons8.com/color/48/000000/bank-card-back-side.png',
                              }}
                              style={styles.cardImage}
                            />

                            <View style={styles.cardTextWrapper}>
                              <Text style={styles.cardName}>{card.name}</Text>
                              <Text style={styles.cardNumber}>
                                **** **** **** {card.last4}
                              </Text>
                              <Text style={styles.linkBlack900}>
                                {card.expiry_date}
                              </Text>
                            </View>
                          </View>
                          <View style={styles.cardActions}>
                            <CustomButton
                              onPress={() => {
                                setEditingCard(card);
                                setIsAdding(false);
                              }}
                              element={
                                <Edit size={18} color={colors.gray[600]} />
                              }
                              title=""
                            />
                            <CustomButton
                              onPress={() => handleSheet(card.id)}
                              title=""
                              element={
                                <Trash color={colors.red[500]} size={18} />
                              }
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                  ))
                )}
              </>
            )
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CreditCardManager;
