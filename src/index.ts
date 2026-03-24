import express from 'express'
import client from './lib/client.js'

const app = express();
const PORT = 3001;

app.get('/',(req,res)=>{
    res.json({data:"done"});
});

app.get('/add-user', async (req,res)=>{
    async function main(){
        const user = await client.user.create({
            data:{
                name: Math.random().toString(),
                password: "xyz"
            }
        })
        res.json({data:user});
    }

    main().
    then(async ()=>{
       await client.$disconnect()
    })
    .catch(async(e)=>{
        console.log(e);
        await client.$disconnect()
    })
});


app.get('/user', async (req,res)=>{
    const users = await client.user.findMany()
    res.json({data:users});
});


app.get('/post/:id', async (req,res)=>{
    const id:number = Number(req.params.id) || 1
    const users = await client.post.create({
        data:{
            title:Math.random().toString(),
            content:Math.random().toString(),
            Published: true,
            author:{
                connect:{
                    id
                }
            }
        }
    })
    res.json({data:users});
});


app.get('/add-user-with-post', async (req,res)=>{
    const data = await client.user.create({
        data:{
            name: Math.random().toString(),
            password: "xyz",
            posts:{
                create:{
                    title:Math.random().toString(),
                    content:Math.random().toString(),
                }
            }
        },
    })
    res.json(data)
});

app.get('/delete-all-published-post-of-user/:id', async (req,res)=>{
    const userId = Number(req.params.id) || 1
    const data = await client.user.update({
        where:{
            id:userId
        },
        data:{
            posts:{
                deleteMany:{
                    Published:true
                }
            }
        }
    })
    res.json(data)
})


app.get('/user-with-post', async (req,res)=>{
    const data = await client.user.findMany({
        include:{
            posts:true
        }
    })
    res.json(data)
});

app.get('/user-with-at-list-one-post-published', async (req,res)=>{
    const users = await client.user.findMany({
        where:{
            posts:{
                some: {
                    Published:true,
                }
            }
        },
        include:{
            posts:{
                where:{
                    Published:true,
                }
            }
        }
    })
    res.json(users)
})


app.get('/post/page/:id', async (req,res)=>{
    const id = Number(req.params.id);
    const data = await client.post.findMany({
        take:2,
        skip:id*2
    })
    res.json(data)
})





app.get('/post', async (req,res)=>{
    const users = await client.post.findMany()
    res.json(users);
});

app.listen(PORT , ()=>{
    console.log("server is listen on port "+PORT);
})




