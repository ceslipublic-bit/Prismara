import React from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { User, Mail } from 'lucide-react';

const ProfilePage = () => {
  const { currentUser } = useAuth();

  return (
    <>
      <Helmet>
        <title>Profile - Prismara</title>
        <meta name="description" content="Manage your Prismara account settings" />
      </Helmet>

      <div className="min-h-screen bg-background py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-fluid-heading font-display font-bold uppercase tracking-tighter text-foreground mb-12 mix-blend-difference">Profile Details</h1>

          <div className="glass-panel p-8 md:p-12 border-white/5 border hover:border-white/10 transition-colors">
            <div className="flex items-center gap-8 mb-12 border-b border-white/10 pb-12">
              <div className="w-28 h-28 bg-accent/20 border border-accent/50 rounded-none flex items-center justify-center">
                <span className="text-5xl font-display font-bold text-accent">
                  {currentUser?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <div>
                <h2 className="text-3xl font-display font-bold uppercase tracking-tight text-foreground mb-2">{currentUser?.name || 'User'}</h2>
                <p className="text-muted-foreground font-light text-lg">{currentUser?.email}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/5">
                <User className="w-6 h-6 text-accent" />
                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-1">Name</p>
                  <p className="font-light text-lg text-foreground">{currentUser?.name || 'Not set'}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/5">
                <Mail className="w-6 h-6 text-accent" />
                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-1">Email</p>
                  <p className="font-light text-lg text-foreground">{currentUser?.email}</p>
                </div>
              </div>

              {currentUser?.role && (
                <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/5">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-1">Access Level</p>
                    <p className="font-light text-lg text-foreground capitalize tracking-wide">{currentUser.role}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;