import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to the User CRUD App</h1>
      <p>Click the link below to view the assignment:</p>
      <Link href="/users" style={{ fontSize: '1.2rem', color: 'blue', textDecoration: 'underline' }}>
        Go to User List
      </Link>
    </main>
  );
}