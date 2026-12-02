export const INCIDENT_TYPES = [
  'Motor Vehicle Accident',
  'Construction Accident',
  'Workplace Accident',
  'Slip and Fall',
  'Medical Malpractice',
  'Other',
] as const;

export const CONSENT_TEXT =
  'I agree to receive communications by text message about my inquiry. You may opt out by replying STOP or ask for more information by replying HELP. Message frequency varies. Message and data rates may apply. You may review our Privacy Policy to learn how your data is used';

export const leadFormAnchor = (formId: string) => `lead-${formId}`;
