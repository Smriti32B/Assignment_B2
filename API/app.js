const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to SQLite database
const db = new sqlite3.Database('B2_database.db', (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Connected to SQLite database');
    }
});

/**
 * @api {get} / Home Route
 * @apiName Home
 * @apiGroup General
 */
app.get('/', (req, res) => {
    res.send('BlissBites API is running');
});

/**
 * @api {get} /items Get all items
 * @apiName GetItems
 * @apiGroup Items
 *
 * @apiSuccess {Number} id
 * @apiSuccess {String} name
 * @apiSuccess {String} category
 * @apiSuccess {Number} price
 * @apiSuccess {Number} rating
 * @apiSuccess {String} review
 * @apiSuccess {Number} available
 */
app.get('/items', (req, res) => {
    const sql = "SELECT * FROM items";

    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

/**
 * @api {get} /items/:id Get item by ID
 * @apiName GetItemById
 * @apiGroup Items
 *
 * @apiParam {Number} id Item unique ID
 */
app.get('/items/:id', (req, res) => {
    const id = req.params.id;

    db.get("SELECT * FROM items WHERE id = ?", [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ message: "Item not found" });
        }
        res.json(row);
    });
});

/**
 * @api {post} /items Add new item
 * @apiName CreateItem
 * @apiGroup Items
 *
 * @apiBody {String} name Item name
 * @apiBody {String} category Item category
 * @apiBody {Number} price Item price
 * @apiBody {Number} rating Item rating
 * @apiBody {String} review Item review
 * @apiBody {Number} available Availability (1 or 0)
 */
app.post('/items', (req, res) => {
    const { name, category, price, rating, review, available } = req.body;

    const sql = `
        INSERT INTO items (name, category, price, rating, review, available)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, [name, category, price, rating, review, available], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Item added successfully",
            id: this.lastID
        });
    });
});

/**
 * @api {put} /items/:id Update item
 * @apiName UpdateItem
 * @apiGroup Items
 *
 * @apiParam {Number} id Item ID
 *
 * @apiBody {String} name Item name
 * @apiBody {String} category Item category
 * @apiBody {Number} price Item price
 * @apiBody {Number} rating Item rating
 * @apiBody {String} review Item review
 * @apiBody {Number} available Availability (1 or 0)
 */
app.put('/items/:id', (req, res) => {
    const id = req.params.id;
    const { name, category, price, rating, review, available } = req.body;

    const sql = `
        UPDATE items
        SET name = ?, category = ?, price = ?, rating = ?, review = ?, available = ?
        WHERE id = ?
    `;

    db.run(sql, [name, category, price, rating, review, available, id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Item updated successfully"
        });
    });
});

/**
 * @api {delete} /items/:id Delete item
 * @apiName DeleteItem
 * @apiGroup Items
 *
 * @apiParam {Number} id Item ID
 */
app.delete('/items/:id', (req, res) => {
    const id = req.params.id;

    db.run("DELETE FROM items WHERE id = ?", [id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Item deleted successfully"
        });
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:3000`);
});