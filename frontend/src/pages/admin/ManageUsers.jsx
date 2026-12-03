import React, { useEffect, useState, useMemo } from 'react';
import api from '../../utils/api';
import AdminHeader from './AdminHeader';
import '../user/Dashboard.css';
import '../user/Tables.css';
import './Admin.css';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', role: '' });
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const fetchUsers = () => {
    api.get('/users')
      .then((res) => setUsers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => fetchUsers(), []);

  const handleEdit = (u) => {
    setEditing(u._id);
    setEditForm({ name: u.name, role: u.role });
  };

  const handleSave = () => {
    api.put(`/users/${editing}`, editForm)
      .then(() => {
        setEditing(null);
        fetchUsers();
      })
      .catch((err) => alert(err.response?.data?.message || 'Update failed'));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this user?')) return;
    api.delete(`/users/${id}`)
      .then(() => fetchUsers())
      .catch((err) => alert(err.response?.data?.message || 'Delete failed'));
  };

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === 'all' || u.role === roleFilter;
      const matchesQ =
        !q ||
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q);
      return matchesRole && matchesQ;
    });
  }, [users, search, roleFilter]);

  return (
    <div className="portal-page">
      <div className="portal-container">
        <AdminHeader
          title="Manage Users"
          subtitle="Search members, edit profiles or roles, and manage access"
        />

        <div className="admin-toolbar">
          <div className="admin-search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search users"
            />
          </div>

          <div className="admin-filter-pills">
            {['all', 'user', 'admin'].map((r) => (
              <button
                key={r}
                type="button"
                className={`admin-pill-btn ${roleFilter === r ? 'is-active' : ''}`}
                onClick={() => setRoleFilter(r)}
              >
                {r === 'all' ? `All (${users.length})` : `${r.toUpperCase()}`}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loader" />
        ) : filteredUsers.length === 0 ? (
          <div className="table-empty-card">
            <h3>No users found</h3>
            <p>Try clearing your search filter.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u._id}>
                    <td className="table-strong">
                      {editing === u._id ? (
                        <input
                          value={editForm.name}
                          onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                          className="inline-control"
                        />
                      ) : (
                        u.name
                      )}
                    </td>
                    <td>{u.email}</td>
                    <td>
                      {editing === u._id ? (
                        <select
                          className="inline-control"
                          value={editForm.role}
                          onChange={(e) => setEditForm((f) => ({ ...f, role: e.target.value }))}
                        >
                          <option value="user">user</option>
                          <option value="admin">admin</option>
                        </select>
                      ) : (
                        <span className={`badge ${u.role === 'admin' ? 'badge-success' : 'badge-muted'}`}>
                          {u.role}
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="table-actions">
                        {editing === u._id ? (
                          <>
                            <button type="button" className="admin-btn-sm admin-btn-sm--primary" onClick={handleSave}>
                              Save
                            </button>
                            <button type="button" className="admin-btn-sm" onClick={() => setEditing(null)}>
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button type="button" className="admin-btn-sm" onClick={() => handleEdit(u)}>
                              Edit
                            </button>
                            {u.role !== 'admin' && (
                              <button
                                type="button"
                                className="admin-btn-sm admin-btn-sm--danger"
                                onClick={() => handleDelete(u._id)}
                              >
                                Delete
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
