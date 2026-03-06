import {
  DEFAULT_COUNTRY_CODE,
  HOLIDAYS_API_BASE_URL,
  IP_API_BASE_URL,
} from '../constants/constants';
import type { Holiday } from '../types';

export const holidayService = {
  async fetchUserCountry(): Promise<string> {
    try {
      const response = await fetch(IP_API_BASE_URL);
      if (!response.ok) throw new Error('Failed to fetch country');
      const data = await response.json();
      return data.country_code || DEFAULT_COUNTRY_CODE;
    } catch (error) {
      console.error('Failed to detect country via IP:', error);
      return DEFAULT_COUNTRY_CODE;
    }
  },

  async getHolidays(year: number, countryCode: string): Promise<Holiday[]> {
    const response = await fetch(`${HOLIDAYS_API_BASE_URL}/${year}/${countryCode}`);
    if (!response.ok) throw new Error('Failed to fetch holidays');
    return response.json();
  },
};
