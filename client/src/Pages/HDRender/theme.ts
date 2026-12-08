export type HDRenderColors = {
  PRIMARY: string;
  FONT_PRIMARY: string;
  WHITE: string;
  BACKGROUND_PRIMARY: string;
};

export const getColors = (dark: boolean): HDRenderColors => ({
  PRIMARY: '#FF3D2E',
  FONT_PRIMARY: dark ? '#FFFFFF' : '#090B0D',
  WHITE: '#FFFFFF',
  BACKGROUND_PRIMARY: dark ? '#000000' : '#F6F6F6',
});
