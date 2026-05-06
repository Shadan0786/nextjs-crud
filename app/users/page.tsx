import Link from 'next/link';
import axiosInstance from '@/lib/axiosInstance';

interface User {
  id: number;
  name: string;
  email: string;
}

export default async function UsersPage() {
  const { data: users } = await axiosInstance.get<User[]>('/users');

  return (
    <main style={{ padding: '20px' }}>
      <h1>User List</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: '10px' }}>
            {user.name} ({user.email}) 
            <Link href={`/users/${user.id}`}>
              <button style={{ marginLeft: '10px' }}>View</button>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}