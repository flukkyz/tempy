export {
  Password,
  PasswordConfirmation,
  Email,
  Login,
  ChangePassword,
  Authentication,
  Me,
  Otp,
  OtpExpire,
  Verify,
};

declare global {
  interface Password {
    password: string;
  }
  interface PasswordConfirmation extends Password {
    passwordConfirmation: string;
  }
  interface Email {
    email: string;
  }
  interface Login extends Password {
    username: string;
  }

  interface Otp {
    otp: string;
  }
  interface OtpExpire {
    otp_expire_at: string;
    reference_otp: string;
  }

  interface Verify extends Otp, Token {}

  interface ChangePassword extends PasswordConfirmation {
    old_password: string;
  }
  interface Authentication {
    access_token?: string;
    refresh_token?: string;
  }

  interface Me extends Email, FullName {
    phone: string;
    user_type: UserType;
    role: Role;
    sub_email: string;
    department_id: number;
    department: string;
    permissions?: Permission[];
  }
}
