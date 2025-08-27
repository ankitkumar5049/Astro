// src/utils/phoneUtils.ts
export const openDialer = (phoneNumber: string) => {
  if (!phoneNumber) return;
  window.location.href = `tel:${phoneNumber}`;
};
