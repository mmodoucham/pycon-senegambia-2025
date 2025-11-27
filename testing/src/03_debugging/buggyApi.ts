// Simulated async API layer with subtle bugs for debugging exercises.

type User = {
  id: number;
  name: string;
  email?: string;
};

const fakeDb: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob" }, // no email
  { id: 3, name: "Charlie", email: "charlie@example.com" }
];

function randomDelay() {
  return new Promise((resolve) => setTimeout(resolve, Math.random() * 200));
}

export async function fetchUserById(id: number): Promise<User> {
  await randomDelay();

  // Bug 1: using == instead of === can hide type issues.
  const user = fakeDb.find((u) => u.id == id);

  // Bug 2: returning a fallback user instead of error.
  if (!user) {
    return { id: 0, name: "Unknown" };
  }

  return user;
}

export async function getUserDisplayName(id: number): Promise<string> {
  const user = await fetchUserById(id);

  // Bug 3: assumes email always exists.
  return `${user.name} <${user.email!.toLowerCase()}>`;
}
