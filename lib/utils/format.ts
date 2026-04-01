export const formatPrice = (value: number | string | null | undefined) => {
	const amount =
		typeof value === 'string'
			? Number.parseFloat(value.replace(/\s+/g, '').replace(',', '.'))
			: Number(value ?? 0);

	return `${new Intl.NumberFormat('ru-RU', {
		maximumFractionDigits: 0,
		minimumFractionDigits: 0,
	}).format(Number.isFinite(amount) ? amount : 0)} ₽`;
};

export const formatNumber = (value: number | string | null | undefined) => {
	const amount =
		typeof value === 'string'
			? Number.parseFloat(value.replace(/\s+/g, '').replace(',', '.'))
			: Number(value ?? 0);

	return new Intl.NumberFormat('ru-RU', {
		maximumFractionDigits: 0,
		minimumFractionDigits: 0,
	}).format(Number.isFinite(amount) ? amount : 0);
};
