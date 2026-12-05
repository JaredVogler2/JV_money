export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { readAppConfig } = await import('./server/env');
    readAppConfig();
  }
}
