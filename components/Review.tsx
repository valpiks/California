import { IconStar, IconStarFilled } from '@tabler/icons-react';

interface ReviewProps {
	reviewerName: string;
	profession: string;
	content: string;
	starRating: number;
}

const Review = ({
	content,
	profession,
	reviewerName,
	starRating,
}: ReviewProps) => {
	const stars = Array.from({ length: 5 }, (_, idx) => (
		<span key={idx} className='text-yellow-400'>
			{idx < starRating ? (
				<IconStarFilled className='w-4 h-4' />
			) : (
				<IconStar className='w-4 h-4' />
			)}
		</span>
	));

	return (
		<div className='bg-card border border-border p-4 md:p-6 rounded-lg flex flex-col justify-between h-48 md:h-60'>
			<div className='flex gap-1'>{stars}</div>
			<p
				className='text-muted-foreground text-sm md:text-base'
				style={{
					display: '-webkit-box',
					WebkitLineClamp: 4,
					WebkitBoxOrient: 'vertical',
					overflow: 'hidden',
				}}
			>
				&quot;{content}&quot;
			</p>
			<div>
				<h4 className='font-bold text-sm md:text-base'>{reviewerName}</h4>
				<p className='text-muted-foreground text-xs md:text-sm'>{profession}</p>
			</div>
		</div>
	);
};

export default Review;
