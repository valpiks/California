'use client';

interface SelectOption {
	label: string;
	value: string;
}

interface SelectProps {
	id: string;
	name: string;
	value: string;
	options: SelectOption[];
	onChange: (value: string) => void;
	additionalClasses?: string;
}

const Select = ({
	id,
	name,
	value,
	options,
	onChange,
	additionalClasses,
}: SelectProps) => {
	return (
		<div className='relative'>
			<select
				id={id}
				name={name}
				value={value}
				onChange={e => onChange(e.target.value)}
				className={`rounded-md py-2 md:py-3 px-3 md:px-4 bg-secondary/80 w-full font-medium appearance-none focus:outline-2 outline-primary/50 text-sm md:text-base ${additionalClasses || ''}`}
			>
				{options.map(option => (
					<option
						key={option.value}
						value={option.value}
						className='bg-background'
					>
						{option.label}
					</option>
				))}
			</select>
			<div className='pointer-events-none absolute inset-y-0 right-2 md:right-3 flex items-center text-muted-foreground'>
				<svg
					width='12'
					height='12'
					className='md:w-4 md:h-4'
					viewBox='0 0 20 20'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<path
						d='M6 8L10 12L14 8'
						stroke='currentColor'
						strokeWidth='2'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>
				</svg>
			</div>
		</div>
	);
};

export default Select;
