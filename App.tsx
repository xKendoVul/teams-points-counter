import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import FAB from './components/FAB';

export default function App() {
  const [countA, setCountA] = useState(0)
  const [countB, setCountB] = useState(0)

  const isTie = countA === countB

  function restar(count: number, setCount: any) {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <View style={{ flex: 3 }}>
      <View style={styles.container}>
        <View style={styles.counterRow}>
          <FAB
            label='-1'
            onPress={() => restar(countA, setCountA)}
          />

          <Text
            style={[
              styles.testHuge,
              isTie ? styles.tie : countA > countB ? styles.winner : styles.loser
            ]}
          >
            {countA}
          </Text>

          <FAB
            label="+1"
            onPress={() => setCountA(countA + 1)}
          />
        </View>

        <StatusBar style="auto" />
      </View>
      <View style={styles.center}>
        <FAB
          label='Reset'
          onLongPress={() => {
            setCountA(0)
            setCountB(0)
          }}
        />
      </View>

      <View style={styles.container}>
        <View style={styles.counterRow}>
          <FAB
            label='-1'
            onPress={() => restar(countB, setCountB)}
          />

          <Text
            style={[
              styles.testHuge,
              isTie ? styles.tie : countB > countA ? styles.winner : styles.loser
            ]}
          >
            {countB}
          </Text>

          <FAB
            label="+1"
            onPress={() => setCountB(countB + 1)}
          />
        </View>

        <StatusBar style="auto" />
      </View>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  testHuge: {
    fontSize: 120,
    fontWeight: '300',
    marginHorizontal: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  winner: {
    color: 'green'
  },
  loser: {
    color: 'red'
  },
  tie: {
    color: 'gray'
  }
});