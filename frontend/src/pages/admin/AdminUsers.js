import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { Users, Trash2, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to delete user');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="loading-state">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="admin-users-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-heading font-bold text-5xl text-gray-800 mb-12" data-testid="users-title">
          Manage Users
        </h1>

        {users.length === 0 ? (
          <div className="text-center py-16" data-testid="no-users">
            <Users className="w-24 h-24 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No users found</p>
          </div>
        ) : (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="users-table">
                <thead className="bg-white/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Role</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300/30">
                  {users.map((user) => (
                    <tr key={user.id} data-testid={`user-row-${user.id}`}>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-800" data-testid="user-name">{user.name}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-700" data-testid="user-email">{user.email}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          {user.role === 'admin' && <Shield className="w-4 h-4 text-primary" />}
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              user.role === 'admin'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                            data-testid="user-role"
                          >
                            {user.role}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="p-2 rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition-colors"
                          data-testid="delete-user"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}