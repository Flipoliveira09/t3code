// The desktop main process caches the token and replaces it before it expires, so ask every time.
export async function readDesktopPrimaryBearerToken(): Promise<string | null> {
  const bridge = typeof window === "undefined" ? undefined : window.desktopBridge;
  return bridge ? bridge.getLocalEnvironmentBearerToken() : null;
}

/** Has the desktop app sign in again when the server no longer accepts its token. */
export async function replaceDesktopPrimaryBearerToken(): Promise<boolean> {
  const rejectedToken = await readDesktopPrimaryBearerToken();
  if (!rejectedToken) return false;
  await window.desktopBridge?.getLocalEnvironmentBearerToken(rejectedToken);
  return true;
}
