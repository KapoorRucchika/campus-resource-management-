
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import LoginForm from "@/components/LoginForm";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

const Login = () => {
  const [showCredentials, setShowCredentials] = useState(false);
  const [activeTab, setActiveTab] = useState("signin");
  
  // Pre-registered student accounts
  const registeredStudents = [
    { id: "CSI001", email: "student1@csi.edu", password: "CSI2023!" },
    { id: "CSI002", email: "student2@csi.edu", password: "CSI2023!" },
    { id: "CSI003", email: "student3@csi.edu", password: "CSI2023!" },
    { id: "CSI004", email: "student4@csi.edu", password: "CSI2023!" },
    { id: "CSI005", email: "student5@csi.edu", password: "CSI2023!" },
    { id: "CSI006", email: "student6@csi.edu", password: "CSI2023!" },
    { id: "CSI007", email: "student7@csi.edu", password: "CSI2023!" },
    { id: "CSI008", email: "student8@csi.edu", password: "CSI2023!" },
    { id: "CSI009", email: "student9@csi.edu", password: "CSI2023!" },
    { id: "CSI010", email: "student10@csi.edu", password: "CSI2023!" },
    { id: "CSI011", email: "student11@csi.edu", password: "CSI2023!" },
    { id: "CSI012", email: "student12@csi.edu", password: "CSI2023!" },
    { id: "CSI013", email: "student13@csi.edu", password: "CSI2023!" },
    { id: "CSI014", email: "student14@csi.edu", password: "CSI2023!" },
    { id: "CSI015", email: "student15@csi.edu", password: "CSI2023!" },
    { id: "CSI016", email: "student16@csi.edu", password: "CSI2023!" },
    { id: "CSI017", email: "student17@csi.edu", password: "CSI2023!" },
    { id: "CSI018", email: "student18@csi.edu", password: "CSI2023!" },
    { id: "CSI019", email: "student19@csi.edu", password: "CSI2023!" },
    { id: "CSI020", email: "student20@csi.edu", password: "CSI2023!" },
  ];
  
  // Function to switch to the signin tab
  const switchToSignInTab = () => {
    setActiveTab("signin");
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-800 via-purple-700 to-pink-600 animate-gradient-x">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-pink-300">
              Sign In to CSI Hub
            </h1>
            <p className="mt-2 text-cyan-200 text-lg">Access the CSI Learning & Innovation platform</p>
          </div>
          
          <Card className="bg-gradient-to-br from-white/10 via-purple-500/10 to-pink-500/10 backdrop-blur-md border border-white/20 shadow-xl shadow-pink-500/10">
            <CardContent className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 bg-gradient-to-r from-indigo-600/50 to-pink-600/50 rounded-lg p-1">
                  <TabsTrigger 
                    value="signin" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white"
                  >
                    Sign In
                  </TabsTrigger>
                  <TabsTrigger 
                    value="students" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white"
                  >
                    Registered Students
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="signin">
                  <LoginForm />
                </TabsContent>
                
                <TabsContent value="students">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white flex items-center">
                        <Users className="h-4 w-4 mr-2 text-cyan-300" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-300">
                          20 Registered Students
                        </span>
                      </h3>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCredentials(!showCredentials)}
                        className="text-xs bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border-cyan-400/30 hover:bg-gradient-to-r hover:from-cyan-500/50 hover:to-purple-500/50 text-white"
                      >
                        {showCredentials ? "Hide Credentials" : "Show Credentials"}
                      </Button>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-900/30 to-purple-800/30 p-4 rounded-md border border-blue-500/20 animate-pulse">
                      <p className="text-sm text-cyan-200 mb-2">
                        These are test accounts for demonstration purposes.<br />
                        Click "Show Credentials" to view login details.
                      </p>
                    </div>
                    
                    {showCredentials && (
                      <div className="max-h-60 overflow-y-auto rounded-md border border-cyan-400/30 bg-gradient-to-br from-blue-900/50 to-purple-900/50">
                        <table className="w-full text-xs">
                          <thead className="bg-gradient-to-r from-cyan-600/50 to-pink-600/50">
                            <tr>
                              <th className="p-2 text-left text-white">ID</th>
                              <th className="p-2 text-left text-white">Email</th>
                              <th className="p-2 text-left text-white">Password</th>
                            </tr>
                          </thead>
                          <tbody>
                            {registeredStudents.map((student, index) => (
                              <tr key={student.id} className={index % 2 === 0 ? "bg-blue-800/20" : "bg-purple-800/20"}>
                                <td className="p-2 text-cyan-100">{student.id}</td>
                                <td className="p-2 text-pink-100">{student.email}</td>
                                <td className="p-2 text-yellow-100 font-mono">{student.password}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    <div className="mt-6 text-center">
                      <p className="text-sm text-cyan-200 mb-4">
                        Want to use these accounts for testing?<br />
                        Go to the Sign In tab and enter any of the credentials.
                      </p>
                      <Button 
                        variant="default" 
                        onClick={switchToSignInTab}
                        className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-purple-500/20"
                      >
                        Back to Sign In
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          
          <div className="text-center">
            <p className="text-sm text-cyan-300">
              By signing in, you agree to our 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-300 mx-1">
                Terms of Service
              </span> 
              and 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-cyan-300 mx-1">
                Privacy Policy
              </span>
            </p>
          </div>
        </div>
      </div>
      
      <footer className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-pink-300 mb-4">
            CSI Learning & Innovation Hub
          </h3>
          <p className="mb-4">Join our community of tech innovators and learners</p>
          <p className="text-sm text-cyan-200">&copy; {new Date().getFullYear()} CSI Learning & Innovation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Login;
