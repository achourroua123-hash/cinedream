// hooks/useAuth.js
import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { userAtom } from '../atoms/authAtoms';

export const useAuth = () => {
  const [user, setUser] = useAtom(userAtom);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || user) return;

    fetch('/api/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => {
        if (data?.user) setUser(data.user);
        else {
          setUser(null);
          localStorage.removeItem("token");
        }
      })
      .catch(() => {
        setUser(null);
        localStorage.removeItem("token");
      });
  }, [user]);

  return { user };
};
