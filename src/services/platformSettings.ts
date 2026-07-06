export interface PlatformSettings {
  platformName: string;
  storeName: string;
  logoUrl: string;
  heroImage: string;
}

export const defaultPlatformSettings: PlatformSettings = {
  platformName: 'Digital Mind Hub',
  storeName: 'Tajeer Dz',
  logoUrl: '/digt-mind-logo.svg',
  heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80'
};

const key = 'digital_mind_hub_platform_settings';

export const getPlatformSettings = (): PlatformSettings => {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return defaultPlatformSettings;
    return { ...defaultPlatformSettings, ...JSON.parse(stored) };
  } catch {
    return defaultPlatformSettings;
  }
};

export const savePlatformSettings = (settings: PlatformSettings) => {
  localStorage.setItem(key, JSON.stringify(settings));
  window.dispatchEvent(new CustomEvent('platform-settings-updated', { detail: settings }));
};
