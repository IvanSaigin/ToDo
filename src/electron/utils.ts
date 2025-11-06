export function isDev(): boolean {
  return process.env.TYPE_DEV === 'development';
}
