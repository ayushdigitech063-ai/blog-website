import { useState } from 'react';

const INITIAL_USERS = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@blogsphere.com', role: 'author' },
  { id: 2, name: 'Priya Verma', email: 'priya@blogsphere.com', role: 'editor' },
  { id: 3, name: 'Rohan Mehta', email: 'rohan@blogsphere.com', role: 'author' },
];

export default function AssignEditors() {
  const [users, setUsers] = useState(INITIAL_USERS);

  const handleRoleChange = (id, newRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    );
  };

  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-[length:var(--text-section)] font-bold text-navy">
          Assign Editors
        </h2>
        <p className="mt-1 text-[length:var(--text-small)] text-muted">
          Admin can assign or unassign the Editor role to users.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
          <thead>
            <tr className="border-b border-border bg-background text-navy">
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Current Role</th>
              <th className="px-4 py-3 font-semibold">Assign Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-background/60">
                <td className="px-4 py-3 font-semibold text-navy">{user.name}</td>
                <td className="px-4 py-3 text-muted">{user.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-medium capitalize ${
                      user.role === 'editor'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-background text-muted'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="rounded-lg border border-border bg-white px-3 py-1.5 text-[length:var(--text-small)] text-navy focus:border-primary focus:outline-none"
                  >
                    <option value="author">Author</option>
                    <option value="editor">Editor</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
