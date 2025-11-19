export interface IUser {
  token: string;
  id: string;
  username: string;
  email: string;
  name: string;
  roles: Array<string>;
  menu: Array<IMenu>;
}

export interface ILoginCredentials {
  email: string;
  password: string;
}

export interface ILoginResponse {
  token: string;
  user: IUser;
}

export interface IAuthData {
    token: string;
    name: string;
    userName: string;
    email: string;
    roles: Array<string>;
}

export interface IMenu {
    name: string;
    displayText: string;
    icon: string;
    group: Array<IPermissionGroup>;
    email: string;
    roles: Array<string>;
    collapsed: boolean;
}

export interface IPermissionGroup {
    text: string;
    icon: string;
    route: string;
    permissions: Array<string>
}