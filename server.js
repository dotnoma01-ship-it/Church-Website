const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

let events = [];

// Upload Event
app.post("/upload-event", upload.single("flyer"), (req, res) => {

    const event = {
        title: req.body.title,
        date: req.body.date,
        flyer: req.file.filename
    };

    events.push(event);

    res.json({ message: "Event uploaded successfully" });
});

// Get Events
app.get("/events", (req, res) => {
    res.json(events);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});