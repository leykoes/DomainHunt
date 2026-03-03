export interface ValidationResult {
  isValid: boolean;
  error?: string;
  errorParams?: Record<string, string>;
}

export function validateDomainName(name: string): ValidationResult {
  if (!name || name.trim() === '') {
    return { isValid: false, error: 'error.enterDomain' };
  }

  const trimmedName = name.trim().toLowerCase();

  if (trimmedName.length < 1) {
    return { isValid: false, error: 'error.minLength' };
  }

  if (trimmedName.length > 63) {
    return { isValid: false, error: 'error.maxLength' };
  }

  if (trimmedName.startsWith('-')) {
    return { isValid: false, error: 'error.startHyphen' };
  }

  if (trimmedName.endsWith('-')) {
    return { isValid: false, error: 'error.endHyphen' };
  }

  const validPattern = /^[a-z0-9-]+$/;
  if (!validPattern.test(trimmedName)) {
    const invalidChars = trimmedName.match(/[^a-z0-9-]/g);
    if (invalidChars) {
      const uniqueInvalid = [...new Set(invalidChars)].join(', ');
      return {
        isValid: false,
        error: 'error.invalidChars',
        errorParams: { chars: uniqueInvalid },
      };
    }
    return { isValid: false, error: 'error.onlyAlphanumeric' };
  }

  if (trimmedName.includes('--') && !trimmedName.startsWith('xn--')) {
    return { isValid: false, error: 'error.consecutiveHyphens' };
  }

  return { isValid: true };
}

export interface ParsedInput {
  name: string;
  tld?: string;
  isFullDomain: boolean;
}

export function parseInput(input: string): ParsedInput {
  const trimmed = input.trim().toLowerCase();

  if (trimmed.includes('.')) {
    const lastDotIndex = trimmed.lastIndexOf('.');
    const name = trimmed.substring(0, lastDotIndex);
    const tld = trimmed.substring(lastDotIndex + 1);

    return {
      name,
      tld: tld || undefined,
      isFullDomain: true,
    };
  }

  return {
    name: trimmed,
    isFullDomain: false,
  };
}
