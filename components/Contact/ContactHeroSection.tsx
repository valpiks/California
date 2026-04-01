const ContactHeroSection = () => {
	return (
		<section
			className='py-16 md:py-20 px-4'
			style={{ background: 'var(--hero-gradient)' }}
		>
			<div className='container mx-auto text-center space-y-4'>
				<h1 className='text-3xl md:text-4xl lg:text-5xl font-bold'>
					Связаться с нами
				</h1>
				<p className='text-muted-foreground font-medium text-sm md:text-base max-w-2xl mx-auto'>
					У вас есть вопросы или нужна помощь? Мы всегда готовы помочь! Напишите
					нам, и мы ответим в ближайшее время.
				</p>
			</div>
		</section>
	);
};

export default ContactHeroSection;
