export type NavigationKey = 'dashboard' | 'booking' | 'records';

export interface NavigationItem {
  key: NavigationKey;
  label: string;
  path: string;
  isActive: boolean;
}

export interface NavigationModel {
  items: NavigationItem[];
}

const PATH_BY_KEY: Record<NavigationKey, string> = {
  dashboard: '/dashboard',
  booking: '/booking',
  records: '/records',
};

const LABEL_BY_KEY: Record<NavigationKey, string> = {
  dashboard: 'Dashboard',
  booking: 'Booking',
  records: 'Records',
};

export function resolveNavigationPath(key: NavigationKey): string {
  return PATH_BY_KEY[key];
}

export function createNavigationModel(currentPath: string): NavigationModel {
  const keys: NavigationKey[] = ['dashboard', 'booking', 'records'];

  return {
    items: keys.map((key) => ({
      key,
      label: LABEL_BY_KEY[key],
      path: resolveNavigationPath(key),
      isActive: currentPath === resolveNavigationPath(key),
    })),
  };
}

export function renderNavigationMarkup(currentPath: string): string {
  return createNavigationModel(currentPath)
    .items.map(
      (item) =>
        `<a href="${item.path}"${item.isActive ? ' aria-current="page"' : ''}>${item.label}</a>`,
    )
    .join('');
}
