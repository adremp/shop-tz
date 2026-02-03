import axios from 'axios';

export function getErrorMessage(error: unknown, fallback = 'Something went wrong. Try again.') {
  if (axios.isAxiosError(error)) {
    const apiMessage =
      typeof error.response?.data?.message === 'string'
        ? error.response?.data?.message
        : null;
    return apiMessage ?? error.message ?? fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}
