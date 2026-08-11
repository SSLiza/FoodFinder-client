"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Loading } from "@/components/common/Loading";
import { fetchUsersApi, updateUserRoleApi, deleteUserApi } from "@/services/admin.service";
import { User, Role } from "@/types";

export default function AdminUsersPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadUsers = () => {
    setLoading(true);
    fetchUsersApi()
      .then((data) => setUsers(data))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "ADMIN") {
      router.push("/login");
      return;
    }
    let isMounted = true;
    fetchUsersApi()
      .then((data) => {
        if (isMounted) {
          setUsers(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setUsers([]);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, router]);

  const handleRoleChange = async (targetUserId: string, newRole: Role) => {
    try {
      await updateUserRoleApi(targetUserId, newRole);
      loadUsers();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update role.";
      alert(message);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm("Are you sure you want to soft delete this user?")) return;
    try {
      await deleteUserApi(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete user.";
      alert(message);
    }
  };

  if (!isAuthenticated || !user || user.role !== "ADMIN") {
    return null;
  }

  return (
    <div className="space-y-8 py-4">
      <AdminHeader />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            User Management ({users.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            View platform user accounts, promote USER &rarr; OWNER / ADMIN, and soft delete accounts
          </p>
        </div>
      </div>

      {loading ? (
        <Loading type="spinner" />
      ) : (
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-800/60 border-b border-gray-100 dark:border-zinc-800 text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                  <th className="py-3.5 px-6">User</th>
                  <th className="py-3.5 px-6">Email</th>
                  <th className="py-3.5 px-6">Role Permission</th>
                  <th className="py-3.5 px-6">Joined Date</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-sm">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                    <td className="py-4 px-6 font-bold text-gray-900 dark:text-white flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-black flex items-center justify-center text-xs shadow-sm">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      {u.name}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-zinc-300">{u.email}</td>
                    <td className="py-4 px-6">
                      {u.id === user.id ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400">
                          {u.role} (Current Admin)
                        </span>
                      ) : (
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(u.id, e.target.value as Role)}
                          className="px-2.5 py-1 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-xs font-bold text-gray-900 dark:text-zinc-100 cursor-pointer"
                        >
                          <option value="USER">USER</option>
                          <option value="OWNER">OWNER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      )}
                    </td>
                    <td className="py-4 px-6 text-xs text-gray-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {u.id !== user.id && (
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="px-3 py-1.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-500 hover:text-white text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl transition-all"
                        >
                          Soft Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
