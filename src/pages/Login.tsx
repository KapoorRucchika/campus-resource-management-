
import React from "react";
import Navbar from "@/components/Navbar";
import LoginForm from "@/components/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-purple-700">Sign In to CSI Hub</h1>
            <p className="mt-2 text-gray-600">Access the CSI Learning & Innovation platform</p>
          </div>
          
          <LoginForm />
        </div>
      </div>
      
      <footer className="bg-purple-700 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-white mb-4">CSI Learning & Innovation Hub</h3>
          <p className="mb-4">Join our community of tech innovators and learners</p>
          <p className="text-sm">&copy; {new Date().getFullYear()} CSI Learning & Innovation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Login;
