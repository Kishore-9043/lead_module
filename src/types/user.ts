export interface CreateUserDTO {
  name: string;
  email: string;
  department: string;
  phone: string;
  password: string;
  role_id: string;
}


export interface LoginUserDTO {
  id: string;
  email: string;
  role_id: string;
  name: string;
}

export interface ResetPasswordDTO {
  email: string;
  password: string;
}



