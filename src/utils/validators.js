export function validatePhone(phone) {
  const value = phone.trim();

  if (!value) {
    return "Phone number is required";
  }
  if (!value.startsWith("+")) {
    return "Include your country code, e.g. +234 or +254";
  }
  if (!/^\+\d{8,14}$/.test(value)) {
    return "Enter a valid phone number with 8-14 digits after the +";
  }
  return "";
}