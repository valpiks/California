export const isAdminSectionActive = (pathname: string, href: string) => {
	return pathname === href || pathname.startsWith(`${href}/`);
};
