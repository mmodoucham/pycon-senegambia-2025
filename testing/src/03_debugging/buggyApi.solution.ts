// Fixed version of buggyApi.ts for after the debugging exercise.

type User = {
  id: number;
  name: string;
  email?: string;
};

const fakeDb: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie", email: "charlie@example.com" }
];

function randomDelay() {
  return new Promise((resolve) => setTimeout(resolve, Math.random() * 200));
}

export async function fetchUserById(id: number): Promise<User> {
  await randomDelay();

  const user = fakeDb.find((u) => u.id === id);
  if (!user) {
    throw new Error(`User with id ${id} not found`);
  }
  return user;
}

export async function getUserDisplayName(id: number): Promise<string> {
  const user = await fetchUserById(id);

  if (!user.email) {
    return user.name;
  }

  return `${user.name} <${user.email.toLowerCase()}>`;
}
