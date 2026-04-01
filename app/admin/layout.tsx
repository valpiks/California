import AdminSidebar from '@/components/Admin/AdminSidebar';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className='min-h-screen bg-muted/30'>
			<div className='flex'>
				<AdminSidebar />
				<main className='flex-1 p-6'>{children}</main>
			</div>
		</div>
	);
};

export default AdminLayout;
