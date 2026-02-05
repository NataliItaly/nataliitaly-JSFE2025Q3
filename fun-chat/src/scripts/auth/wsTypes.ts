export type WSMessageType =
  | 'USER_LOGIN'
  | 'USER_EXTERNAL_LOGIN'
  | 'USER_LOGOUT'
  | 'USER_EXTERNAL_LOGOUT'
  | 'ERROR';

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

export type WSOutboundMessage =
  | UserLoginRequest
  | UserLogoutRequest;

export type WSInboundMessage =
  | UserLoginMessage
  | UserExternalLoginMessage
  | UserExternalLogoutMessage
  | ErrorMessage;

export type WSMessage =
  | WSInboundMessage
  | WSOutboundMessage;