import React from 'react';

interface InfoCardProps {
	icon: React.ReactNode;
	title: string;
	description: string;
}

const InfoCard = ({ icon, description, title }: InfoCardProps) => {
	return (
		<div className='flex flex-col gap-2 items-center text-center border border-border rounded-lg p-4 md:p-6 lg:p-8 cursor-pointer hover:shadow-md bg-card'>
			{icon}
			<h4 className='font-bold text-sm md:text-base'>{title}</h4>
			<p className='text-muted-foreground text-xs md:text-sm'>{description}</p>
		</div>
	);
};

export default InfoCard;
