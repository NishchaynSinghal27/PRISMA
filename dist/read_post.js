import { prisma } from "./db.js";
async function main() {
    const users = await prisma.user.findUnique({
        where: {
            id: 12,
        },
        include: {
            posts: true,
        },
    });
    console.log("Created user:", users?.posts);
}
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
