'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface User {
	id: number;
	name: string;
	email: string;
	role?: 'ADMIN' | 'USER';
}

interface AuthContextType {
	user: User | null;
	isAuthenticated: boolean;
	isLoading: boolean;
	setUser: (user: User | null) => void;
	setIsAuthenticated: (value: boolean) => void;
	logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const router = useRouter();
	const pathname = usePathname();
	const [user, setUser] = useState<User | null>(null);
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchUser = async () => {
			try {
				const response = await fetch('/api/auth/me');
				if (response.ok) {
					const data = await response.json();
					if (data.user) {
						setUser(data.user);
						setIsAuthenticated(true);
						setIsLoading(false);
						return;
					}
				}
				setUser(null);
				setIsAuthenticated(false);
			} catch {
				setUser(null);
				setIsAuthenticated(false);
			} finally {
				setIsLoading(false);
			}
		};

		void fetchUser();
	}, []);

	useEffect(() => {
		if (isLoading || !isAuthenticated || !user) {
			return;
		}

		if (pathname === '/login' || pathname === '/register') {
			const nextPath =
				typeof window === 'undefined'
					? null
					: new URLSearchParams(window.location.search).get('next');
			const safeNextPath =
				nextPath && nextPath.startsWith('/') ? nextPath : null;
			router.replace(
				user.role === 'ADMIN'
					? '/admin/dashboard'
					: safeNextPath || '/profile',
			);
		}
	}, [isAuthenticated, isLoading, pathname, router, user]);

	const logout = async () => {
		try {
			await fetch('/api/auth/logout', { method: 'POST' });
		} finally {
			setUser(null);
			setIsAuthenticated(false);
			router.push('/login');
			router.refresh();
		}
	};

	const value = {
		user,
		isAuthenticated,
		isLoading,
		setUser,
		setIsAuthenticated,
		logout,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error('useAuth must be used inside AuthProvider');
	}
	return context;
};
