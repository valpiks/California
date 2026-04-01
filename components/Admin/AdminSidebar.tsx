'use client';

import { IconLogout } from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { adminSections } from './adminSections';
import { isAdminSectionActive } from './adminUtils';

const AdminSidebar = () => {
	const router = useRouter();
	const pathname = usePathname();

	const handleLogout = async () => {
		try {
			const response = await fetch('/api/auth/logout', {
				method: 'POST',
			});

			if (response.ok) {
				router.push('/login');
			}
		} catch {}
	};

	return (
		<aside className='w-64 bg-card border-r border-border min-h-screen'>
			<div className='p-6 border-b border-border'>
				<Link href='/' className='font-bold text-primary text-xl'>
					CALIFORNIA
				</Link>
				<p className='text-muted-foreground text-sm mt-1'>Админ-панель</p>
			</div>

			<nav className='p-4'>
				<ul className='space-y-1'>
					{adminSections.map(item => {
						const isActive = isAdminSectionActive(pathname, item.href);

						return (
							<li key={item.id}>
								<Link
									href={item.href}
									className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all duration-200 ${
										isActive
											? 'bg-primary text-white shadow-md transform scale-[1.02]'
											: 'text-muted-foreground hover:bg-muted hover:text-foreground hover:shadow-sm'
									}`}
								>
									<div
										className={`p-1 rounded-md ${
											isActive ? 'bg-white/20' : 'bg-muted/50'
										}`}
									>
										{item.icon}
									</div>
									<div className='min-w-0'>
										<div className='font-medium'>{item.label}</div>
										<div
											className={`text-xs ${
												isActive
													? 'text-white/80'
													: 'text-muted-foreground'
											}`}
										>
											{item.description}
										</div>
									</div>
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			<div className='p-4 border-t border-border mt-auto space-y-2'>
				<Link
					href='/'
					className='flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors'
				>
					← Вернуться на сайт
				</Link>
				<button
					onClick={handleLogout}
					className='w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-500 hover:bg-red-100/20 dark:hover:bg-red-900/20 transition-colors text-left font-medium'
				>
					<IconLogout className='w-5 h-5' />
					Выход
				</button>
			</div>
		</aside>
	);
};

export default AdminSidebar;
