import EmptyState from '@/components/ui/EmptyState';
import { IconSearchOff } from '@tabler/icons-react';
import CatalogItem from './CatalogItem';

export interface CatalogItemData {
	id?: string;
	title: string;
	description: string;
	price: string;
	imgUrl: string;
	isNew?: boolean;
	isHot?: boolean;
}

export const defaultCatalogItemsArray: CatalogItemData[] = [
	{
		id: 'demo-1',
		title: 'iPhone 15 pro max',
		description: 'Титановый корпус чип классный итп',
		price: '1 499',
		imgUrl:
			'https://i.pinimg.com/564x/54/1a/0b/541a0b85f8e4b0f5277726a4ac4311be.jpg',
		isNew: true,
	},
	{
		id: 'demo-2',
		title: 'Samsung Galaxy S24 Ultra',
		description: 'Ультра яркий экран, топовая батарея',
		price: '1 299',
		imgUrl:
			'https://i.pinimg.com/564x/dc/22/6c/dc226c428b0a1df1d59d8edaf577c478.jpg',
		isHot: true,
	},
	{
		id: 'demo-3',
		title: 'Google Pixel 8',
		description: 'Отличный софт + чистый Android',
		price: '899',
		imgUrl:
			'https://i.pinimg.com/736x/89/ed/c3/89edc3b034426dc7a64ac40bb44b27c3.jpg',
	},
	{
		id: 'demo-4',
		title: 'OnePlus 12',
		description: 'Скорость, дизайн и стабильность',
		price: '999',
		imgUrl:
			'https://i.pinimg.com/564x/6d/d0/5c/6dd05cd29948f3507b5fe69a7f75624a.jpg',
	},
];

interface CatalogItemsProps {
	className?: string;
	items?: CatalogItemData[];
}

const CatalogItems = ({
	className,
	items = defaultCatalogItemsArray,
}: CatalogItemsProps) => {
	return (
		<div
			className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 ${className || ''}`}
		>
			{items.length === 0 ? (
				<div className='col-span-full'>
					<EmptyState
						icon={<IconSearchOff className='h-10 w-10' />}
						title='Товары не найдены'
						description='Попробуйте изменить фильтры или параметры поиска.'
					/>
				</div>
			) : (
				items.map((item, i) => (
					<CatalogItem key={`${item.title}-${i}`} {...item} />
				))
			)}
		</div>
	);
};

export default CatalogItems;
