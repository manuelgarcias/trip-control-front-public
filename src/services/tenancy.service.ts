import { http } from './http/client';
import { ENDPOINTS } from './http/endpoints';
import type { IResponse, ITenancy } from '@/types/generic';

function getTenancyData(): Promise<IResponse<ITenancy>> {
  return new Promise((resolve, reject) => {
    http.get<IResponse<ITenancy>>(ENDPOINTS.TENANCY.GET).then((response) => {
      resolve(response.data);
    }).catch((error) => {
      reject(error);
    });
  });
}

export const tenancyService = { getTenancyData };
