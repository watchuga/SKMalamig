// pages/api/signup.ts
import clientPromise from "@/lib/mongodb"; // your MongoDB connection

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { name, email, password } = req.body;
    try {
      const client = await clientPromise;
      const db = client.db("skmalamig");

      // Check if email already exists
      const existingUser = await db.collection("users").findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: "Email already exists" });
      }

      // Insert user
      await db.collection("users").insertOne({ name, email, password, role: "user" });

      res.status(200).json({ message: "User created" });
    } catch (err) {
      res.status(500).json({ error: "Something went wrong" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}