import { http } from './http/client';
import { ENDPOINTS } from './http/endpoints';
import type { ILoginCredentials, ILoginResponse, IUser } from '@/types/auth';

function login(credentials: ILoginCredentials): Promise<ILoginResponse> {
  return new Promise((resolve, reject) => {
    http.post<ILoginResponse>(ENDPOINTS.AUTH.LOGIN, credentials).then((response) => {
      resolve(response.data);
    }).catch((error) => {
      reject(error);  
    });
  });
}

async function profile(): Promise<IUser> {
  const { data } = await http.get<IUser>(ENDPOINTS.AUTH.PROFILE);
  return data;
}

export const authService = { login, profile };
