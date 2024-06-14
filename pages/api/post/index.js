import { getCollection } from '../../../lib/mongodb';

export default async function handler(req, res) {
  console.log('Request method:', req.method);

  if (req.method === 'POST') {
    // No need to parse req.body, it is already parsed by Next.js
    try {
      const body = req.body;
      console.log('Parsed body:', body);

      const { title, category, description, image } = body;

      if (!title || !category || !description || !image) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const collection = await getCollection('posts');
      await collection.insertOne({
        title,
        category,
        description,
        image,
        createdAt: new Date(),
      });

      res.status(201).json({ message: 'Post created' });
    } catch (err) {
      console.error('Error creating post:', err);
      res.status(500).json({ error: 'Error creating post' });
    }
  } else if (req.method === 'GET') {
    try {
      const collection = await getCollection('posts');
      const posts = await collection.find({}).toArray();
      res.status(200).json(posts);
    } catch (err) {
      console.error('Error handling GET request:', err);
      res.status(500).json({ error: 'Error handling GET request' });
    }
  } else {
    res.setHeader('Allow', ['POST', 'GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
