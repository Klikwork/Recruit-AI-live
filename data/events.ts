// Today's date in the Netherlands (YYYY-MM-DD), so the price switches at midnight Dutch time, like the checkout.
function today() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' });
}

export const HACKATHON_CHECKOUT = 'https://go.klikwork.com/checkout/hr-hackathon-2-february-2027';
// Early bird runs through 31 December 2026; from 1 January the regular price applies.
export const EARLY_BIRD_UNTIL = '2026-12-31';
export const HACKATHON_DATE = '2027-02-02';
export const hackathonPrice = () => {
  const earlyBird = today() <= EARLY_BIRD_UNTIL;
  return { earlyBird, amount: earlyBird ? 647 : 797, label: earlyBird ? 'Early bird, t/m 31 december' : 'Per persoon' };
};
// Whole days left in the early bird, counting today. 0 once it has ended.
export const earlyBirdDaysLeft = () => {
  const end = new Date(`${EARLY_BIRD_UNTIL}T23:59:59`);
  const ms = end.getTime() - Date.now();
  return ms > 0 ? Math.ceil(ms / 86_400_000) : 0;
};
export const REGULAR_PRICE = 797;
export const MANAGER_LETTER = '/downloads/hr-hackathon-verzoek-aan-je-manager.docx';
export const TERMS_URL = 'https://klikwork.com/terms-and-conditions';
