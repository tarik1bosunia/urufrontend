'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/lib/redux/hooks/reduxHooks';
import { setCredentials, setAuthLoaded, loadState } from '@/lib/redux/features/authSlice';

export default function AuthInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const stored = loadState();
    if (stored.accessToken && stored.refreshToken) {
      dispatch(
        setCredentials({
          accessToken: stored.accessToken,
          refreshToken: stored.refreshToken,
        })
      );
    }
    dispatch(setAuthLoaded());
  }, [dispatch]);

  return null; // nothing to render
}
