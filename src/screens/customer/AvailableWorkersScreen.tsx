import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import COLORS from '../../constants/COLORS';
import { horizontalScale, verticalScale, textScale } from '../../utils/scale';
import SafeAreaContext from '../../components/commanComponents/SafeAreaContext';
import { useGetAllWorkersQuery } from '../../api/apiService';
import { Worker } from '../../types/Response_Types/responses';

const AvailableWorkersScreen: React.FC = ({ route, navigation }: any) => {
  // Extract service type and display name passed from the previous screen
  const { serviceType, serviceName } = route.params || {};

  const {
    data: workers,
    isLoading,
    isError,
    refetch,
  } = useGetAllWorkersQuery(serviceType);

  const renderWorkerCard = ({ item }: { item: Worker }) => {
    // Find the specific service matching the category type to show its base price
    const matchedService = item.services?.find(
      s => s.type.toLowerCase() === serviceType?.toLowerCase(),
    );

    return (
      <TouchableOpacity
        style={styles.cardContainer}
        activeOpacity={0.8}
        onPress={() => {
          // Navigate to Worker Profile / Booking flow if needed
          // navigation.navigate('WorkerProfile', { workerId: item.id });
        }}
      >
        <View style={styles.cardHeader}>
          <View>
            <View style={styles.nameRow}>
              <Text style={styles.workerName}>{item.name}</Text>
              {item.isVerified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>Verified</Text>
                </View>
              )}
            </View>
            <Text style={styles.bioText} numberOfLines={2}>
              {item.bio || 'Professional service provider.'}
            </Text>
          </View>

          {matchedService && (
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>Starts from</Text>
              <Text style={styles.priceText}>${matchedService.basePrice}</Text>
            </View>
          )}
        </View>

        <View style={styles.divider} />

        <View style={styles.cardFooter}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Experience: </Text>
            <Text style={styles.metaValue}>{item.experienceYears} yrs</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Rating: </Text>
            <Text style={styles.metaValue}>⭐ {item.averageRating} ({item.totalJobs} jobs)</Text>
          </View>
          <View style={styles.metaItem}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: item.isOnline ? '#2ECC71' : '#95A5A6' },
              ]}
            />
            <Text style={styles.metaValue}>
              {item.isOnline ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaContext>
      <View style={styles.container}>
        {/* Custom Header with Service Title */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{serviceName || 'Available Workers'}</Text>
          {/* Spacer for alignment */}
          <View style={{ width: 40 }} />
        </View>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={{ marginTop: 40 }}
          />
        ) : isError ? (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>Unable to load workers.</Text>
            <TouchableOpacity onPress={() => refetch()} style={styles.retryButton}>
              <Text style={styles.retryText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={workers}
            renderItem={renderWorkerCard}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={
              <View style={styles.centerContainer}>
                <Text style={styles.emptyText}>
                  No workers available for this service right now.
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaContext>
  );
};

export default AvailableWorkersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(15),
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.offwhite,
  },
  backButton: {
    fontSize: textScale(16),
    color: COLORS.primary,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: textScale(18),
    fontWeight: '700',
    color: COLORS.black,
  },
  listContainer: {
    padding: horizontalScale(20),
  },
cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: horizontalScale(16),
    marginBottom: verticalScale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, 
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(4),
  },
  workerName: {
    fontSize: textScale(16),
    fontWeight: '700',
    color: COLORS.black,
    marginRight: horizontalScale(8),
  },
  verifiedBadge: {
    backgroundColor: '#E8F8F5',
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(2),
    borderRadius: 4,
  },
  verifiedText: {
    fontSize: textScale(10),
    color: '#1ABC9C',
    fontWeight: '600',
  },
  bioText: {
    fontSize: textScale(13),
    color: '#7F8C8D',
    maxWidth: horizontalScale(200),
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: textScale(10),
    color: '#95A5A6',
  },
  priceText: {
    fontSize: textScale(16),
    fontWeight: '700',
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.offwhite,
    marginVertical: verticalScale(12),
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: textScale(12),
    color: '#95A5A6',
  },
  metaValue: {
    fontSize: textScale(12),
    fontWeight: '600',
    color: COLORS.black,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  centerContainer: {
    marginTop: verticalScale(60),
    alignItems: 'center',
    paddingHorizontal: horizontalScale(20),
  },
  errorText: {
    fontSize: textScale(14),
    color: COLORS.black,
    marginBottom: verticalScale(10),
  },
  retryButton: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(16),
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#7F8C8D',
    fontSize: textScale(14),
  },
});