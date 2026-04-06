import React from 'react';

export function Footer() {
  return (
    <footer className="py-12 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <span className="text-lg font-bold text-primary">NeuroBuddy AI</span>
            <p className="text-sm text-muted-foreground max-w-xs">
              Supporting neurodiverse learners worldwide with accessible AI education tools.
            </p>
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} NeuroBuddy AI. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/60 italic">
              Made with Emergent
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}