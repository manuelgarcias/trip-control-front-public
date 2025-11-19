interface ImportMetaEnv {
  readonly VITE_API_PORT: string;
  readonly VITE_DEFAULT_LOGIN_IMAGE: string;
  readonly VITE_DEFAULT_LOGIN_ERROR_IMAGE: string;
  readonly VITE_DEFAULT_FAVICON: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}