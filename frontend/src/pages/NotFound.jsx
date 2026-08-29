import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold text-brand-blue mb-2">404</p>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">Page not found</h1>
        <p className="text-slate-500 mb-6">The page you're looking for doesn't exist or was moved.</p>
        <Link to="/" className="btn-primary">Back to home</Link>
      </div>
    </div>
  );
}
