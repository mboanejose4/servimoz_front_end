import { MaterialIcons } from '@expo/vector-icons';

export type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];

export interface Category {
  id: number;
  name: string;
  icon: MaterialIconName;
}

export interface Place {
  id: number;
  name: string;
  distance: string;
  rating: number;
  address: string;
  image: string;
  latitude: number;
  longitude: number;
}

export interface FavoritePlace {
  id: number;
  name: string;
  distance: string;
  rating: number;
  address: string;
  category: string;
  image: string;
  latitude: number;
  longitude: number;
}

export interface UserProfile {
  name: string;
  email: string;
  favorites: number;
  reviews: number;
  checkins: number;
}

export interface MenuItem {
  icon: string;
  title: string;
  desc: string;
  lib: React.ComponentType<any>;
}

export interface Device {
  id: number;
  name: string;
  type: string;
  os: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface PrivacySectionProps {
  title: string;
  icon: string;
  children: React.ReactNode;
}

export interface ToggleOptionProps {
  title: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export interface ActionButtonProps {
  title: string;
  onPress: () => void;
  isDelete?: boolean;
}

export interface ChangePasswordModalProps {
  visible: boolean;
  onClose: () => void;
  onChangePassword: (oldPassword: string, newPassword: string, confirmPassword: string) => void;
}

export interface DeleteAccountModalProps {
  visible: boolean;
  onClose: () => void;
  onDelete: () => void;
}

export interface ExportDataModalProps {
  visible: boolean;
  onClose: () => void;
  onExport: () => void;
}

export interface DeviceItemProps {
  device: Device;
  onRemove: (deviceId: number) => void;
}

export interface ConnectedDevicesModalProps {
  visible: boolean;
  onClose: () => void;
  devices: Device[];
  onRemoveDevice: (deviceId: number) => void;
}

export interface GuestOverlayProps {
    onRegister: () => void;
    children: React.ReactNode;
}

