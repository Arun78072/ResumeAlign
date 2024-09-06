import NextAuth from 'next-auth'
import connectMongoDB from "@/lib/mongodb";
import GoogleProvider from 'next-auth/providers/google'
import User from '@/models/user'
import Wallet from '@/models/wallet';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // ...add more providers here
  ],
  session: {
    jwt: true,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
  },
  callbacks: {
    async signIn({ user }) {
      console.log('user ======>',user)
      try {
        await connectMongoDB();
        let existingUser = await User.findOne({ email: user.email });
        if (!existingUser) {
          existingUser = await User.create({
            name: user.name,
            email: user.email,
            image: user.image,
          });
        }
        // Also Create wallet 
        const newWallet = await Wallet.create({
          user: existingUser._id,  // Linking the wallet to the user
          amount: 0,       // Initialize wallet amount, modify as needed
        });
  
        existingUser.wallet = newWallet._id;
        await existingUser.save();

        user.id = existingUser._id.toString();
      } catch (e) {
        console.log(e)
      }
      
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.sub;
      return session;
    },
  },
  pages: {
    error: '/access-denied', 
  },
}

export default NextAuth(authOptions)
