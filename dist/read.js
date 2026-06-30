import { prisma } from "./db.js";
async function main() {
    const allUsers = await prisma.user.findUnique({
        where: {
            id: 1
        },
    });
    console.log("All Users", allUsers);
}
main()
    .catch(console.error)
    .finally(async () => {
    await prisma.$disconnect();
});
