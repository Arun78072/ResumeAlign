// import connectMongoDB from "@/libs/mongodb";
// import Posts from "@/models/post";
// import { NextResponse } from "next/server";

// export async function POST(request) {
//   const { title, description } = await request.json();
//   await connectMongoDB();
//   await Topic.create({ title, description });
//   return NextResponse.json({ message: "Topic Created" }, { status: 201 });
// }

// export async function GET() {
//   await connectMongoDB();
//   const posts = await Posts.find();
//   console.log('topics =====>',posts)
//   return NextResponse.json({ posts });
// }

// export async function DELETE(request) {
//   const id = request.nextUrl.searchParams.get("id");
//   await connectMongoDB();
//   await Topic.findByIdAndDelete(id);
//   return NextResponse.json({ message: "Topic deleted" }, { status: 200 });
// }

// export default function handler(req, res) {
//   res.status(200).json({ message: 'Hello from Next.js!' })
// }

import connectMongoDB from "@/lib/mongodb";
import Topic from "@/models/topic";

export default async function handler(req, res) {
  
  console.log("req.method =====>", req.method);

  if (req.method === "POST") {
    try {
      await connectMongoDB();
      const { title, description,category } = req.body;
      console.log("title:", title, "description:", description);
      const newTopic = await Topic.create({ title, description,category });
      res.status(201).json({ message: "Topic Created", topic: newTopic });
    } catch (error) {
      console.error("Error creating topic:", error);
      res.status(500).json({ error: "Something went wrong while creating the topic" });
    }
  } else if (req.method === "GET") {
    try {
      await connectMongoDB();
      const posts = await Topic.find();
      console.log("topics =====>", posts);

      res.status(200).json({
        status: 200,
        message: "Topics fetched successfully",
        data: posts,
      });
    
    } catch (error) {
      console.error("Error fetching topics:", error);
      res.status(500).json({ error: "Something went wrong while fetching topics" });
    }
  } else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
}

