import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';
import { PrismaClient } from './generated/prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });

const prisma = new PrismaClient({ adapter });

async function main() {
	const adminUser = await prisma.user.upsert({
		where: { email: 'admin@example.com' },
		update: {},
		create: {
			email: 'admin@example.com',
			name: 'Admin',
			password: '$2b$10$MXVkgn6DI6MPuUqcge2S5etWmkpMCNyecpoggLTn.Yhp1oBeJA2mW',
			role: 'ADMIN',
			phone: '+7 (999) 123-45-67',
		},
	});

	await prisma.address.upsert({
		where: { id: 1 },
		update: {},
		create: {
			userId: adminUser.id,
			name: 'Дом',
			street: 'ул. Ленина, д. 1, кв. 1',
			city: 'Москва',
			postalCode: '101000',
			country: 'Россия',
			isDefault: true,
		},
	});

	await prisma.paymentMethod.upsert({
		where: { id: 1 },
		update: {},
		create: {
			userId: adminUser.id,
			type: 'CARD',
			cardNumber: '1234',
			cardHolder: 'ADMIN USER',
			expiryDate: '12/28',
			isDefault: true,
		},
	});

	const categories = [
		{
			name: 'Смартфоны',
			description: 'Современные смартфоны и мобильные устройства',
		},
		{
			name: 'Ноутбуки',
			description: 'Мощные ноутбуки для работы и развлечений',
		},
		{ name: 'Планшеты', description: 'Портативные планшеты для всей семьи' },
		{ name: 'Наушники', description: 'Беспроводные и проводные наушники' },
		{ name: 'Умные часы', description: 'Смарт-часы и фитнес-браслеты' },
		{
			name: 'Аксессуары',
			description: 'Чехлы, кабели, зарядки и другие аксессуары',
		},
	];

	const createdCategories = await Promise.all(
		categories.map((cat, idx) =>
			prisma.category.upsert({
				where: { id: idx + 1 },
				update: {},
				create: { ...cat },
			}),
		),
	);

	const products = [
		{
			categoryId: createdCategories[0].id,
			name: 'iPhone 15 Pro Max',
			description: 'Титановый корпус, процессор A17 Pro, 6.7" дисплей',
			price: 1499.0,
			imageUrl:
				'https://i.pinimg.com/564x/54/1a/0b/541a0b85f8e4b0f5277726a4ac4311be.jpg',
			stock: 25,
			isNew: true,
			isHot: true,
		},
		{
			categoryId: createdCategories[0].id,
			name: 'Samsung Galaxy S24 Ultra',
			description: 'Ультра яркий экран AMOLED, батарея 5000mAh',
			price: 1299.0,
			imageUrl:
				'https://i.pinimg.com/564x/dc/22/6c/dc226c428b0a1df1d59d8edaf577c478.jpg',
			stock: 30,
			isHot: true,
		},
		{
			categoryId: createdCategories[0].id,
			name: 'Google Pixel 8',
			description: 'Лучшая камера, чистый Android, искусственный интеллект',
			price: 899.0,
			imageUrl:
				'https://i.pinimg.com/736x/89/ed/c3/89edc3b034426dc7a64ac40bb44b27c3.jpg',
			stock: 20,
			isNew: true,
		},
		{
			categoryId: createdCategories[0].id,
			name: 'OnePlus 12',
			description: 'Скорость, дизайн и стабильность на высшем уровне',
			price: 999.0,
			imageUrl:
				'https://i.pinimg.com/564x/6d/d0/5c/6dd05cd29948f3507b5fe69a7f75624a.jpg',
			stock: 18,
		},
		{
			categoryId: createdCategories[1].id,
			name: 'MacBook Pro 16"',
			description: 'M3 Max, 19GB памяти, SSD 512GB',
			price: 2999.0,
			imageUrl:
				'https://i.pinimg.com/564x/bd/f8/8c/bdf88cb2297e1f8db0f64d1e8ece8a5c.jpg',
			stock: 12,
			isNew: true,
		},
		{
			categoryId: createdCategories[1].id,
			name: 'Dell XPS 15',
			description: 'Intel Core i7, RTX 4050, 16GB RAM',
			price: 1899.0,
			imageUrl:
				'https://i.pinimg.com/564x/ab/cd/ef/abcdef1234567890abcdef1234567890.jpg',
			stock: 15,
		},
		{
			categoryId: createdCategories[1].id,
			name: 'ASUS ZenBook Pro',
			description: 'AMD Ryzen 9, RTX 4070, 32GB RAM',
			price: 2299.0,
			imageUrl:
				'https://i.pinimg.com/564x/11/22/33/112233445566778899aabbccddee.jpg',
			stock: 10,
		},
		{
			categoryId: createdCategories[2].id,
			name: 'iPad Air',
			description: 'M1 чип, 10.9" дисплей, 64GB памяти',
			price: 599.0,
			imageUrl:
				'https://i.pinimg.com/564x/44/55/66/445566778899aabbccddeeeff1122.jpg',
			stock: 22,
		},
		{
			categoryId: createdCategories[2].id,
			name: 'Samsung Galaxy Tab S9',
			description: 'Snapdragon 8 Gen 2, 11" AMOLED, 5G',
			price: 799.0,
			imageUrl:
				'https://i.pinimg.com/564x/99/88/77/998877665544332211aabbccddee.jpg',
			stock: 16,
		},
		{
			categoryId: createdCategories[3].id,
			name: 'Sony WH-1000XM5',
			description: 'Активное шумоподавление, 40 часов батареи',
			price: 399.0,
			imageUrl:
				'https://i.pinimg.com/564x/23/45/67/234567890abcdefabcdefabcdefabcd.jpg',
			stock: 35,
			isHot: true,
		},
		{
			categoryId: createdCategories[3].id,
			name: 'Apple AirPods Pro',
			description: 'Адаптивный звук, пространственное аудио',
			price: 249.0,
			imageUrl:
				'https://i.pinimg.com/564x/11/11/11/111111111111111111111111111111.jpg',
			stock: 45,
		},
		{
			categoryId: createdCategories[4].id,
			name: 'Apple Watch Series 9',
			description: 'Всегда включенный дисплей, отслеживание здоровья',
			price: 429.0,
			imageUrl:
				'https://i.pinimg.com/564x/22/22/22/222222222222222222222222222222.jpg',
			stock: 28,
		},
		{
			categoryId: createdCategories[4].id,
			name: 'Samsung Galaxy Watch 6',
			description: 'AMOLED дисплей, батарея 50 часов, GPS',
			price: 299.0,
			imageUrl:
				'https://i.pinimg.com/564x/33/33/33/333333333333333333333333333333.jpg',
			stock: 32,
		},
		{
			categoryId: createdCategories[5].id,
			name: 'Кабель USB-C',
			description: '2 метра, поддержка быстрой зарядки',
			price: 19.0,
			imageUrl:
				'https://i.pinimg.com/564x/55/55/55/555555555555555555555555555555.jpg',
			stock: 100,
		},
		{
			categoryId: createdCategories[5].id,
			name: 'Защитное стекло',
			description: 'Для iPhone 15, 9H твердость',
			price: 9.99,
			imageUrl:
				'https://i.pinimg.com/564x/77/77/77/777777777777777777777777777777.jpg',
			stock: 150,
		},
	];

	for (const product of products) {
		await prisma.product.upsert({
			where: { id: `prod_${product.name.replace(/\\s+/g, '_')}` },
			update: {},
			create: {
				id: `prod_${product.name.replace(/\\s+/g, '_')}`,
				...product,
			},
		});
	}

	const reviews = [
		{
			productId: 'prod_iPhone_15_Pro_Max',
			reviewerName: 'Алексей Смирнов',
			email: 'alex@example.com',
			profession: 'программный инженер',
			content:
				'Отличный смартфон! Камера супер, процессор мощный, батарея держит весь день.',
			rating: 5,
			isPublished: true,
		},
		{
			productId: 'prod_Samsung_Galaxy_S24_Ultra',
			reviewerName: 'Екатерина Петрова',
			email: 'katya@example.com',
			profession: 'маркетолог',
			content: 'Экран невероятно красивый. Цена кусается, но оно того стоит.',
			rating: 5,
			isPublished: true,
		},
		{
			productId: 'prod_MacBook_Pro_16"',
			reviewerName: 'Дмитрий Кузнецов',
			email: 'dmitry@example.com',
			profession: 'дизайнер',
			content:
				'Лучший ноутбук для работы с видео. Не выключается даже под нагрузкой.',
			rating: 5,
			isPublished: true,
		},
		{
			productId: 'prod_Sony_WH-1000XM5',
			reviewerName: 'Иван Петров',
			email: 'ivan@example.com',
			profession: 'музыкант',
			content: 'Шумоподавление работает превосходно. Звук чистый и объемный.',
			rating: 5,
			isPublished: true,
		},
		{
			productId: 'prod_iPad_Air',
			reviewerName: 'Мария Сидорова',
			email: 'maria@example.com',
			profession: 'учитель',
			content:
				'Отличный планшет для обучения. Экран яркий, производительность хорошая.',
			rating: 4,
			isPublished: true,
		},
	];

	for (const review of reviews) {
		await prisma.review.upsert({
			where: { id: `rev_${review.productId}_${review.email}` },
			update: {},
			create: {
				id: `rev_${review.productId}_${review.email}`,
				...review,
			},
		});
	}

}

main()
	.catch(() => {
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
