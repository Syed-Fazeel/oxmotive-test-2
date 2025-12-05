module.exports.THEME = ["light", "dark"]
module.exports.ROLES = ["user", "rep", "owner"]
module.exports.STATUSES = ["active", "inactive"]
module.exports.ORG_ROLES = ["advisor", "manager", "admin"]
module.exports.COLORS = ["black", "white", "silver", "blue"]
module.exports.USER_STATUSES = ["pending", "active", "inactive"]

/**
 * @description
 * 1. owner: can do everything in the whole system
 * 2. rep: can do everything in the whole system except for managing users
 * 3. admin: can do everything in it's organizations
 * 4. manager: can do everything in it's organizations except for managing users
 * 5. advisor: can only use app
 */

module.exports.JOB_STATUSES = [
  "checked_in",
  "in_progress",
  // "pending_payment",
  "completed",
  "delivered",
  //  "cancelled",
]
/**
 * @description
 * 1. checked_in: job is checked in
 * 2. in_progress: job is in progress
 * 3. pending_payment: job is done but pending payment & delivery
 * 4. delivered: job is completed and delivered but pending payment
 * 5. completed: job is completed and payment is received and job is delivered
 * 6. cancelled: job is cancelled
 */

module.exports.PAYMENT_TYPES = [
  "cash",
  "credit_card",
  "check",
  "finance",
  "other",
]

module.exports.PERMISSIONS = {
  user: [
    "profile",
    "services",
    "organizations",
    "jobs",
    "notifications",
    "upload",
  ],
  admin: [
    "profile",
    "services",
    "jobs",
    "notifications",
    "users",
    "organizations",
  ],
  superadmin: [
    "profile",
    "services",
    "jobs",
    "notifications",
    "users",
    "organizations",
  ],
}
