const express = require("express");
const Datastore = require("nedb-promises");
const app = express();
const port = 3000;

const db = Datastore.create("database/data.db");
app.use(express.json());
app.use(express.static("static"));

//GET -- READ
app.get("/data", async (req, res) => {
    let query = {};

    if (req.query.q) {
        try {
            query = JSON.parse(req.query.q);
        } catch (err) {
            return res.json({ error: "Invalid query format. Use JSON like {\"make\":\"Tesla\"}" });
        }
    }
    const docs = await db.find(query);
    res.json(docs);
});

// POST -- CREATE
app.post("/data", async (req, res)=>{
    const doc = await db.insert(req.body);
    res.json(doc);

});

// Put -- replace
app.put("/data/:id", async (req, res)=>{
    const id = req.params.id;
    await db.update(
        {_id: id},
        req.body,
        {}    );
        res.json(req.body);

    });

// PATCH -- update
app.patch("/data/:id", async (req, res)=>{
    const id = req.params.id;
    await db.update(
        {_id: id},
        {$set: req.body},
        {}    );
        res.json(req.body);
});

//Delete
app.delete("/data/:id", async (req, res)=>{
    const id = req.params.id;
    await db.remove({_id: id});
    res.json({message: `Document with ID ${id} deleted.`});
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:3000`);
});