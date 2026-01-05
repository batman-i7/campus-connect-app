'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { College } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function LoginForm() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (role: 'student' | 'admin') => {
    // In a real app, you'd validate the email and password
    const loginEmail = email || (role === 'admin' ? 'admin@example.com' : 'student@example.com');
    login(loginEmail, role);
  };
  
  if (loading) {
     return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                   <Skeleton className="h-8 w-1/2 mx-auto" />
                   <Skeleton className="h-4 w-3/4 mx-auto mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
                <CardFooter>
                     <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
        </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Tabs defaultValue="student" className="w-full max-w-sm">
        <Card>
            <CardHeader className="text-center">
                <College className="mx-auto h-12 w-12 text-primary" />
                <CardTitle className="font-headline text-2xl mt-4">CampusConnect</CardTitle>
                <CardDescription>Sign in to your account</CardDescription>
                <TabsList className="grid w-full grid-cols-2 mt-4">
                    <TabsTrigger value="student">Student</TabsTrigger>
                    <TabsTrigger value="admin">Admin</TabsTrigger>
                </TabsList>
            </CardHeader>

            <TabsContent value="student">
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="student-email">Email</Label>
                        <Input id="student-email" type="email" placeholder="student@example.com" onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="student-password">Password</Label>
                        <Input id="student-password" type="password" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" onClick={() => handleLogin('student')} disabled={loading}>
                        {loading ? 'Signing In...' : 'Sign In as Student'}
                    </Button>
                </CardFooter>
            </TabsContent>

            <TabsContent value="admin">
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="admin-email">Email</Label>
                        <Input id="admin-email" type="email" placeholder="admin@example.com" onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-password">Password</Label>
                        <Input id="admin-password" type="password" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" onClick={() => handleLogin('admin')} disabled={loading}>
                        {loading ? 'Signing In...' : 'Sign In as Admin'}
                    </Button>
                </CardFooter>
            </TabsContent>
        </Card>
      </Tabs>
    </div>
  );
}
