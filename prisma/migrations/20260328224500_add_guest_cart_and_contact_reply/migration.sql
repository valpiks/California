ALTER TABLE "ContactMessage"
ADD COLUMN "adminReply" TEXT,
ADD COLUMN "repliedAt" TIMESTAMP(3);

CREATE TABLE "GuestCartItem" (
    "id" TEXT NOT NULL,
    "guestId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GuestCartItem_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "GuestCartItem_guestId_productId_key" ON "GuestCartItem"("guestId", "productId");

ALTER TABLE "GuestCartItem" ADD CONSTRAINT "GuestCartItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
