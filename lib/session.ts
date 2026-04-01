import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

interface AuthSession {
	user: {
		userId: number;
		email: string;
		role: 'ADMIN' | 'USER';
	};
}

const getServerSession = async (): Promise<AuthSession | null> => {
	try {
		const token = (await cookies()).get('token')?.value;

		if (!token) {
			return null;
		}

		const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
			userId: number;
			email: string;
			role: 'ADMIN' | 'USER';
		};

		return {
			user: decoded,
		};
	} catch {
		return null;
	}
};

export default getServerSession;
