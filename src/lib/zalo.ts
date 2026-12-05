import { openPhone, openWebview } from 'zmp-sdk';

// Hỏi đáp với cô giáo diễn ra trên Zalo cá nhân, không nhắn trong Mini App.
export const chatOnZalo = (phone: string): void => {
  openWebview({ url: `https://zalo.me/${phone}` }).catch(() => {
    window.open(`https://zalo.me/${phone}`, '_blank');
  });
};

export const callPhone = (phone: string): void => {
  openPhone({ phoneNumber: phone.replace(/\s/g, '') }).catch(() => {
    window.location.href = `tel:${phone.replace(/\s/g, '')}`;
  });
};

export const copyText = async (text: string): Promise<void> => {
  await navigator.clipboard.writeText(text);
};
