import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import COLORS from '../../constants/COLORS';
import { horizontalScale, verticalScale, textScale } from '../../utils/scale';
import CustomerHomeHeader from '../../components/customerComponents/CustomerHomeHeader';
import CustomerLocationBar from '../../components/customerComponents/CustomerLocationBar';
import CustomerServiceCard from '../../components/CustomerServiceCard';
import CustomerBookingCard from '../../components/customerComponents/CustomerBookingCard';
import CustomerPromoBanner from '../../components/customerComponents/CustomerPromoBanner';
import SafeAreaContext from '../../components/commanComponents/SafeAreaContext';
import IMAGES from '../../constants/IMAGES';
import { useGetAllCategoriesQuery } from '../../api/apiService';
import { CustomerStackParamList } from '../../types/navigation';

const CustomerHomeScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<CustomerStackParamList>>();

  const {
    data: categories,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetAllCategoriesQuery();

  return (
    <ImageBackground
      source={IMAGES.headerimgs.headerBg}
      style={styles.container}
      resizeMode="cover"
    >
      <SafeAreaContext>
        <ScrollView showsVerticalScrollIndicator={false}>
          <CustomerHomeHeader />
          <View
            style={{
              height: 1,
              backgroundColor: COLORS.offwhite,
              width: '100%',
            }}
          />

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Our Services</Text>
          </View>

          {isLoading ? (
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
              style={{ marginVertical: 25 }}
            />
          ) : isError ? (
            <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
              <Text style={{ color: COLORS.black, textAlign: 'center' }}>
                Unable to load services.
              </Text>

              <TouchableOpacity onPress={() => refetch()}>
                <Text
                  style={{
                    color: COLORS.primary,
                    textAlign: 'center',
                    marginTop: 10,
                  }}
                >
                  Try Again
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList
              data={[...(categories ?? [])].sort(
                (a, b) => a.displayOrder - b.displayOrder,
              )}
              renderItem={({ item }) => (
                <CustomerServiceCard
                  service={item}
                  onPress={() => {
                    navigation.navigate('AvailableWorkers', {
                      serviceType: item.type, // was item.id
                      serviceName: item.name,
                    });
                  }}
                />
              )}
              keyExtractor={item => item.id}
              numColumns={3}
              scrollEnabled={false}
              columnWrapperStyle={styles.row}
              contentContainerStyle={{
                paddingHorizontal: 20,
              }}
              ListEmptyComponent={
                <Text style={{ textAlign: 'center', color: COLORS.black }}>
                  No services available.
                </Text>
              }
            />
          )}

          <View style={{ marginLeft: horizontalScale(20) }}>
            <Text style={styles.sectionTitle}>Recent Bookings</Text>
          </View>
          <View style={styles.padding}>
            <CustomerBookingCard />
          </View>

          <View style={styles.bannerContainer}>
            <CustomerPromoBanner />
          </View>
        </ScrollView>
      </SafeAreaContext>
    </ImageBackground>
  );
};

export default CustomerHomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  sectionHeader: {
    marginTop: verticalScale(30),
    marginHorizontal: horizontalScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: textScale(20),
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: verticalScale(12),
  },

  viewAll: {
    color: COLORS.primary,
    fontWeight: '600',
  },

  servicesContainer: {
    marginTop: verticalScale(15),
    paddingHorizontal: horizontalScale(20),
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  padding: {
    paddingHorizontal: horizontalScale(20),
  },

  bannerContainer: {
    paddingHorizontal: horizontalScale(20),
    marginTop: verticalScale(25),
    marginBottom: verticalScale(40),
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
});
