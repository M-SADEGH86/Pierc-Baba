export enum AuthMessage {
  InValidPhone = "شماره تماس وارد شده نامعتبر است",
  NameMinLength = "نام باید حداقل ۳ کاراکتر باشد",
  PasswordMinLength = "رمز عبور باید حداقل ۶ کاراکتر باشد",
  NameMaxLength = "نام باید حداکثر ۲۵ کاراکتر باشد",
  PhoneAlreadyExists = "شماره تماس وارد شده قبلاً ثبت شده است",
  RegisteredSuccessfully = "کاربر با موفقیت ثبت نام شد",
  UserNotFound = "کاربری با این شماره تلفن یافت نشد",
  InCorrectPass = "پسورد نادرست است",
  LoginSuccessfully = "با موفقیت وارد حساب کاربری خود شدید",
  LoginRequired = "ابتدا وارد حساب کاربری خود شوید",
  LogoutSuccessfully = "با موفقیت از حساب خود خارج شدید",
  Forbidden = "سطح دسترسی لازم برای این بخش را ندارید",
}