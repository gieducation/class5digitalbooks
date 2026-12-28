import {SCHOOL_CONFIG} from '../config/schoolConfig';
import {assetUrl} from './assetUrl';

export const BRAND = {
  appName: 'డిజిటల్ మన బడి',
  appSubtitle: '5వ తరగతి',
  appNameEn: 'Digital Mana Badi',
  tagline: 'నేర్చుకుందాం… ఆడుకుందాం… ఎదుగుదాం!',
  schoolName: SCHOOL_CONFIG.schoolName,
  headmasterTitle: SCHOOL_CONFIG.headmasterTitle,
  headmasterName: SCHOOL_CONFIG.headmasterName,
  headmasterSubtitle: SCHOOL_CONFIG.headmasterSubtitle,
  whatsappNumber: '918985361991',
  whatsappUrl: 'https://wa.me/918985361991',
  appShareUrl: SCHOOL_CONFIG.appShareUrl,
  logoImg: assetUrl('/brand/logo.webp'),
  schoolImg: assetUrl('/brand/school.webp'),
  headmasterImg: assetUrl('/brand/headmaster.webp'),
  suriImg: assetUrl('/brand/suri.webp'),
  subbuImg: assetUrl('/brand/subbu.webp'),
  suriSubbuImg: assetUrl('/brand/suri-subbu.webp'),
  social: SCHOOL_CONFIG.social,
} as const;
