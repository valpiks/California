'use client';

import PageLoadingState from '@/components/ui/PageLoadingState';

const AdminLoadingState = ({ message }: { message?: string }) => {
	return <PageLoadingState message={message || 'Загрузка данных админки...'} />;
};

export default AdminLoadingState;
