import {
	IconClock,
	IconLocation,
	IconMail,
	IconPhone,
} from '@tabler/icons-react';

const ContactInfoSection = () => {
	const contactInfo = [
		{
			icon: <IconMail className='w-6 h-6 text-primary' />,
			title: 'Email',
			value: 'hello@california.store',
			description: 'Ответим в течение 24 часов',
		},
		{
			icon: <IconPhone className='w-6 h-6 text-primary' />,
			title: 'Телефон',
			value: '+7 (800) 555-35-35',
			description: 'Пн-Вс: 9:00 - 21:00',
		},
		{
			icon: <IconLocation className='w-6 h-6 text-primary' />,
			title: 'Адрес',
			value: 'Москва, ул. Технологическая, 15',
			description: 'Офис и склад',
		},
		{
			icon: <IconClock className='w-6 h-6 text-primary' />,
			title: 'Режим работы',
			value: 'Пн-Вс: 9:00 - 21:00',
			description: 'Без выходных',
		},
	];

	return (
		<section className='bg-muted/30 py-12 md:py-16 px-4'>
			<div className='container mx-auto'>
				<div className='text-center mb-8'>
					<h2 className='text-2xl md:text-3xl font-bold mb-4'>
						Другие способы связи
					</h2>
					<p className='text-muted-foreground text-sm md:text-base'>
						Выберите удобный для вас способ связи
					</p>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
					{contactInfo.map((info, index) => (
						<div
							key={index}
							className='bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow'
						>
							<div className='flex justify-center mb-4'>{info.icon}</div>
							<h3 className='font-bold text-lg mb-2'>{info.title}</h3>
							<p className='text-primary font-medium mb-1'>{info.value}</p>
							<p className='text-muted-foreground text-sm'>
								{info.description}
							</p>
						</div>
					))}
				</div>

				<div className='mt-12 text-center'>
					<div className='bg-card border border-border rounded-xl p-6 max-w-2xl mx-auto'>
						<h3 className='font-bold text-xl mb-4'>Часто задаваемые вопросы</h3>
						<div className='space-y-4 text-left'>
							<div>
								<h4 className='font-semibold mb-1'>Как оформить заказ?</h4>
								<p className='text-muted-foreground text-sm'>
									Выберите товары в каталоге, добавьте в корзину и оформите
									заказ.
								</p>
							</div>
							<div>
								<h4 className='font-semibold mb-1'>Сроки доставки?</h4>
								<p className='text-muted-foreground text-sm'>
									Доставка по России занимает 1-3 дня, в зависимости от региона.
								</p>
							</div>
							<div>
								<h4 className='font-semibold mb-1'>Гарантия на товары?</h4>
								<p className='text-muted-foreground text-sm'>
									Все товары имеют официальную гарантию производителя до 2 лет.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ContactInfoSection;
