'use client';

import { IconEye, IconEyeClosed } from '@tabler/icons-react';
import { useState } from 'react';

interface InputProps {
	id: string;
	name: string;
	type: string;
	placeholder?: string;
	isPassword?: boolean;
	additionalClasses?: string;
	value?: string;
	onChange?: (value: string) => void;
	required?: boolean;
}

const Input = ({
	id,
	name,
	type,
	isPassword = false,
	placeholder,
	additionalClasses,
	value,
	onChange,
	required = false,
}: InputProps) => {
	const [isPasswordHidden, setIsPasswordHidden] = useState(true);

	return (
		<div className='relative'>
			<input
				id={id}
				name={name}
				type={isPasswordHidden ? type : 'text'}
				className={`rounded-md py-2 md:py-3 px-3 md:px-4 focus:outline-2 outline-primary/50 bg-secondary/80 w-full font-medium text-sm md:text-base ${additionalClasses}`}
				placeholder={placeholder}
				required={required}
				value={value}
				onChange={e => onChange?.(e.target.value)}
			/>
			{isPassword && (
				<button
					type='button'
					className={`absolute right-3 md:right-4 top-2 md:top-3 text-muted-foreground hover:text-primary`}
					onClick={() => setIsPasswordHidden(!isPasswordHidden)}
				>
					{isPasswordHidden ? (
						<IconEye className='w-4 h-4 md:w-5 md:h-5' />
					) : (
						<IconEyeClosed className='w-4 h-4 md:w-5 md:h-5' />
					)}
				</button>
			)}
		</div>
	);
};

export default Input;
