const SENSITIVE_KEY_PARTS = [
  'password',
  'token',
  'secret',
  'authorization',
  'cookie',
  'bvn',
  'nin',
];

export function redactSensitiveValues<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveValues(item)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        SENSITIVE_KEY_PARTS.some((part) =>
          key.toLowerCase().includes(part),
        )
          ? '[REDACTED]'
          : redactSensitiveValues(item),
      ]),
    ) as T;
  }
  return value;
}
