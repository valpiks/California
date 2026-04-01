interface ProfileHeaderProps {
	name: string;
	email: string;
}

const ProfileHeader = ({ name, email }: ProfileHeaderProps) => {
	return (
		<div className='flex flex-col md:items-center md:flex-row gap-4 md:gap-8 bg-card rounded-lg p-6 md:p-12 shadow-md'>
			<div className='flex justify-center items-center rounded-full w-20 h-20 md:w-28 md:h-28 bg-accent text-primary font-bold text-2xl md:text-4xl mx-auto md:mx-0'>
				{name.charAt(0).toUpperCase()}
			</div>
			<div className='space-y-2 text-center md:text-left'>
				<h2 className='font-bold text-2xl md:text-3xl'>{name}</h2>
				<p className='text-muted-foreground text-lg md:text-xl'>{email}</p>
			</div>
		</div>
	);
};

export default ProfileHeader;
