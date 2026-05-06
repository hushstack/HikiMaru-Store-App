import { Image } from 'expo-image';
import { ImageStyle, StyleSheet } from 'react-native';
import { radius } from '@/theme';

type AvatarProps = {
  uri: string;
  size?: number;
  style?: ImageStyle;
};

export function Avatar({ uri, size = 54, style }: AvatarProps) {
  return (
    <Image
      source={{ uri }}
      style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }, style]}
      contentFit="cover"
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    overflow: 'hidden',
    borderRadius: radius.pill,
  },
});
