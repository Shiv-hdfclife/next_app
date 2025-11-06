import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { verifyPassword, findUserByEmail } from './users';


export const authOptions: NextAuthOptions = {
session: {
strategy: 'jwt'
},
providers: [
CredentialsProvider({
id: 'credentials',
name: 'Credentials',
credentials: {
email: { label: 'Email', type: 'email' },
password: { label: 'Password', type: 'password' }
},
async authorize(credentials) {
if (!credentials) return null;
const user = await verifyPassword(credentials.email, credentials.password);
if (!user) return null;
// return a minimal user object
return { id: user.id, email: user.email, name: user.name || user.email, role: user.role } as any;
}
}),
GoogleProvider({
clientId: process.env.GOOGLE_CLIENT_ID || '',
clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
})
],
callbacks: {
async jwt({ token, user, account }) {
// On initial sign in, `user` is available.
if (user) {
token.role = (user as any).role || 'user';
}
return token;
},
async session({ session, token }) {
// Make role available on session
(session as any).user.role = (token as any).role || 'user';
return session;
}
},
pages: {
signIn: '/signin',
// signOut: '/signout'
},
secret: process.env.NEXTAUTH_SECRET
};