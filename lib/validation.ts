export function validateCredentials(username: string, password: string): string | null {
  if (!username || !password) {
    return 'Username and password are required.';
  }

  if (username.length < 3 || password.length < 3) {
    return 'Username and password must be at least 3 characters.';
  }

  return null;
}

export function validateField(value: string, label: string): string | null {
  if (!value.trim()) {
    return `${label} is required.`;
  }

  if (value.trim().length < 3) {
    return `${label} must be at least 3 characters.`;
  }

  return null;
}
