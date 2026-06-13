import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import PropTypes from 'prop-types';
import {
  CIRCLE_DIAMETER,
  BUBBLE_DIAMETER,
  RING_LARGE_RATIO,
  RING_SMALL_RATIO,
  COLORS,
} from '../constants';

const BORDER_INSET = 6;

function BubbleCircle({ bubblePosition, isLevel }) {
  const guideColor = isLevel ? COLORS.primary : COLORS.inactive;
  const bubbleColor = isLevel ? COLORS.primary : COLORS.bubbleInactive;

  return (
    <View style={[styles.circle, { borderColor: guideColor }]}>
      <View style={[styles.ring, styles.ringLarge, { borderColor: guideColor }]} />
      <View style={[styles.ring, styles.ringSmall, { borderColor: guideColor }]} />

      <View style={[styles.crossHorizontal, { backgroundColor: guideColor }]} />
      <View style={[styles.crossVertical, { backgroundColor: guideColor }]} />

      <View
        style={[
          styles.bubble,
          {
            backgroundColor: bubbleColor,
            transform: [
              { translateX: bubblePosition.x },
              { translateY: bubblePosition.y },
            ],
          },
        ]}
      />
    </View>
  );
}

BubbleCircle.propTypes = {
  bubblePosition: PropTypes.shape({
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
  }).isRequired,
  isLevel: PropTypes.bool.isRequired,
};

export default memo(BubbleCircle);

const styles = StyleSheet.create({
  circle: {
    width: CIRCLE_DIAMETER,
    height: CIRCLE_DIAMETER,
    borderRadius: CIRCLE_DIAMETER / 2,
    borderWidth: 3,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1,
    borderStyle: 'dashed',
    opacity: 0.4,
  },
  ringLarge: {
    width: CIRCLE_DIAMETER * RING_LARGE_RATIO,
    height: CIRCLE_DIAMETER * RING_LARGE_RATIO,
    borderRadius: (CIRCLE_DIAMETER * RING_LARGE_RATIO) / 2,
  },
  ringSmall: {
    width: CIRCLE_DIAMETER * RING_SMALL_RATIO,
    height: CIRCLE_DIAMETER * RING_SMALL_RATIO,
    borderRadius: (CIRCLE_DIAMETER * RING_SMALL_RATIO) / 2,
  },
  crossHorizontal: {
    position: 'absolute',
    width: CIRCLE_DIAMETER - BORDER_INSET,
    height: 1,
    opacity: 0.3,
  },
  crossVertical: {
    position: 'absolute',
    width: 1,
    height: CIRCLE_DIAMETER - BORDER_INSET,
    opacity: 0.3,
  },
  bubble: {
    width: BUBBLE_DIAMETER,
    height: BUBBLE_DIAMETER,
    borderRadius: BUBBLE_DIAMETER / 2,
    opacity: 0.85,
    position: 'absolute',
  },
});
