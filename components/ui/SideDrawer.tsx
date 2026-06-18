import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';

const DRAWER_WIDTH = Math.min(300, Dimensions.get('window').width * 0.82);
type FeatherName = React.ComponentProps<typeof Feather>['name'];

const NAV_ITEMS: {
  label: string;
  sub: string;
  route: string;
  icon?: FeatherName;
  image?: ReturnType<typeof require>;
  accent: string;
}[] = [
  { label: 'DM Hub',      sub: 'Notes, encounters & maps',  route: '/(main)/dm',               icon: 'layers',    accent: Colors.midnightViolet },
  { label: 'Characters',  sub: 'Build and manage heroes',   route: '/(main)/player/character', icon: 'user',      accent: Colors.darkSlateGreen },
  { label: 'Dice Roller', sub: 'd4 through d100',           route: '/(main)/player/dice',      image: require('../../assets/images/d20.png'), accent: Colors.fern },
  { label: 'Compendium',  sub: 'Races, classes & lore',     route: '/(main)/compendium',       icon: 'book-open', accent: '#4A3060' },
];

interface SideDrawerProps {
  visible: boolean;
  onClose: () => void;
}

export default function SideDrawer({ visible, onClose }: SideDrawerProps) {
  const [mounted, setMounted] = useState(false);
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  // Mount before animating open
  useEffect(() => {
    if (visible) setMounted(true);
  }, [visible]);

  // Animate when mounted state or visibility changes
  useEffect(() => {
    if (!mounted) return;
    if (visible) {
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          damping: 22,
          stiffness: 220,
          mass: 0.9,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 260,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -DRAWER_WIDTH,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => setMounted(false));
    }
  }, [visible, mounted]);

  if (!mounted) return null;

  const navigate = (route: string) => {
    onClose();
    setTimeout(() => router.push(route as any), 80);
  };

  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="box-none">
      {/* Visual backdrop — non-interactive so it never swallows drawer taps */}
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFillObject, styles.backdrop, { opacity: backdropOpacity }]}
      />

      {/* Tap-to-close zone — only covers the area outside the drawer */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={[StyleSheet.absoluteFillObject, { left: DRAWER_WIDTH }]} />
      </TouchableWithoutFeedback>

      {/* Drawer panel */}
      <Animated.View style={[styles.drawer, { transform: [{ translateX }] }]}>
        <SafeAreaView style={styles.inner} edges={['top', 'bottom', 'left']}>

          {/* Close */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
            <Feather name="x" size={22} color="rgba(239,221,141,0.6)" />
          </TouchableOpacity>

          {/* Logo + wordmark */}
          <View style={styles.logoRow}>
            <Image
              source={require('../../assets/images/d20.png')}
              style={styles.d20}
            />
            <View style={styles.logoText}>
              <Text style={styles.drawerTitle}>TALISMAN</Text>
              <Text style={styles.drawerTagline}>Your companion for every adventure</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>NAVIGATE</Text>

          {NAV_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.navItem}
              onPress={() => navigate(item.route)}
              activeOpacity={0.72}
            >
              <View style={[styles.navAccent, { backgroundColor: item.accent }]} />
              <View style={[styles.navIconWrap, { borderColor: item.accent + '50' }]}>
                {item.image ? (
                  <Image source={item.image} style={styles.navItemImg} />
                ) : (
                  <Feather name={item.icon!} size={15} color={item.accent} />
                )}
              </View>
              <View style={styles.navItemText}>
                <Text style={styles.navItemLabel}>{item.label}</Text>
                <Text style={styles.navItemSub}>{item.sub}</Text>
              </View>
              <Feather name="chevron-right" size={15} color="rgba(239,221,141,0.28)" style={{ marginRight: 12 }} />
            </TouchableOpacity>
          ))}

          <View style={{ flex: 1 }} />
          <View style={styles.divider} />

          {/* Sign in */}
          <TouchableOpacity
            style={styles.signInBtn}
            onPress={() => navigate('/(auth)/login')}
            activeOpacity={0.8}
          >
            <Feather name="log-in" size={15} color={Colors.lightGold} />
            <Text style={styles.signInText}>Sign in</Text>
          </TouchableOpacity>

        </SafeAreaView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: '#180120',
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 24,
    borderRightWidth: 1,
    borderRightColor: 'rgba(239,221,141,0.12)',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    padding: 8,
    marginBottom: 4,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 6,
    marginBottom: 20,
  },
  d20: {
    width: 54,
    height: 54,
  },
  logoText: {
    flex: 1,
  },
  drawerTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.lightGold,
    letterSpacing: 5,
  },
  drawerTagline: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.5)',
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(239,221,141,0.1)',
    marginVertical: 14,
  },
  sectionLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 9,
    color: Colors.lightGold,
    letterSpacing: 3,
    opacity: 0.4,
    marginBottom: 10,
    marginLeft: 8,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,254,248,0.05)',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.07)',
  },
  navAccent: {
    width: 3,
    alignSelf: 'stretch',
  },
  navIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 13,
  },
  navItemImg: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  navItemText: {
    flex: 1,
    paddingVertical: 13,
  },
  navItemLabel: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.limeCream,
    marginBottom: 1,
  },
  navItemSub: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.42)',
  },
  signInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.2)',
    marginBottom: 4,
  },
  signInText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
    letterSpacing: 0.3,
  },
});
