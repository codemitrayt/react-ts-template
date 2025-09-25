type EnvConfig<T extends Record<string, any> = Record<string, string>> = {
  [K in keyof T]: T[K]
}

type AppEnvKeys =
  | 'NODE_ENV'
  | 'APP_NAME'
  | 'APP_LOGO'
  | 'APP_FAVICON_LOGO'
  | 'BACKEND_URL'
  | 'BACKEND_BASE_URL'

export type AppEnvType = EnvConfig<Record<AppEnvKeys, string>>

export enum ReqMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
}

export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  ADMIN = 'Admin',
  USER = 'User',
}

export interface User {
  userId: string
  fullName: string
  avatar: { url: string }
  role: UserRole
}
