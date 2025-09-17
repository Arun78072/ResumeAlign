
export default async function handler(req, res) {
  const { slug } = req.query;
  if (slug[0] === "process_resume") {
    try {
   
      const { originalResume, sampleResume } = req.body;
      console.log('sampleResume ====>')
     
      res.status(200).json({  
        status: 200,
        message: "Bounty fetched successfully",
       
      });
    } catch (error) {
      console.error("Error fetching topics:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while fetching topics" });
    }
  }else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
  res.end(`Resume: ${slug.join(", ")}`);
}
