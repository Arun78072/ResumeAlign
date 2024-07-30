export const baseUrl = "http://localhost:3000";
// export const baseUrl = 'https://spark.sdnaprod.com'
export const backendUrl = 'https://neo.sdnaprod.com/spark-backend'

export const formateDate = (dates) => {
  const date = new Date(dates);
  const options = { year: "numeric", month: "long", day: "numeric" };
  const formattedDate = date.toLocaleDateString("en-US", options);
  return formattedDate;
};

export const nestReplies = (comments) => {
  console.log('Original Comments:', comments);

  const commentMap = {};

  // Initialize the map with comments
  comments.forEach(comment => {
    // Convert ObjectId to string for comparison
    comment._id = comment._id.toString();
    if (comment.commentId) {
      comment.commentId = comment.commentId.toString();
    }
    comment.replies = [];
    commentMap[comment._id] = comment;
  });

  // Add replies to their parent comment
  comments.forEach(comment => {
    if (comment.commentId && commentMap[comment.commentId]) {
      commentMap[comment.commentId].replies.push(comment);
    }
  });
console.log('final commentMap ====>',commentMap)
  // Return the top-level comments
  return Object.values(commentMap).filter(comment => !comment.commentId);
};
