import Image from 'next/image';

const imagesArr = [
	{
		img: 'https://i.pinimg.com/564x/54/1a/0b/541a0b85f8e4b0f5277726a4ac4311be.jpg',
		span: 'md:row-span-1',
	},
	{
		img: 'https://i.pinimg.com/564x/dc/22/6c/dc226c428b0a1df1d59d8edaf577c478.jpg',
		span: '',
	},
	{
		img: 'https://i.pinimg.com/736x/89/ed/c3/89edc3b034426dc7a64ac40bb44b27c3.jpg',
		span: '',
	},
	{
		img: 'https://i.pinimg.com/564x/6d/d0/5c/6dd05cd29948f3507b5fe69a7f75624a.jpg',
		span: '',
	},
];

const GallerySection = () => {
	return (
		<section className='relative'>
			<div className='container mx-auto py-12 md:py-16 px-4'>
				<div className='space-y-2'>
					<h1 className='font-display font-bold text-2xl md:text-3xl'>
						Открой для себя мир высоких технологий
					</h1>
					<p className='text-sm md:text-base text-foreground/70'>
						Лучшие продукты, отобранные для вас
					</p>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[200px] mt-5'>
					{imagesArr.map((item, i) => (
						<div
							key={i}
							className={`rounded-xl overflow-hidden relative ${item.span}`}
						>
							<Image
								src={item.img}
								alt={`Image ${i + 1}`}
								fill
								className='object-cover hover:scale-105 transition-transform duration-700'
								sizes='(max-width: 768px) 50vw, 25vw'
								loading={i < 4 ? 'eager' : 'lazy'}
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default GallerySection;
