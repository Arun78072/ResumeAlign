import checkAuth from "../middleware/checkAuth";
import connectMongoDB from "@/lib/mongodb";
import Post from "@/models/post";
import User from "@/models/user";
import Wallet from "@/models/wallet";

export default async function handler(req, res) {
  await checkAuth(req, res);
  await connectMongoDB();
  const { slug } = req.query;
  if (slug[0] === "activate_wallet") {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      const checkWallet = await Wallet.findOne({ user: req.user.id });
      console.log("checkWallet", checkWallet);
      if (checkWallet?._id) {
        return res.status(401).json({ error: "Wallet Already Exist" });
      }

      const createWallet = await Wallet.create({
        user: req.user.id,
      });
      if (createWallet._id) {
        const updatedUser = await User.findOneAndUpdate(
          { _id: req.user.id },
          { wallet: createWallet._id },
          { new: true }
        );
        console.log("updatedUser========>", updatedUser);
      }

      console.log("createWallet", createWallet);
      res.status(200).json({
        status: 200,
        message: "Topics fetched successfully",
        // data: posts,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong" });
    }
  } else if (slug[0] === "pay_tip") {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
    
      // Destructure necessary fields from request body
      const { sparkId, amount, reciverUserId } = req.body;
      console.log('amount   ====>',amount , reciverUserId)
      // Validate input
      if (!amount || !reciverUserId) {
        return res
          .status(400)
          .json({ error: "Amount and receiver user ID are required" });
      }

      if (amount <= 0) {
        return res
          .status(400)
          .json({ error: "Amount must be greater than zero" });
      }

      // Check if the sender is trying to send money to their own account
      if (req.user.id === reciverUserId) {
        return res
          .status(401)
          .json({ error: "You cannot send money to your own account" });
      }

      // Find the sender's wallet
      const senderWallets = await Wallet.find({ user: req.user.id });

      // Check if sender's wallet exists
      if (!senderWallets || senderWallets.length === 0) {
        return res
          .status(401)
          .json({ error: "Sender's wallet does not exist" });
      }

      // Use the first wallet if there are multiple (you might want to handle multiple wallets differently)
      const senderWallet = senderWallets[0];

      // Check if the wallet has sufficient amount
      if (senderWallet.amount < amount) {
        return res
          .status(401)
          .json({ error: "Insufficient amount in your wallet" });
      }

      // Deduct amount from the sender's wallet
      const updatedSenderWallet = await Wallet.findOneAndUpdate(
        { _id: senderWallet._id },
        { $set: { amount: senderWallet.amount - amount } },
        { new: true }
      );

      if (!updatedSenderWallet) {
        return res
          .status(500)
          .json({ error: "Failed to update sender's wallet" });
      }

      // Find the receiver's wallet
      const receiverWallet = await Wallet.findOne({ user: reciverUserId });

      // Check if receiver's wallet exists
      if (!receiverWallet) {
        return res
          .status(404)
          .json({ error: "Receiver's wallet does not exist" });
      }

      // Add amount to the receiver's wallet
      const updatedReceiverWallet = await Wallet.findOneAndUpdate(
        { _id: receiverWallet._id },
        { $set: { amount: receiverWallet.amount + amount } },
        { new: true }
      );

      if (!updatedReceiverWallet) {
        return res
          .status(500)
          .json({ error: "Failed to update receiver's wallet" });
      }
      const findPost  = await Post.find({_id:sparkId})
      const updatePost = await Post.findByIdAndUpdate({_id:sparkId},{
        $set:{tip:findPost[0].tip + amount }
      })
      console.log('updatePost ====>',updatePost)
      // Respond with success message
      return res.status(200).json({
        message: "Amount transferred successfully",
        senderWallet: updatedSenderWallet,
        receiverWallet: updatedReceiverWallet,
      });
    } catch (error) {
      console.error("Error fetching topics:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while fetching topics" });
    }
  } else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
  res.end(`Post: ${slug.join(", ")}`);
}
