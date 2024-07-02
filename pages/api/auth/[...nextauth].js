import NextAuth from 'next-auth'
import connectMongoDB from "@/lib/mongodb";
import GoogleProvider from 'next-auth/providers/google'
import User from '@/models/user'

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
      try {
        await connectMongoDB();
        const existingUser = await User.findOne({ email: user.email });
        if (!existingUser) {
          await User.create({...user});
        }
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
      console.log('token >>>>', token.sub);
      console.log('session >>>>', session);
      session.user.id = token.sub;
      return session;
    },
  },
  pages: {
    error: '/access-denied', 
  },
}

export default NextAuth(authOptions)
