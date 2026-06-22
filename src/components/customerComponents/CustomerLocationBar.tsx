import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import COLORS from '../../constants/COLORS';
import {
  horizontalScale,
  verticalScale,
  textScale,
} from '../../utils/scale';

const searchOptions = [
  "'AC Repair'",
  "'Home Cleaning'",
  "'Baby Sitter'",
  "'Plumber'",
  "'Elderly Care'",
  "'Maid'",
  "'Electrician'",
];

const CustomerLocationBar: React.FC = () => {
  const [currentOptionIndex, setCurrentOptionIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Animation timing configurations (in milliseconds)
    const typingSpeed = 100; 
    const deletingSpeed = 50; 
    const delayBetweenOptions = 1500; 

    const fullText = searchOptions[currentOptionIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && currentText === fullText) {
      // Finished typing -> pause, then start deleting
      timeout = setTimeout(() => setIsDeleting(true), delayBetweenOptions);
    } else if (isDeleting && currentText === '') {
      // Finished deleting -> move to the next word, stop deleting
      setIsDeleting(false);
      setCurrentOptionIndex((prev) => (prev + 1) % searchOptions.length);
    } else {
      // Handle the actual typing or deleting of characters
      const nextText = isDeleting
        ? fullText.substring(0, currentText.length - 1)
        : fullText.substring(0, currentText.length + 1);

      timeout = setTimeout(
        () => setCurrentText(nextText),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    // Cleanup timeout on unmount or re-render
    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentOptionIndex]);

  return (
    <>
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={20}
          color={COLORS.primaryBlue}
        />

        <TextInput
          placeholder={`Search for ${currentText}`}
          placeholderTextColor="#C6C6C6"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.locationContainer}>
        <View style={styles.locationLeft}>
          <Ionicons
            name="location-outline"
            size={18}
            color={COLORS.brandOrange}
          />

          <Text style={styles.locationText}>
            Solapur, Maharashtra
          </Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.changeText}>
            Change
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default CustomerLocationBar;

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.offwhite,

    marginHorizontal: horizontalScale(1),
    marginTop: verticalScale(10),

    paddingHorizontal: horizontalScale(15),

    height: verticalScale(55),

    borderRadius: horizontalScale(30),

    elevation: 3,
  },

  searchInput: {
    flex: 1,
    marginLeft: horizontalScale(10),
  },

  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    alignItems: 'center',

    marginHorizontal: horizontalScale(1),
    marginTop: verticalScale(10),
  },

  locationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  locationText: {
    marginLeft: horizontalScale(6),
    fontSize: textScale(12),
    color: COLORS.black,
  },

  changeText: {
    color: COLORS.primaryLight,
    fontWeight: '700',
  },
});