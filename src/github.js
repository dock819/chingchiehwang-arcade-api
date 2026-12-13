const HEADERS = {
  Accept: 'application/json',
  'User-Agent': 'arcade-api'
};

export async function exchangeCode(code, redirectUri) {
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { ...HEADERS, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code: code,
      redirect_uri: redirectUri
    })
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token || null;
}

export async function fetchGithubProfile(accessToken) {
  const headers = { ...HEADERS, Authorization: 'Bearer ' + accessToken };

  const userRes = await fetch('https://api.github.com/user', { headers: headers });
  if (!userRes.ok) return null;
  const user = await userRes.json();

  const emailRes = await fetch('https://api.github.com/user/emails', { headers: headers });
  let email = null;
  if (emailRes.ok) {
    const emails = await emailRes.json();
    const primary = emails.find((e) => e.primary && e.verified) || emails.find((e) => e.verified);
    if (primary) email = primary.email.toLowerCase();
  }

  return { id: String(user.id), email: email };
}
