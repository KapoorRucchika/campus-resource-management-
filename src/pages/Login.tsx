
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-900 to-purple-700">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">Sign In to CSI Hub</h1>
            <p className="mt-2 text-purple-200">Access the CSI Learning & Innovation platform</p>
          </div>
          
          <Card className="bg-white/10 backdrop-blur-md border border-purple-300/20">
            <CardContent className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 bg-purple-700/30">
                  <TabsTrigger value="signin" className="data-[state=active]:bg-purple-500">Sign In</TabsTrigger>
                  <TabsTrigger value="students" className="data-[state=active]:bg-purple-500">Registered Students</TabsTrigger>
                </TabsList>
                
                <TabsContent value="signin">
                  <LoginForm />
                </TabsContent>
                
                <TabsContent value="students">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        <span>20 Registered Students</span>
                      </h3>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCredentials(!showCredentials)}
                        className="text-xs bg-purple-600/30 border-purple-400/30 hover:bg-purple-600/50 text-white"
                      >
                        {showCredentials ? "Hide Credentials" : "Show Credentials"}
                      </Button>
                    </div>
                    
                    <div className="bg-purple-800/30 p-3 rounded-md border border-purple-600/30">
                      <p className="text-sm text-purple-200 mb-2">
                        These are test accounts for demonstration purposes.<br />
                        Click "Show Credentials" to view login details.
                      </p>
                    </div>
                    
                    {showCredentials && (
                      <div className="max-h-60 overflow-y-auto rounded-md border border-purple-600/30">
                        <table className="w-full text-xs">
                          <thead className="bg-purple-700/50">
                            <tr>
                              <th className="p-2 text-left text-white">ID</th>
                              <th className="p-2 text-left text-white">Email</th>
                              <th className="p-2 text-left text-white">Password</th>
                            </tr>
                          </thead>
                          <tbody>
                            {registeredStudents.map((student, index) => (
                              <tr key={student.id} className={index % 2 === 0 ? "bg-purple-800/30" : "bg-purple-800/10"}>
                                <td className="p-2 text-purple-100">{student.id}</td>
                                <td className="p-2 text-purple-100">{student.email}</td>
                                <td className="p-2 text-purple-100 font-mono">{student.password}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    <div className="mt-4 text-center">
                      <p className="text-sm text-purple-200 mb-3">
                        Want to use these accounts for testing?<br />
                        Go to the Sign In tab and enter any of the credentials.
                      </p>
                      <Button 
                        variant="default" 
                        onClick={switchToSignInTab}
                        className="w-full bg-purple-500 hover:bg-purple-600"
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
            <p className="text-sm text-purple-300">
              By signing in, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
      
      <footer className="bg-purple-900 text-white py-8">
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

