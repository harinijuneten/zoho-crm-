import preethivAvatar from '../assets/preethiv-kanth.jpg';

export interface CurrentUser {
  id: string;
  name: string;
  role: string;
  email: string;
  initials: string;
  avatarUrl?: string;
  team: string;
}

/**
 * Configurable logged-in user identity.
 * Replace this constant with your auth provider's user session when integrating real authentication.
 */
export const CURRENT_USER: CurrentUser = {
  id: 'usr_preethiv_01',
  name: 'Preethiv kanth',
  role: 'Data Analyst',
  email: 'preethiv.kanth@pulsecrm.io',
  initials: 'PK',
  avatarUrl: preethivAvatar,
  team: 'Enterprise Revenue',
};
