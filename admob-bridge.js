import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  BannerAdPosition,
  BannerAdSize,
} from '@capacitor-community/admob';

// Production AdMob IDs supplied by the app owner.
// Switch USE_GOOGLE_TEST_ADS to true only during development; never click live ads.
const USE_GOOGLE_TEST_ADS = typeof __REP_ADMOB_TEST_ADS__ !== 'undefined' && __REP_ADMOB_TEST_ADS__ === true;
const PRODUCTION_IDS = {
  app: 'ca-app-pub-8623220506637200~6023914379',
  banner: 'ca-app-pub-8623220506637200/1383950882',
  interstitial: 'ca-app-pub-8623220506637200/2178157806',
  rewarded: 'ca-app-pub-8623220506637200/6907740300',
};
const GOOGLE_TEST_IDS = {
  app: 'ca-app-pub-3940256099942544~3347511713',
  banner: 'ca-app-pub-3940256099942544/6300978111',
  interstitial: 'ca-app-pub-3940256099942544/1033173712',
  rewarded: 'ca-app-pub-3940256099942544/5224354917',
};
const AD_IDS = USE_GOOGLE_TEST_ADS ? GOOGLE_TEST_IDS : PRODUCTION_IDS;

let initialized = false;
let consentReady = false;
const isNative = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

async function ensureReady() {
  if (!isNative()) throw new Error('AdMob SDK متاح داخل تطبيق Android الأصلي فقط.');
  if (!consentReady) {
    let info = await AdMob.requestConsentInfo();
    if (!info.canRequestAds && info.isConsentFormAvailable) {
      info = await AdMob.showConsentForm();
    }
    consentReady = !!info.canRequestAds;
  }
  if (!consentReady) throw new Error('لم تكتمل موافقة المستخدم أو لا تسمح الإعدادات بطلب الإعلانات.');
  if (!initialized) {
    await AdMob.initialize();
    initialized = true;
  }
}

async function startBanner() {
  await ensureReady();
  await AdMob.showBanner({
    adId: AD_IDS.banner,
    adSize: BannerAdSize.ADAPTIVE_BANNER,
    position: BannerAdPosition.BOTTOM_CENTER,
    margin: 0,
  });
}
async function hideBanner() {
  if (isNative() && initialized) await AdMob.hideBanner();
}
async function showInterstitial() {
  await ensureReady();
  await AdMob.prepareInterstitial({ adId: AD_IDS.interstitial });
  await AdMob.showInterstitial();
}
async function showRewarded() {
  await ensureReady();
  await AdMob.prepareRewardVideoAd({ adId: AD_IDS.rewarded });
  return await AdMob.showRewardVideoAd();
}
async function showPrivacyOptions() {
  if (!isNative()) throw new Error('خيارات الخصوصية متاحة داخل تطبيق Android فقط.');
  await AdMob.showPrivacyOptionsForm();
}

window.REP_ADMOB = { isNative, startBanner, hideBanner, showInterstitial, showRewarded, showPrivacyOptions, adMode: USE_GOOGLE_TEST_ADS ? 'test' : 'production' };
