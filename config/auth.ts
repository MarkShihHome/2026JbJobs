
import { SiteStore, INITIAL_SITE_DATA } from '../data/siteStore';

export const DEFAULT_AUTH = {
  username: 'facemark7777777',
  password: 'facemark7777777'
};

export const getStoredAuth = async () => {
  const data = await SiteStore.getData();
  return data.auth || DEFAULT_AUTH;
};

export const saveAuth = async (username: string, password: string) => {
  await SiteStore.updateAuth({ username, password });
};
