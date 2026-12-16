export type HDRenderColors = {
  PRIMARY: string;
  FONT_PRIMARY: string;
  WHITE: string;
  BACKGROUND_PRIMARY: string;
};

export const getColors = (dark: boolean): HDRenderColors => ({
  PRIMARY: '#14213D',
  FONT_PRIMARY: dark ? '#FFFFFF' : '#14213D',
  WHITE: '#FFFFFF',
  BACKGROUND_PRIMARY: dark ? '#14213D' : '#F4F6FA',
});
