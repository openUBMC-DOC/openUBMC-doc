function getCookie(key) {
  const name = `${encodeURIComponent(key)}=`;
  const decodedCookies = decodeURIComponent(document.cookie);
  const cookies = decodedCookies.split('; ');
  for (let cookie of cookies) {
    if (cookie.startsWith(name)) {
      return cookie.substring(name.length);
    }
  }

  return null;
}

console.log(1);
const e = getCookie('openUBMC-theme-appearance') || 'auto';
const a = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (!e || e === 'auto' ? a : e === 'dark') {
  document.documentElement.setAttribute('data-o-theme', 'dark');
}
