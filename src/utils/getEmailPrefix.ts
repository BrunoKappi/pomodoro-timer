export default function getEmailPrefix(email: string | null | undefined): string {
  if (!email || typeof email !== 'string') {
    return "User";
  }

  const [prefix, domain] = email.split("@");
  if (!prefix || !domain) {
    return email.charAt(0).toUpperCase() + email.slice(1);
  }

  return prefix.charAt(0).toUpperCase() + prefix.slice(1);
}
