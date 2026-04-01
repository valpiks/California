import {
	IconCar,
	IconCircleArrowRight,
	IconCreditCard,
	IconMessage,
	IconShield,
	IconStar,
} from '@tabler/icons-react';
import InfoCard from './InfoCard';

const infoCardsArray = [
	{
		icon: <IconCar className='w-10 h-10 text-primary' />,
		title: 'Быстрая доставка',
		description: 'Бесплатная доставка по всей России в течение 1-3 дней',
	},
	{
		icon: <IconShield className='w-10 h-10 text-primary' />,
		title: 'Гарантия качества',
		description: 'Официальная гарантия на все товары до 2 лет',
	},
	{
		icon: <IconMessage className='w-10 h-10 text-primary' />,
		title: 'Поддержка 24/7',
		description: 'Наша команда всегда готова помочь с выбором и консультацией',
	},
	{
		icon: <IconCircleArrowRight className='w-10 h-10 text-primary' />,
		title: 'Легкий возврат',
		description: '30 дней на возврат товара без лишних вопросов',
	},
	{
		icon: <IconCreditCard className='w-10 h-10 text-primary' />,
		title: 'Удобная оплата',
		description: 'Оплата картой, наличными, рассрочка и кредит',
	},
	{
		icon: <IconStar className='w-10 h-10 text-primary' />,
		title: 'Только оригинал',
		description: 'Все товары от официальных поставщиков и производителей',
	},
];

const InfoCardsList = () => {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
			{infoCardsArray.map((item, i) => (
				<InfoCard key={i} {...item} />
			))}
		</div>
	);
};

export default InfoCardsList;
