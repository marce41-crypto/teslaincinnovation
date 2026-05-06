import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Heart, Share2, MoreHorizontal, User, Send, X, Image as ImageIcon, Activity, Filter, TrendingUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/AuthContext';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';

export default function CommunityPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'posts'),
      orderBy('timestamp', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPosts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate().toISOString() || new Date().toISOString()
      }));
      setPosts(fetchedPosts);
      setIsLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'posts');
    });

    return () => unsubscribe();
  }, []);

  const handleCreatePost = async () => {
    if (!content.trim() || !user) return;
    setIsSubmitting(true);
    
    try {
      await addDoc(collection(db, 'posts'), {
        userId: user.id,
        authorName: user.name,
        authorHandle: `@${user.name.toLowerCase().replace(/ /g, '_')}`,
        content: content,
        likes: 0,
        comments: 0,
        timestamp: serverTimestamp()
      });

      setContent('');
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error creating post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-24 min-h-screen bg-neutral-50 flex flex-col items-center">
      <div className="w-full max-w-2xl px-6 py-8 space-y-8">
        <header className="flex items-center justify-between mb-8">
           <h1 className="text-2xl font-bold">Innovation Feed</h1>
           <Button 
            onClick={() => user ? setIsModalOpen(true) : alert('Please sign in to post.')}
            className="rounded-full bg-tesla-black text-white px-6"
           >
             New Post
           </Button>
        </header>

        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white w-full max-w-xl rounded-[2rem] shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                  <h2 className="font-bold">Share Innovation</h2>
                  <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)} className="rounded-full">
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <div className="p-6 space-y-4">
                  <Textarea 
                    placeholder="Wether it's clean energy or Mars exploration, what's on your mind?"
                    className="min-h-[150px] border-none shadow-none text-lg resize-none focus-visible:ring-0"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex gap-2">
                       <Button variant="ghost" size="icon" className="rounded-full text-blue-500">
                          <ImageIcon className="w-5 h-5" />
                       </Button>
                    </div>
                    <Button 
                      disabled={isSubmitting || !content.trim()}
                      onClick={handleCreatePost}
                      className="rounded-full bg-blue-600 text-white px-8 font-bold h-12 shadow-lg shadow-blue-600/20"
                    >
                      {isSubmitting ? 'Sharing...' : 'Share Post'}
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-20">
            <Activity className="w-12 h-12 animate-spin mb-4" />
            <p>Scanning Innovation Network...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-neutral-200">
            <p className="text-tesla-gray">The feed is quiet. Be the first to innovate.</p>
          </div>
        ) : (
          posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-sm overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-4 p-4">
                    <Avatar className="w-10 h-10 ring-2 ring-neutral-100">
                      <AvatarFallback className="bg-neutral-900 text-white"><User className="w-5 h-5" /></AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                       <p className="font-bold text-sm">{post.authorName} <span className="font-normal text-tesla-gray opacity-60 ml-1">{post.authorHandle} · {new Date(post.timestamp).toLocaleDateString()}</span></p>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="px-4 pb-4">
                      <p className="text-sm leading-relaxed">{post.content}</p>
                    </div>
                    {post.image && (
                      <div className="aspect-video w-full overflow-hidden">
                        <img 
                          src={post.image} 
                          alt="Post asset" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div className="p-4 flex items-center justify-between border-t border-neutral-50">
                       <div className="flex items-center gap-6">
                          <button className="flex items-center gap-2 text-tesla-gray hover:text-red-500 transition-colors">
                             <Heart className="w-5 h-5" />
                             <span className="text-xs font-medium">{post.likes || 0}</span>
                          </button>
                          <button className="flex items-center gap-2 text-tesla-gray hover:text-blue-500 transition-colors">
                             <MessageSquare className="w-5 h-5" />
                             <span className="text-xs font-medium">{post.comments || 0}</span>
                          </button>
                          <button className="flex items-center gap-2 text-tesla-gray hover:text-green-500 transition-colors">
                             <Share2 className="w-5 h-5" />
                          </button>
                       </div>
                    </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </main>
  );
}
