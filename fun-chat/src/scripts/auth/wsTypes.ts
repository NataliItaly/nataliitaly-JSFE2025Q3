export type WSMessageType =
  | 'USER_LOGIN'
  | 'USER_EXTERNAL_LOGIN'
  | 'USER_LOGOUT'
  | 'USER_EXTERNAL_LOGOUT'
  | 'ERROR'
  | 'USER_ACTIVE';

export interface WSBaseMessage<T extends WSMessageType, P, I = string | null> {
  id: I;
  type: T;
  payload: P;
}

export interface LoginCredentials {
  login: string;
  password: string;
}

export interface AuthUser {
  login: string;
  isLogined: boolean;
  password: string;
}

export interface ErrorPayload {
  error: string;
}

export type UserLoginMessage = WSBaseMessage<
  'USER_LOGIN',
  { user: AuthUser },
  string
>;

export type UserLoginRequest = WSBaseMessage<
  'USER_LOGIN',
  { user: LoginCredentials },
  string
>;

export type UserExternalLoginMessage = WSBaseMessage<
  'USER_EXTERNAL_LOGIN',
  { user: AuthUser },
  null
>;

export type UserLogoutRequest = WSBaseMessage<
  'USER_LOGOUT',
  { user: LoginCredentials },
  string
>;

export type UserLogoutMessage = WSBaseMessage<
  'USER_LOGOUT',
  {user: LoginCredentials},
  string
>

export type UserExternalLogoutMessage = WSBaseMessage<
  'USER_EXTERNAL_LOGOUT',
  { user: AuthUser },
  null
>;

export type ErrorMessage = WSBaseMessage<
  'ERROR',
  ErrorPayload,
  string
>;

export interface UserActivePayload {
  users: AuthUser[];
}

export type UserActiveRequest = WSBaseMessage<'USER_ACTIVE', null, string>;

export type UserActiveMessage = WSBaseMessage<'USER_ACTIVE', UserActivePayload, string>;

export type WSOutboundMessage =
  | UserLoginRequest
  | UserLogoutRequest
  | UserActiveRequest;

export type WSInboundMessage =
  | UserLoginMessage
  | UserExternalLoginMessage
  | UserLogoutMessage
  | UserExternalLogoutMessage
  | ErrorMessage
  | UserActiveMessage;

export type WSMessage =
  | WSInboundMessage
  | WSOutboundMessage;