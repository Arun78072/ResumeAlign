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
  secret: process.env.NEXT_PUBLIC_SECRET,
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 3 * 24 * 60 * 60, // 3 days
      },
    },
  },
  callbacks: {
    async signIn({ user }) {
      console.log('callbacksuser ====>',user)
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
      // Add user ID to session
      if (token) {
        session.user.id = token.id;
      }
      return session;
    },
  },
  pages: {
    error: '/access-denied', // Use the custom error page
  },
}

export default NextAuth(authOptions)
