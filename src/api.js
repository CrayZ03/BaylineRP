import { fetchAuthSession } from 'aws-amplify/auth';

const API_URL = 'https://4lfotbxawb.execute-api.us-east-2.amazonaws.com/prod';

async function apiRequest(path, options = {}) {
  const session = await fetchAuthSession();
  const token = session.tokens?.idToken?.toString();

  if (!token) {
    throw new Error('You must be signed in.');
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API request failed.');
  }

  return data;
}

export async function getMyMemberProfile() {
  return apiRequest('/members');
}

export async function registerMember() {
  return apiRequest('/members', {
    method: 'POST',
  });
}

export async function getAdminMembers() {
  return apiRequest('/admin/members');
}

export async function updateAdminMember(targetUserId, changes) {
  return apiRequest('/admin/members', {
    method: 'PATCH',
    body: JSON.stringify({
      targetUserId,
      ...changes
    })
  });
}