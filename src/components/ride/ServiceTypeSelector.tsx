// Service Type Selector Component
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {SERVICE_TYPES} from '../../constants/ride';
import {COLORS, DIMENSIONS} from '../../constants';
import type {ServiceType} from '../../types/ride';

interface ServiceTypeSelectorProps {
  selectedType: ServiceType;
  onSelectType: (type: ServiceType) => void;
}

const ServiceTypeSelector: React.FC<ServiceTypeSelectorProps> = ({
  selectedType,
  onSelectType,
}) => {
  const serviceTypes = Object.values(SERVICE_TYPES);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {serviceTypes.map(service => {
          const isSelected = selectedType === service.id;
          return (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceButton,
                isSelected && {
                  ...styles.serviceButtonSelected,
                  borderColor: service.color,
                  backgroundColor: `${service.color}15`,
                },
              ]}
              onPress={() => onSelectType(service.id)}
              activeOpacity={0.7}>
              <Text style={styles.serviceIcon}>{service.icon}</Text>
              <Text
                style={[
                  styles.serviceName,
                  isSelected && styles.serviceNameSelected,
                  isSelected && {color: service.color},
                ]}>
                {service.name}
              </Text>
              <Text style={styles.servicePrice}>
                Từ {(service.minPrice / 1000).toFixed(0)}k
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: DIMENSIONS.spacing.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    elevation: 4,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  scrollContent: {
    paddingHorizontal: DIMENSIONS.spacing.md,
    gap: DIMENSIONS.spacing.sm,
  },
  serviceButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.white,
    minWidth: 100,
  },
  serviceButtonSelected: {
    borderWidth: 2,
  },
  serviceIcon: {
    fontSize: 32,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  serviceNameSelected: {
    fontWeight: '600',
  },
  servicePrice: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});

export default ServiceTypeSelector;
