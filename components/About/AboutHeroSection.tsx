const AboutHeroSection = () => {
	return (
		<section
			className='py-16 md:py-20 px-4'
			style={{ background: 'var(--hero-gradient)' }}
		>
			<div className='container mx-auto text-center space-y-4'>
				<h1 className='text-3xl md:text-4xl lg:text-5xl font-bold'>О нас</h1>
				<p className='text-muted-foreground font-medium text-sm md:text-base'>
					California —— ваш проводник в мир современных технологий
				</p>
			</div>
		</section>
	);
};

export default AboutHeroSection;
