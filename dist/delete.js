import { prisma } from "./db.js";
async function main() {
    const deletedUser = await prisma.user.delete({
        where: {
            id: 1,
        },
    });
    console.log("All Users", deletedUser);
}
// 4
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    // 5
    await prisma.$disconnect();
    process.exit(1);
});
