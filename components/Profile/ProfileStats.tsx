interface StatItem {
	value: string;
	label: string;
}

interface ProfileStatsProps {
	stats: StatItem[];
}

const ProfileStats = ({ stats }: ProfileStatsProps) => {
	return (
		<div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8'>
			{stats.map((stat, index) => (
				<div key={index} className='text-center bg-card rounded-xl p-3 md:p-4'>
					<h3 className='text-primary text-2xl md:text-3xl font-bold'>
						{stat.value}
					</h3>
					<p className='text-muted-foreground font-medium text-sm md:text-base'>
						{stat.label}
					</p>
				</div>
			))}
		</div>
	);
};

export default ProfileStats;
