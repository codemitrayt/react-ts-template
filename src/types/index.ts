type EnvConfig<T extends Record<string, any> = Record<string, string>> = {
  [K in keyof T]: T[K]
}

type AppEnvKeys =
  | 'NODE_ENV'
  | 'APP_NAME'
  | 'APP_LOGO'
  | 'APP_FAVICON_LOGO'
  | 'BACKEND_URL'

export type AppEnvType = EnvConfig<Record<AppEnvKeys, string>>
