import {
	IconHeartHandshake,
	IconRocket,
	IconTrophy,
} from '@tabler/icons-react';

const aboutCards = [
	{
		icon: <IconTrophy className='text-primary w-12 h-12' />,
		title: 'Качество',
		description: 'Только оригинальная продукция от официальных поставщиков',
	},
	{
		icon: <IconHeartHandshake className='text-primary w-12 h-12' />,
		title: 'Доверие',
		description: 'Расширенная гарантия и честная цена на все товары',
	},
	{
		icon: <IconRocket className='text-primary w-12 h-12' />,
		title: 'Инновации',
		description: 'Последние технологии и тренды в мире гаджетов',
	},
];

const AdvantagesSection = () => {
	return (
		<section className='container mx-auto py-16 px-4'>
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
				{aboutCards.map((card, i) => (
					<div
						key={i}
						className='flex flex-col items-center text-center gap-2 bg-card p-6 md:p-10 border border-border rounded-xl cursor-pointer hover:shadow-lg duration-300'
					>
						{card.icon}
						<h3 className='font-bold text-xl md:text-2xl'>{card.title}</h3>
						<p className='text-muted-foreground text-base md:text-lg font-medium'>
							{card.description}
						</p>
					</div>
				))}
			</div>
		</section>
	);
};

export default AdvantagesSection;
