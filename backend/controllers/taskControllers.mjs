import db from "../config/db.mjs";

//Create task
export const createTask = (req, res) => {
    const { title, description, priority } = req.body;

    if(typeof title !== "string" || !title.trim()) {
        return res.status(400).send({
            msg: "Title is required"
        });
    }

    const taskDescription = description?.trim() || "";

    const sql = `INSERT INTO task(title, description, status, priority) 
                VALUES(?, ?, ?, ?)`
    db.query(sql, [title, taskDescription, 'Pending', priority], (err, result) => {
        if(err) {
            console.log(err);

            return res.status(500).send({
                msg: "Failed to create task"
            });
        }

        return res.status(201).send({
            msg: "Task created successfully",
            task_id: result.insertId
        });
    });
}

// Get task
export const getTasks = (req, res) => {
    const sql = `SELECT * FROM task ORDER BY task_id DESC`;

    db.query(sql, (err, result) => {
        if(err) {
            console.log(err);

            return res.status(500).send({
                msg: "Failed to fetch data"
            })
        }

        res.status(200).send(result);
    })
};

// Get task by Id
export const getTaskById = (req, res) => {
    const id = Number(req.params.id);

    const sql = `SELECT * FROM task
                 WHERE task_id=?`;
    db.query(sql, id, (err, result) => {
        if(err) {
            console.log(err);

            return res.status(500).send({
                msg: "Failed to get task"
            });
        }

        if(result.affectedRows === 0) {
            return res.send({
                msg: "Task not found"
            });
        }
        res.status(200).send(result);
    });
    
}

// Update task
export const updateTask = (req, res) => {
    const id = Number(req.params.id);
    const { title, description, status } = req.body;

    if(!Number.isInteger(id) || id <= 0) {
        return res.status(404).send({
            msg: "Invaild task ID"
        });
    }

    //update task status
    if(status !== undefined) {
        if(!["Pending", "Completed"].includes(status)) {
            return res.status(400).json({
                msg: "Invalid task status"
            })
        }

        const sql = `UPDATE task
                     SET status=?
                     WHERE task_id=?`;

        db.query(sql, [status, id], (err, result) => {
            if(err) {
                console.log(err);
                return res.status(500).json({
                    msg: "Failed to update status"
                });
            }

            if(result.affectedRows === 0) {
                return res.status(404).json({
                    msg: "Task not found"
                });
            }

            return res.status(200).json({
                msg: "Task status updated successfully"
            });
        });

        return;
    }

    // update title and description
    if(!title.trim || typeof title !== "string") {
        return res.status(400).json({
            msg: "Title is required"
        });
    }
    
    const taskDescription = typeof description === "string"? description.trim() : "";

    const sql = `UPDATE task
                 SET title=?, description=? 
                 WHERE task_id=?`;

    db.query(sql, [title, taskDescription, id], (err, result) => {
        if(err) {
            console.log(err);

            return res.status(500).json({
                msg: "Failed to update task"
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).send({
                msg : "Task not found"
            })
        }

        return res.status(200).json({
            msg: "Task has updated sucessfully"
        });
    });

    
};

// Delete Task
export const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    if(!Number.isInteger(id || id<=0 )) {
        return res.status(400).send({
            msg: "Invaild task ID"
        });
    }

    const sql = `DELETE FROM task
                 WHERE task_id=?`;
    db.query(sql, [id], (err, result) => {
        if(err) {
            console.log(err);

            return res.status(500).send({
                msg: "Failed to delete"
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).send({
                msg: "Task not found"
            });
        }

        return res.status(200).send({
            msg: "Task deleted successfully"
        })
    })
};