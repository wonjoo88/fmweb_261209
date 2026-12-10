

export interface LoginRequest{
  email: string,
  password: string,
}

export interface LoginResponse{
    email: string,
    name: string,
    auth: string,
    accessToken: string,
    refreshToken: string,
    tmzn: number,
    utc: number,
    webClientIds: string,
}



