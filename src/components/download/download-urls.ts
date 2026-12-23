export const STABLE_DOWNLOAD_BASE_URL = 'https://downloads.zen-browser.app/release'
export const TWILIGHT_DOWNLOAD_BASE_URL =
  'https://github.com/zen-browser/desktop/releases/download/twilight-1'

export function getStableDownloadUrl(version: string, file: string) {
  return `${STABLE_DOWNLOAD_BASE_URL}/${version}/${file}`
}

export function getTwilightDownloadUrl(stableUrl: string) {
  if (!stableUrl.startsWith(`${STABLE_DOWNLOAD_BASE_URL}/`)) {
    return null
  }
  return `${TWILIGHT_DOWNLOAD_BASE_URL}/${stableUrl.slice(stableUrl.lastIndexOf('/') + 1)}`
}
