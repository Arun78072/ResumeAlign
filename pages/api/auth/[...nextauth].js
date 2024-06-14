import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import { getCollection } from '../../../lib/mongodb'
import { serialize } from 'cookie'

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
      // Connect to the database
      try {
        const collection = await getCollection('users');
        const existingUser = await collection.findOne({ email: user.email });
        if (!existingUser) {
          await collection.insertOne({user,token:''});
        }
        console.log(existingUser)
      } catch (e) {
        console.log(e)
      }
      return true
    },
    async jwt({ token, user }) {
      // Persist the user ID to the token right after signin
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
