import { getPaymentsData } from '@/services/appServices/serviceCategory';
import { useToast } from '@/context/ToastContext';
import { useState } from 'react';
import { Card } from '@/types/card';
import { savePaymentData } from '@/services/appServices/serviceCategory';
import { updateUserPayment } from '@/services/appServices/serviceCategory';
import { deleteUserCard } from '@/services/appServices/serviceCategory';

export const useCreditCard = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [cards, setCards] = useState<Card[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const { showToast } = useToast();

  const fetchCardList = async () => {
    setLoading(true);
    try {
      const response = await getPaymentsData();
      if (response) setCards(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCard = async (values: any, { resetForm }: any) => {
    try {
      setLoading(true);

      const payload = {
        name: values.name,
        number: values.number.replace(/\s/g, ''),
        expiry_date: values.expiration,
        cvv: values.cvv,
      };

      const response = await savePaymentData(payload);

      if (response) {
        showToast('Card saved successfully!', 'success');
        setTimeout(() => {
          resetForm();
          setIsAdding(false);
        }, 1200);
        await fetchCardList();
      } else {
        showToast('Failed to save card', 'error');
      }
    } catch (error) {
      showToast('Error saving card', 'error');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCard = async (values: any, { resetForm }: any) => {
    try {
      setLoading(true);

      const payload = {
        name: values.name,
        number: values.number.replace(/\s/g, ''),
        expiry_date: values.expiration,
        cvv: values.cvv,
      };

      const response = await updateUserPayment(editingCard?.id!, payload);

      if (response) {
        showToast('Card updated successfully!', 'success');

        setTimeout(() => {
          resetForm();
          setEditingCard(null);
        }, 1200);

        await fetchCardList();
      } else {
        showToast('Failed to update card', 'error');
      }
    } catch (error) {
      showToast('Error updating card', 'error');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUserCreditCard = async (id: string | number) => {
    try {
      const response = await deleteUserCard(id);
      if (response) {
        showToast('Deleted SuccessFully', 'success');
        await fetchCardList();
      }
      return response;
    } catch (error) {
      console.log(error);
    }
  };
  return{
    loading, 
    setLoading,
    editingCard, 
    setEditingCard,
    cards, 
    setCards,
    isAdding,
    fetchCardList,
    deleteUserCreditCard,
    handleUpdateCard,
    handleCreateCard,    
    setIsAdding
  }
};
