import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  StatusBar,
  Modal,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import {StackNavigationProp} from '@react-navigation/stack';
import {COLORS, DIMENSIONS, ADDRESS_TYPES, ADDRESS_ICONS} from '../../constants';
import type {SavedAddress} from '../../types';
import type {RootStackParamList} from '../../navigation/AppNavigator';

type ManageAddressScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ManageAddress'
>;

interface Props {
  navigation: ManageAddressScreenNavigationProp;
}

const STORAGE_KEY = '@ridex:savedAddresses';

const ManageAddressScreen: React.FC<Props> = ({navigation}) => {
  const {t} = useTranslation();
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAddress, setEditingAddress] = useState<SavedAddress | null>(null);
  const [formData, setFormData] = useState({
    type: 'home' as 'home' | 'work' | 'favorite',
    label: '',
    address: '',
    note: '',
  });

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      const savedAddresses = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedAddresses) {
        setAddresses(JSON.parse(savedAddresses));
      }
    } catch (error) {
      console.error('Error loading addresses:', error);
    }
  };

  const saveAddresses = async (newAddresses: SavedAddress[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newAddresses));
      setAddresses(newAddresses);
    } catch {
      Alert.alert(t('common.error'), t('settings.addresses.errors.saveFailed'));
    }
  };

  const handleAdd = () => {
    setEditingAddress(null);
    setFormData({
      type: 'home',
      label: '',
      address: '',
      note: '',
    });
    setModalVisible(true);
  };

  const handleEdit = (address: SavedAddress) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      label: address.label,
      address: address.address,
      note: address.note || '',
    });
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      t('common.delete'),
      t('settings.addresses.deleteConfirm'),
      [
        {text: t('common.cancel'), style: 'cancel'},
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: () => {
            const newAddresses = addresses.filter(addr => addr.id !== id);
            saveAddresses(newAddresses);
          },
        },
      ],
    );
  };

  const handleSave = () => {
    if (!formData.label || !formData.address) {
      Alert.alert(t('common.error'), t('settings.addresses.errors.invalidName'));
      return;
    }

    if (editingAddress) {
      // Update existing
      const newAddresses = addresses.map(addr =>
        addr.id === editingAddress.id
          ? {
              ...addr,
              type: formData.type,
              label: formData.label,
              address: formData.address,
              note: formData.note,
            }
          : addr,
      );
      saveAddresses(newAddresses);
    } else {
      // Add new
      const newAddress: SavedAddress = {
        id: Date.now().toString(),
        type: formData.type,
        label: formData.label,
        address: formData.address,
        note: formData.note,
      };
      saveAddresses([...addresses, newAddress]);
    }

    setModalVisible(false);
  };

  const renderAddressItem = ({item}: {item: SavedAddress}) => {
    const iconName = ADDRESS_ICONS[item.type];
    return (
      <View style={styles.addressItem}>
        <View style={styles.addressContent}>
          <Icon name={iconName} size={24} color={COLORS.primary} />
          <View style={styles.addressInfo}>
            <Text style={styles.addressLabel}>{item.label}</Text>
            <Text style={styles.addressText}>{item.address}</Text>
            {item.note && (
              <Text style={styles.addressNote}>Ghi chú: {item.note}</Text>
            )}
          </View>
        </View>
        <View style={styles.addressActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEdit(item)}>
            <Icon name="create-outline" size={20} color={COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDelete(item.id)}>
            <Icon name="trash-outline" size={20} color={COLORS.error} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('settings.addresses.title')}</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Icon name="add" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Address List */}
      <FlatList
        data={addresses}
        keyExtractor={item => item.id}
        renderItem={renderAddressItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="location-outline" size={64} color={COLORS.lightGray} />
            <Text style={styles.emptyText}>{t('settings.addresses.title')}</Text>
            <Text style={styles.emptySubtext}>
              {t('settings.addresses.addNew')}
            </Text>
          </View>
        }
      />

      {/* Add/Edit Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingAddress ? t('settings.addresses.editAddress') : t('settings.addresses.addAddress')}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            {/* Type Selection */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.addresses.type')}</Text>
              <View style={styles.typeContainer}>
                {Object.values(ADDRESS_TYPES).map(type => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeOption,
                      formData.type === type && styles.typeOptionSelected,
                    ]}
                    onPress={() => setFormData({...formData, type})}>
                    <Icon
                      name={ADDRESS_ICONS[type]}
                      size={20}
                      color={
                        formData.type === type ? COLORS.primary : COLORS.gray
                      }
                    />
                    <Text
                      style={[
                        styles.typeText,
                        formData.type === type && styles.typeTextSelected,
                      ]}>
                      {t(`settings.addresses.types.${type}`)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Label */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.addresses.name')}</Text>
              <TextInput
                style={styles.input}
                value={formData.label}
                onChangeText={text => setFormData({...formData, label: text})}
                placeholder={t('settings.addresses.namePlaceholder')}
                placeholderTextColor={COLORS.textDisabled}
              />
            </View>

            {/* Address */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.addresses.address')}</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.address}
                onChangeText={text =>
                  setFormData({...formData, address: text})
                }
                placeholder={t('settings.addresses.addressPlaceholder')}
                placeholderTextColor={COLORS.textDisabled}
                multiline
                numberOfLines={3}
              />
            </View>

            {/* Note */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>{t('settings.addresses.name')}</Text>
              <TextInput
                style={styles.input}
                value={formData.note}
                onChangeText={text => setFormData({...formData, note: text})}
                placeholder={t('settings.addresses.namePlaceholder')}
                placeholderTextColor={COLORS.textDisabled}
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>{t('settings.addresses.saveSuccess')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    marginTop: DIMENSIONS.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  backButton: {
    padding: DIMENSIONS.spacing.xs,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  addButton: {
    padding: DIMENSIONS.spacing.xs,
  },
  listContent: {
    padding: DIMENSIONS.spacing.md,
  },
  addressItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.md,
    marginBottom: DIMENSIONS.spacing.md,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addressContent: {
    flex: 1,
    flexDirection: 'row',
    gap: DIMENSIONS.spacing.md,
  },
  addressInfo: {
    flex: 1,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  addressNote: {
    fontSize: 12,
    color: COLORS.textDisabled,
    marginTop: 4,
    fontStyle: 'italic',
  },
  addressActions: {
    flexDirection: 'row',
    gap: DIMENSIONS.spacing.xs,
  },
  actionButton: {
    padding: DIMENSIONS.spacing.xs,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.xl * 2,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: DIMENSIONS.spacing.md,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: DIMENSIONS.spacing.xs,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: DIMENSIONS.borderRadius.xl,
    borderTopRightRadius: DIMENSIONS.borderRadius.xl,
    padding: DIMENSIONS.spacing.md,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  formGroup: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: DIMENSIONS.spacing.sm,
  },
  typeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.sm,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    gap: DIMENSIONS.spacing.xs,
  },
  typeOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight + '10',
  },
  typeText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  typeTextSelected: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: DIMENSIONS.borderRadius.md,
    paddingHorizontal: DIMENSIONS.spacing.md,
    fontSize: 15,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
  },
  textArea: {
    height: 80,
    paddingTop: DIMENSIONS.spacing.sm,
    textAlignVertical: 'top',
  },
  saveButton: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: DIMENSIONS.spacing.md,
  },
  saveButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
});

export default ManageAddressScreen;
