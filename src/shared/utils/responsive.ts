import { Dimensions, PixelRatio } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';

const width = (widthPercent: any) => {
  const dim = Dimensions.get('screen');
  const insets = initialWindowMetrics;
  let tempScreenWidth = 0;
  if (dim.height >= dim.width) {
    tempScreenWidth =
      Dimensions.get('screen').width -
      (insets?.insets?.left ?? 0) -
      (insets?.insets?.right ?? 0);
  } else {
    tempScreenWidth = Dimensions.get('screen').height;
  }
  const elemWidth =
    typeof widthPercent === 'string' ? parseFloat(widthPercent) : widthPercent;
  return PixelRatio.roundToNearestPixel((tempScreenWidth * elemWidth) / 100);
};

const height = (heightPercent: any) => {
  const dim = Dimensions.get('screen');
  const insets = initialWindowMetrics;
  let tempScreenHeight = 0;
  if (dim.height >= dim.width) {
    tempScreenHeight = Dimensions.get('screen').height;
  } else {
    tempScreenHeight =
      Dimensions.get('screen').width -
      (insets?.insets?.left ?? 0) -
      (insets?.insets?.right ?? 0);
  }
  const elemHeight =
    typeof heightPercent === 'string' ? parseFloat(heightPercent) : heightPercent;
  return PixelRatio.roundToNearestPixel((tempScreenHeight * elemHeight) / 100);
};

const ResponsiveScaling = (num: number) => {
  return (
    Math.sqrt(
      height('100%') * height('100%') + width('100%') * width('100%')
    ) *
    (num / 100)
  );
};

export { height, width, ResponsiveScaling };
