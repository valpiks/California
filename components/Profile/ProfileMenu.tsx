import Link from 'next/link';
import { ReactNode } from 'react';

interface MenuItem {
	icon: ReactNode;
	title: string;
	description: string;
	badge?: number;
	action: {
		type: 'link';
		href: string;
	};
}

interface ProfileMenuProps {
	items: MenuItem[];
}

const ProfileMenu = ({ items }: ProfileMenuProps) => {
	return (
		<div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8'>
			{items.map((item, index) => {
				const content = (
					<div className='flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-card rounded-xl p-4 md:p-6 lg:p-8 hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer'>
						<div className='p-3 md:p-4 rounded-lg bg-accent text-black flex-shrink-0'>
							{item.icon}
						</div>
						<div className='flex-1 min-w-0'>
							<div className='flex flex-col sm:flex-row sm:gap-3 items-start sm:items-center gap-2'>
								<h2 className='font-bold text-lg md:text-xl lg:text-2xl'>
									{item.title}
								</h2>
								{item.badge && (
									<div className='text-white rounded-full w-6 h-6 md:w-8 md:h-8 text-sm md:text-lg flex justify-center items-center bg-primary flex-shrink-0'>
										{item.badge}
									</div>
								)}
							</div>
							<p className='text-muted-foreground font-medium text-sm md:text-base'>
								{item.description}
							</p>
						</div>
					</div>
				);

				if (item.action?.type === 'link') {
					return <Link key={index} href={item.action.href}>{content}</Link>;
				}
			})}
		</div>
	);
};

export default ProfileMenu;
