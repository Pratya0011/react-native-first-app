import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const [hour, setHour] = useState<string>('00');
  const [min, setMin] = useState<string>('00');
  const [sec, setSec] = useState<string>('00');

  const secondsRef = useRef(0);
  const intervalRef = useRef<any>(null);

  const format = (num: number) => String(num).padStart(2, '0');

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      secondsRef.current += 1;

      const hrs = Math.floor(secondsRef.current / 3600);
      const mins = Math.floor((secondsRef.current % 3600) / 60);
      const secs = secondsRef.current % 60;

      setHour(format(hrs));
      setMin(format(mins));
      setSec(format(secs));
    }, 1000);

    // cleanup on unmount
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <SafeAreaView>
      <View style={style.container}>
        <Text style={style.heading}>Stopwatch</Text>
        <View style={style.stopwatchContainer}>
          <Text style={style.counterText}>
            {hour || '00'}:{min || '00'}:{sec || '00'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default App;

const style = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    gap: 10,
    justifyContent: 'center',
  },
  heading: {
    fontFamily: 'serif',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 32,
  },
  stopwatchContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 28,
  },
});
