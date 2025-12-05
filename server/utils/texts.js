module.exports.errors = {
  error: "There was an error!",
  notAuthorized: "Not authorized",

  idRequired: "Id is required",
  idLength: "Id length must be 24 characters",

  typeArray: "Type must be an array",
  typeObject: "Type must be an object",
  typeString: "Value must be a string",
  typeNumber: "Value must be a number",
  typeBoolean: "Value must be a boolean",

  notFound: "Resource not found",

  noFranchise: "Your account has been disabled! Kindly contact support!",
  noOrganization: "Your account has been disabled! Kindly contact support!",
  accountFound:
    "This email is already in use. Please use a different email or try logging in.",
  accountInactive: "Your account is not active! Kindly contact support!",
  accountNotFound: "Account not found. Please sign up before logging in.",
  accountNotFoundResetPassword:
    "Account not found. Please verify that you have entered a correct email.",
  userAlreadyExistsInLocation: "User already exists in this location",

  tokenInvalid: "Invalid token",
  tokenRequired: "Token is required",
  tokenInvalidReset: "Reset code is incorrect",
  tokenNotFound: "Unauthorized access: Token not found",

  refreshTokenRequired: "Refresh token is required",

  roleInvalid: "Role is invalid",
  roleRequired: "Role is required",

  userIdRequired: "User id is required",
  userIdLength: "User id length must be 24 characters",
  userNotFound: "User not found. Please check your email and password",

  organizationNameExists: "Organization name already exists",
  organizationNotFound: "Organization not found",
  organizationIdRequired: "Organization id is required",
  organizationIdLength: "Organization id length must be 24 characters",

  franchiseNotFound: "Franchise not found",
  franchiseIdRequired: "Franchise id is required",
  franchiseIdLength: "Franchise id length must be 24 characters",

  emailRequired: "Email is required",
  emailInvalid: "Please enter a valid email",

  passwordRequired: "Password is required",
  passwordOldRequired: "Old password is required",
  passwordMin: "Password must have at least 8 characters",
  passwordSame: "Old password and new password cannot be the same.",
  passwordDoNotMatch: "Please enter the same password for both fields",
  passwordInvalid: "Incorrect password. Please use the correct password.",
  passwordCombination:
    "Password must contain at least one special character and one number",

  ipRequired: "IP is required",
  keyRequired: "Key is required",
  imageRequired: "Image is required",
  bucketRequired: "Bucket is required",
  fcmRequired: "Fcm token is required",
  alreadyVerified: "Email already verified",
  lastNameRequired: "Last name is required",
  invalidInvite: "Invalid OR expired invite",
  firstNameRequired: "First name is required",
  eighteenYearsOld: "You must be 18 years old or above",
  alreadyInvited: "The user have already been invited to this organization",

  sendMessagesRequired: "Send messages is required",
  statusRequired: "Status is required",
  invalidStatus: "Status must be active or inactive",
  invalidInterval: "Interval must be day, week, month or year",

  themeRequired: "Theme is required",
  themeInvalid: "Theme must be light or dark",

  nameRequired: "Name is required",

  parentIdRequired: "Parent id is required",
  parentIdLength: "Parent id length must be 24 characters",

  servicesRequired: "Services are required",
  serviceIdRequired: "Service id is required",
  servicesMin: "Must have at least 1 service",
  serviceIdLength: "Service id length must be 24 characters",
  serviceCannotBeDeleted: "Service cannot be deleted",

  vehicleIdRequired: "Vehicle id is required",
  vehicleIdLength: "Vehicle id length must be 24 characters",

  customerIdRequired: "Customer id is required",
  customerIdLength: "Customer id length must be 24 characters",
  customerAlreadyExists: "Customer already exists with this email",

  jobNotFound: "Job not found",
  jobIdRequired: "Job id is required",
  jobIdLength: "Job id length must be 24 characters",

  signKeyRequired: "Sign key is required",
  signBucketRequired: "Sign bucket is required",

  fileTypeRequired: "File type is required",
  fileTypeInvalid: "File type must be image or video",

  mimeTypeRequired: "Mime type is required",
  videoMimeTypeInvalid: "Mime type must be video/mp4",
  imageMimeTypeInvalid: "Mime type must be image/png, image/jpg, or image/jpeg",

  imagesRequired: "Images are required",
  imageKeyRequired: "Image key is required",
  imagesMin: "Images must have at least 1 image",
  imagesMax: "Images must have at most 5 images",
  imageBucketRequired: "Image bucket is required",

  videosRequired: "Videos are required",
  videoKeyRequired: "Video key is required",
  videosMax: "Videos must have at most 3 videos",
  videoBucketRequired: "Video bucket is required",

  vehicleRequired: "Vehicle information is required",
  vehicleVinNumberImageRequired: "Vin number image is required",
  vehicleVinNumberRequired: "Vehicle vin number is required",
  vehicleLicenseNumberRequired: "Vehicle license number is required",
  vehicleLicenseNumberImageRequired: "License number image is required",
  vehicleMakeRequired: "Vehicle make is required",
  vehicleModelRequired: "Vehicle model is required",
  vehicleYearRequired: "Vehicle year is required",
  vehicleColorRequired: "Vehicle color is required",

  createdAtRequired: "Job create date is required",
  estimatedCompletionDateInvalid: "Estimated completion date is invalid",
  estimatedCompletionDateRequired: "Estimated completion date is required",

  paymentTypeRequired: "Payment type is required",
  paymentAmountRequired: "Payment amount is required",
  invalidPaymentType:
    "Payment type must be cash, credit_cart, check, finance or other",

  invalidJobStatus:
    "Status must be checked_in, in_progress, pending_payment, delivered, completed or cancelled",

  textRequired: "Text is required",
  reviewMessageRequired: "Review message is required",
  jobInvoiceNoteRequired: "Job invoice note is required",
  feedbackMessageRequired: "Feedback message is required",
  promotionalMessageRequired: "Promotional message is required",
}

module.exports.texts = {
  jobs: "Jobs",
  users: "Users",
  profile: "Profile",
  success: "Success",
  invites: "Invites",
  vehicles: "Vehicles",
  services: "Services",
  customers: "Customers",
  analytics: "Analytics",
  categories: "Categories",
  franchises: "Franchises",
  organizations: "Organizations",
  notifications: "Notifications",

  fetchProfile: "Profile",
  updateTheme: "Updated theme",
  profileUpdated: "Profile updated",
  userDeactivated: "User deactivated",
  updateFcmToken: "Updated fcm token",
  passwordUpdated: "Password updated",

  jobAnalytics: "Job analytics",
  servicesAnalytics: "Services analytics",
  customersAnalytics: "Customers analytics",
  jobStatusAnalytics: "Job status analytics",
  customerJobsAnalytics: "Customer jobs analytics",

  passwordSuccess: "Password updated",
  loginSuccess: "Logged in successfully",
  emailVerified: "Email successfully verified",
  userCreated: "Congratulations! Your account has been created.",
  passwordResetSent: "Password reset code is sent to your email",
  passwordResetEmail: "Kindly check your email to reset your password",
  emailVerificationSent: "Kindly check your email for verification link",
  passwordResetSuccess:
    "Password update is successful! Please use your new passsword to login",
}
