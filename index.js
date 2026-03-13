import express from "express";
import mongoose from "mongoose";
import Task from "./Task.js";
import Post from "./Post.js";

const app = express()
app.use(express.json())

app.get('/', async(req,res) => {
    try{
     const posts = await Post.find()
     res.json(posts)
        
    }catch(e){
        console.error(e);
        
    }
})


async function start() {
 
// 1. Создать задачу
app.post('/tasks', async (req, res) => {
    try {
        const newTask = new Task(req.body);
        await newTask.save();
        res.status(201).json(newTask);
    } catch (e) {
        res.status(400).json({ message: "Ошибка при создании" });
    }
});

// 2. Получить все задачи
app.get('/tasks', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (e) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
});

// 3. Получить одну задачу по ID
app.get('/tasks/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Не найдено" });
        }
        res.json(task);
    } catch (e) {
        res.status(500).json({ message: "Ошибка поиска" });
    }
});

// 4. Удалить задачу по ID
app.delete('/tasks/:id', async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) {
            return res.status(404).json({ message: "Не найдено" });
        }
        res.json({ message: "Удалено успешно" });
    } catch (e) {
        res.status(500).json({ message: "Ошибка удаления" });
    }
});
    try{
        await mongoose.connect("mongodb+srv://adminsake:sake@cluster0.32iv9dn.mongodb.net/?appName=Cluster0")
        app.listen(3000, () => {
        console.log('server work on http://localhost:3000');
        
        })
        
    }catch(e){
        console.error(e);
        
    }
    
}

start()