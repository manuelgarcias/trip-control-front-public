export interface ITenancyData {
    protocol: string;
    subdomain: string;
    domain: string;
    apiPort: string;
    port: string;
    loginImage: string
}

export interface ITenancy {
    loginImage: string | null;
    favicon: string | null;
}

export interface IResponse <T> {
    message: string;
    data: T;
}

export interface INotification {
    title: string;
    text: string;
    type?: string;
}

export interface ITenancyKeys {
  property: string;
  value: string;
}

