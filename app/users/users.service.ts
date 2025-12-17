import { unstable_cache } from 'next/cache';

const getCachedUsers = unstable_cache(async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}, ['users']);

export async function getUsers(search: string) {
  const users = await getCachedUsers();

  return users.filter((user: any) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );
}
