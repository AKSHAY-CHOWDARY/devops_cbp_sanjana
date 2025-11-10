import express from "express";
import AWS from "aws-sdk";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Configure DynamoDB region
AWS.config.update({ region: "ap-south-2" });
const dynamo = new AWS.DynamoDB();
const TABLE = "Todos";

// Test route
app.get("/", (req, res) => {
  res.send("✅ Todo backend running fine!");
});

// Fetch all todos
app.get("/todos", async (req, res) => {
  try {
    const data = await dynamo.scan({ TableName: TABLE }).promise();
    res.json(data.Items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// Add a todo
app.post("/todos", async (req, res) => {
  try {
    const id = Date.now().toString();
    await dynamo.putItem({
      TableName: TABLE,
      Item: { id: { S: id }, task: { S: req.body.task } },
    }).promise();
    res.json({ message: "Task added", id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add todo" });
  }
});

// Delete a todo
app.delete("/todos", async (req, res) => {
  try {
    await dynamo.deleteItem({
      TableName: TABLE,
      Key: { id: { S: req.body.id } },
    }).promise();
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Server running on port ${PORT}`));
