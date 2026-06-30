import { prisma } from "./db.js";
async function main() {
    const user = await prisma.user.create({
        data: {
            email: "nishchay@example.com",
            name: "Nishchay",
        },
    });
    console.log(user);
}
async function createMany() {
    const NewUser = await prisma.user.createMany({
        data: [{
                email: "ronaldo@example.com",
                name: "ronaldo",
            },
            {
                email: "messi@example.com",
                name: "messi",
            },
        ]
    });
}
createMany()
    .catch(console.error)
    .finally(async () => {
    await prisma.$disconnect();
});
// main()
//   .catch(console.error)
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
