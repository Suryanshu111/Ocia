
"use client";

import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './use-auth';
import { getUserRole as fetchUserRole, UserRole } from '@/lib/user-role';

interface UseRoleReturn {
    user: User | null;
    role: UserRole | null;
    loading: boolean;
    logout: () => Promise<void>;
}

export function useRole(): UseRoleReturn {
  const { user, loading: authLoading, logout } = useAuth();
  const [role, setRole] = useState<UserRole | null>(null);
  const [roleLoading, setRoleLoading] = useState(true);

  useEffect(() => {
    const checkRole = async (currentUser: User) => {
        setRoleLoading(true);
        try {
            const { role: userRole } = await fetchUserRole(currentUser.uid);
            setRole(userRole);
        } catch (error) {
            console.error("Error checking user role:", error);
            setRole(null);
        } finally {
            setRoleLoading(false);
        }
    };

    if (authLoading) {
      setRoleLoading(true);
    } else if (user) {
      checkRole(user);
    } else {
      setRole(null);
      setRoleLoading(false);
    }
  }, [user, authLoading]);

  return { user, role, loading: authLoading || roleLoading, logout };
}
