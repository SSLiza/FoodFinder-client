"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Loading } from "@/components/common/Loading";
import { fetchUsersApi, updateUserRoleApi, deleteUserApi } from "@/services/admin.service";
import { User, Role } from "@/types";

export default function AdminOwnersPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [owners, setOwners] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [promoting, setPromoting] = useState<boolean>(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchUsersApi();
      setAllUsers(data);
      setOwners(data.filter((u) => u.role === "OWNER"));
    } catch {
      setOwners([]);
    } finally {
      setLoading(false);
    }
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
          setAllUsers(data);
          setOwners(data.filter((u) => u.role === "OWNER"));
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setOwners([]);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, router]);

  const handlePromoteToOwner = async () => {
    if (!selectedUserId) return;
    setPromoting(true);
    try {
      await updateUserRoleApi(selectedUserId, "OWNER" as Role);
      setSelectedUserId("");
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to promote user to OWNER.";
      alert(message);
    } finally {
      setPromoting(false);
    }
  };

  const handleDeleteOwner = async (id: string) => {
    if (!window.confirm("Are you sure you want to soft delete this owner account?")) return;
    try {
      await deleteUserApi(id);
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete owner.";
      alert(message);
    }
  };

  if (!isAuthenticated || !user || user.role !== "ADMIN") {
    return null;
  }

  const normalUsers = allUsers.filter((u) => u.role === "USER");

  return (
    <div className="space-y-8 py-4">
      <AdminHeader />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Restaurant Owners ({owners.length})
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Manage owner permissions, promote users to OWNER, or soft delete owner accounts
          </p>
        </div>
      </div>

      {/* PROMOTE USER TO OWNER FORM */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Promote User to Restaurant Owner
        </h3>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="w-full sm:flex-1 p-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-sm text-gray-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
          >
            <option value="">-- Select a User to Promote --</option>
            {normalUsers.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>

          <button
            onClick={handlePromoteToOwner}
            disabled={!selectedUserId || promoting}
            className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all disabled:opacity-50"
          >
            {promoting ? "Promoting..." : "Promote to OWNER"}
          </button>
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
                  <th className="py-3.5 px-6">Owner</th>
                  <th className="py-3.5 px-6">Email</th>
                  <th className="py-3.5 px-6">Role</th>
                  <th className="py-3.5 px-6">Created Date</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-sm">
                {owners.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      No restaurant owners registered yet.
                    </td>
                  </tr>
                ) : (
                  owners.map((o) => (
                    <tr key={o.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 dark:text-white flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-black flex items-center justify-center text-xs shadow-sm">
                          {o.name.charAt(0).toUpperCase()}
                        </div>
                        {o.name}
                      </td>
                      <td className="py-4 px-6 text-gray-600 dark:text-zinc-300">{o.email}</td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                          {o.role}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-xs text-gray-500">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDeleteOwner(o.id)}
                          className="px-3 py-1.5 bg-red-50 dark:bg-red-950/40 hover:bg-red-500 hover:text-white text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl transition-all"
                        >
                          Soft Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
