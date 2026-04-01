import { requestJson } from '@/lib/api/client';

export interface AdminAnalyticsResponse {
	stats: {
		totalUsers: number;
		totalOrders: number;
		totalProducts: number;
		totalRevenue: number;
	};
	recentOrders: Array<{
		id: string;
		totalPrice: number;
		status: string;
		user: { name: string; email: string };
	}>;
	topProducts: Array<{
		product: {
			id: string;
			name: string;
			price: number;
		} | null;
		sold: number;
	}>;
}

export const getAdminAnalytics = () =>
	requestJson<AdminAnalyticsResponse>('/api/analytics');
