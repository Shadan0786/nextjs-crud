"use client";
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axiosInstance from '@/lib/axiosInstance';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  // 1. Fetch Single User
  useEffect(() => {
    axiosInstance.get(`/users/${id}`).then((res) => {
      setUser(res.data);
      setFormData({ name: res.data.name, email: res.data.email });
    });
  }, [id]);

  // 2. Update User (Optimistic)
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const previousUser = { ...user };
    // Optimistic Update: Change UI immediately
    setUser({ ...user, ...formData });
    setIsEditing(false);

    try {
      await axiosInstance.put(`/users/${id}`, formData);
      alert("Update successful (Simulated)");
    } catch (err) {
      alert("Update failed, rolling back.");
      setUser(previousUser); // Rollback on error
    }
  };

  // 3. Delete User (Optimistic)
  const handleDelete = async () => {
    if (!confirm("Are you sure?")) return;

    try {
      // We "optimistically" redirect before the server even responds
      router.push('/users');
      await axiosInstance.delete(`/users/${id}`);
      console.log("Deleted successfully");
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>User: {user.name}</h1>
      <p>Email: {user.email}</p>

      <button onClick={() => setIsEditing(!isEditing)}>
        {isEditing ? 'Cancel' : 'Update User'}
      </button>
      <button onClick={handleDelete} style={{ color: 'red', marginLeft: '10px' }}>
        Delete User
      </button>

      {isEditing && (
        <form onSubmit={handleUpdate} style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <div>
            <label>Name: </label>
            <input 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          <div>
            <label>Email: </label>
            <input 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>
          <button type="submit" style={{ marginTop: '10px' }}>Save Changes</button>
        </form>
      )}
    </div>
  );
}