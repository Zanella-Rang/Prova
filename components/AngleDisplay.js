import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import { COLORS } from '../constants';

function AngleDisplay({ label, degrees, isLevel }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, isLevel && styles.valueLevel]}>
        {degrees.toFixed(1)}°
      </Text>
    </View>
  );
}

AngleDisplay.propTypes = {
  label: PropTypes.string.isRequired,
  degrees: PropTypes.number.isRequired,
  isLevel: PropTypes.bool.isRequired,
};

export default memo(AngleDisplay);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginBottom: 2,
  },
  value: {
    color: COLORS.textSecondary,
    fontSize: 28,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  valueLevel: {
    color: COLORS.primary,
  },
});
