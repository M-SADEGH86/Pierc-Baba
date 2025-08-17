export interface RefreshTokenPayload {
  userId: string
  iat?: number
  exp?: number
}