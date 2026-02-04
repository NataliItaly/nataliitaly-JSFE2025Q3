export type WSMessageType =
  | 'USER_LOGIN'
  | 'USER_EXTERNAL_LOGIN'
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

export type ErrorMessage = WSBaseMessage<
  'ERROR',
  ErrorPayload,
  string
>;

export type WSMessage =
  | UserLoginRequest
  | UserExternalLoginMessage
  | ErrorMessage;

export type WSOutboundMessage =
  | UserLoginRequest;

export type WSInboundMessage =
  | UserExternalLoginMessage
  | ErrorMessage;