import React, {useState, useEffect} from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';

export default function CryptoList() {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [networkError, setNetworkError] = useState(false);

    const fetchCryptoCoins = async () => {
        try {
            setLoading(true);
            setNetworkError(false);
            const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1');
            if(!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setCoins(data);
        }
        catch (error) {
            console.error('Error fetching data:', error);
            setNetworkError(true);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchCryptoCoins();
    }, []);
    if(loading){
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#33bf85" />
                <Text style={styles.infoText}>Loading real-time market data...</Text>
            </View>
        );
    }
    if(networkError) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Failed to load data. Please check your internet connection and try again.</Text>
                <TouchableOpacity style={styles.retryButton} onPress={fetchCryptoCoins}>
                    <Text style={styles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }
    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={coins}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listPadding}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.coinCard} onPress={() => Alert.alert(item.name, `Current Price: $${item.current_price}`)}>
                        <View>
                            <Text style={styles.coinName}>{item.name}</Text>
                            <Text style={styles.coinSymbol}>${item.symbol.toLocaleString}</Text>
                        </View>
                        <Text style={styles.coinPrice}>${item.current_price}</Text>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  listPadding: {
    padding: 16,
  },
  infoText: {
    color: '#94a3b8',
    marginTop: 12,
    fontSize: 16,
  },
  errorText: {
    color: '#f87171',
    fontSize: 16,
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#38bdf8',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#0f172a',
    fontWeight: 'bold',
    fontSize: 16,
  },
  coinCard: {
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  coinName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  coinSymbol: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  coinPrice: {
    color: '#34d399', // Crisp green for price displays
    fontSize: 18,
    fontWeight: 'bold',
  },
});