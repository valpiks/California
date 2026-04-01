import prismaClient from '@/lib/prisma';

export const mergeGuestCartIntoUserCart = async (
	guestCartId: string,
	userId: number,
) => {
	const guestItems = await prismaClient.guestCartItem.findMany({
		where: { guestId: guestCartId },
	});

	if (guestItems.length === 0) {
		return;
	}

	await prismaClient.$transaction(async tx => {
		for (const guestItem of guestItems) {
			const existingCartItem = await tx.cart.findUnique({
				where: {
					userId_productId: {
						userId,
						productId: guestItem.productId,
					},
				},
			});

			if (existingCartItem) {
				await tx.cart.update({
					where: { id: existingCartItem.id },
					data: { quantity: existingCartItem.quantity + guestItem.quantity },
				});
			} else {
				await tx.cart.create({
					data: {
						userId,
						productId: guestItem.productId,
						quantity: guestItem.quantity,
					},
				});
			}
		}

		await tx.guestCartItem.deleteMany({
			where: { guestId: guestCartId },
		});
	});
};
