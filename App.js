import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useBubbleLevel } from './hooks/useBubbleLevel';
import BubbleCircle from './components/BubbleCircle';
import AngleDisplay from './components/AngleDisplay';
import { COLORS, LONG_PRESS_DELAY_MS } from './constants';

export default function App() {
  const {
    permissionStatus,
    angles,
    bubblePosition,
    isLevel,
    isLocked,
    requestPermission,
    calibrate,
    resetCalibration,
    toggleLock,
  } = useBubbleLevel();

  if (permissionStatus === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Verificando permissoes...</Text>
        <StatusBar style="light" />
      </View>
    );
  }

  if (permissionStatus === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Permissao para o acelerometro foi negada.{'\n'}
          Ative nas configuracoes do aparelho para usar o nivel.
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Tentar novamente</Text>
        </TouchableOpacity>
        <StatusBar style="light" />
      </View>
    );
  }

  const statusLabel = isLocked ? 'Travado' : isLevel ? 'Nivelado' : 'Inclinado';

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Nivel Digital</Text>

      <View style={styles.anglesRow}>
        <AngleDisplay label="Eixo X" degrees={angles.x} isLevel={isLevel} />
        <AngleDisplay label="Eixo Y" degrees={angles.y} isLevel={isLevel} />
      </View>

      <BubbleCircle bubblePosition={bubblePosition} isLevel={isLevel} />

      <Text style={[styles.status, isLevel && styles.statusLevel]}>
        {statusLabel}
      </Text>

      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={styles.button}
          onPress={calibrate}
          onLongPress={resetCalibration}
          delayLongPress={LONG_PRESS_DELAY_MS}
        >
          <Text style={styles.buttonText}>Calibrar</Text>
          <Text style={styles.buttonHint}>Toque longo = resetar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isLocked && styles.buttonActive]}
          onPress={toggleLock}
        >
          <Text style={styles.buttonText}>
            {isLocked ? 'Destravar' : 'Travar'}
          </Text>
          <Text style={styles.buttonHint}>Congelar leitura</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  anglesRow: {
    flexDirection: 'row',
    gap: 30,
    marginBottom: 24,
  },
  status: {
    color: COLORS.textMuted,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 30,
  },
  statusLevel: {
    color: COLORS.primary,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  button: {
    backgroundColor: COLORS.button,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 130,
  },
  buttonActive: {
    backgroundColor: COLORS.buttonActive,
    borderWidth: 1,
    borderColor: COLORS.buttonBorder,
  },
  buttonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonHint: {
    color: COLORS.textHint,
    fontSize: 10,
    marginTop: 4,
  },
  message: {
    color: COLORS.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
});
