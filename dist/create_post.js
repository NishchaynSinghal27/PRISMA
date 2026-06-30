import { prisma } from "./db.js";
async function main() {
    const newUser = await prisma.user.create({
        data: {
            email: 'Ashish@swiggy.com',
            name: 'Ashish Gupta',
            posts: {
                create: {
                    title: 'Majnu bhai painting',
                    content: 'Ghodha Ghadhe ki madad krta hua'
                }
            }
        },
    });
    console.log("Created user:", newUser);
}
async function insertPostInExistingUser() {
    const newPost = await prisma.post.create({
        data: {
            title: 'Monalisa Painting',
            content: 'Amazing Painting Replica',
            author: {
                connect: {
                    email: 'messi@example.com'
                }
            }
        },
    });
    console.log("Updated user:", newPost);
}
insertPostInExistingUser()
    .catch(console.error)
    .finally(async () => {
    await prisma.$disconnect();
});
// main()
//   .catch(console.error)
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
