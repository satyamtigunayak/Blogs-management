import express from "express";
import bodyParser from "body-parser";
import { send } from "vite";

const app = express();
const port =3000;

// middleware 

app.set('view engine','ejs')
app.use(express.static('public'))
app.use(bodyParser.urlencoded({extended:true}))

// dummy data 
let blogs=[{id:1,title:'first blog',content:'First blog content',author:'Admin'},
    {id:2,title:'second blog',content:'second  blog content',author:'user'}
]

// Routes 
app.get('/',(req,res)=>{
    res.render('home',{title:'Home blogs'})
})

app.get('/blogs',(req,res)=>{
    res.render('blogs',{blogs})
})

app.get('/blogs/:id',(req,res)=>{
    const blog=blogs.find(b=>b.id===parseInt(req.params.id))
    if(!blog) return res.status(404),send('Blog not found')
        res.render('blogdetail',{blog})
});

app.get('/addblog',(req,res)=>{
    res.render('addblog')
})

app.post('/addblog',(req,res)=>{
    const {title,content,author} =req.body;
    blogs.push({id:blogs.length+1,title,content,author})
    res.redirect('/blogs')
})
app.get('/delete/:id',(req,res)=>{
    const blog=blogs.filter(b=>b.id!=parseInt(req.params.id))
    res.redirect('/blogs')
});

app.use((req,res)=>{
    res.status(404).render('error',{msg:'404-page not found'})
})

app.listen(port,()=>{
    console.log(`server running on ${port}`);    
})