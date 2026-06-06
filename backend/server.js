const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const TaskSchema = new mongoose.Schema({
    text: String,
    completed: {
        type: Boolean,
        default: false
    }
});

const Task = mongoose.model("Task", TaskSchema);

// Get Tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Add Task
app.post("/tasks", async (req, res) => {
    const task = await Task.create({
        text: req.body.text
    });

    res.json(task);
});

// Toggle Complete
app.put("/tasks/:id", async (req, res) => {
    const task = await Task.findById(req.params.id);

    task.completed = !task.completed;

    await task.save();

    res.json(task);
});

// Edit Task
app.patch("/tasks/:id", async (req, res) => {

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        { text: req.body.text },
        { new: true }
    );

    res.json(task);
});

// Delete Task
app.delete("/tasks/:id", async (req, res) => {

    await Task.findByIdAndDelete(req.params.id);

    res.json({
        message: "Task Deleted"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});