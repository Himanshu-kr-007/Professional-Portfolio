import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import AppLayout from "./Components/AppLayout";
import Body from "./Components/Body";
import Skills from "./Components/Skills";
import Certifications from "./Components/Certifications";
import Projects from "./Components/Projects";
import Error from "./Components/Error";  // Make sure you have an Error component
import SecureLogin from "./Components/ProjectComponents/SecureLogin";
import CMT from "./Components/ProjectComponents/CMT";
import PMT from "./Components/ProjectComponents/PMT";
import RabbitTurtle from "./Components/ProjectComponents/RabbitTurtle";
import UserDefinedWebServer from "./Components/ProjectComponents/UserDefinedWebServer";

import Blogs from "./Components/Blogs";
// Jenkins Docs
import Jenkins from "./Components/BlogComponents/Jenkins/Jenkins";
import JenkinsOverview from "./Components/BlogComponents/Jenkins/JenkinsOverview";
import JenkinsBasics from "./Components/BlogComponents/Jenkins/JenkinsBasics";
import JenkinsWebServerSetup from "./Components/BlogComponents/Jenkins/JenkinsWebServerSetup";
import JenkinsMasterSlaveArchitecture from "./Components/BlogComponents/Jenkins/JenkinsMasterSlaveArchitecture";
import JenkinsMasterSlaveArchitectureUsingDocker from "./Components/BlogComponents/Jenkins/JenkinsMasterSlaveArchitectureUsingDocker";
import JenkinsMavenAppDeployment from "./Components/BlogComponents/Jenkins/JenkinsMavenAppDeployment";
import JenkinsPipeline from "./Components/BlogComponents/Jenkins/JenkinsPipeline";
import JenkinsPipelineasCode from "./Components/BlogComponents/Jenkins/JenkinsPipelineasCode";

// Docker Docs
import Docker from "./Components/BlogComponents/Docker/Docker";
import DockerBasic from "./Components/BlogComponents/Docker/DockerBasic";
import DIND from "./Components/BlogComponents/Docker/DIND";
import WebserverSetup from "./Components/BlogComponents/Docker/WebserverSetup";

// Terraform Docs
import Terraform from "./Components/BlogComponents/Terraform/Terraform";
import TerraformCompute from "./Components/BlogComponents/Terraform/TerraformCompute";
import TerraformConcept1 from "./Components/BlogComponents/Terraform/TerraformConcept1";
import TerraformConcept2 from "./Components/BlogComponents/Terraform/TerraformConcept2";
import TerraformModules from "./Components/BlogComponents/Terraform/TerraformModules";
import TerraformWorkflow from "./Components/BlogComponents/Terraform/TerraformWorkflow";

// Cryptography
import Cryptography from "./Components/BlogComponents/Cryptography"
import Ansible from "./Components/BlogComponents/Ansible";
import AWS from "./Components/BlogComponents/AWS";
import APITrigger from "./Components/APITrigger";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/home" replace />,
      },
      {
        path: "/home",
        element: <Body />,
      },
      {
        path: "/skills",
        element: <Skills />,
      },
      {
        path: "/Certifications",
        element: <Certifications />,
      },
      {
        path: "/Projects",
        element: <Projects />,
      },
      {
        path:"/Projects/SecureLogin",
        element:<SecureLogin/>
      },
      {
        path:"/Projects/CMT",
        element:<CMT/>
      },
      {
        path:"/Projects/PMT",
        element:<PMT/>
      },
      {
        path:"/Projects/RabbitTurtle",
        element:<RabbitTurtle/>
      },
      {
        path:"/Projects/user-defined-web",
        element:<UserDefinedWebServer/>
      },
      {
        path: "/Blogs",
        element: <Blogs />,
      },
      {
        path: "/Blogs/Jenkins",
        element: <Jenkins />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsOverview",
        element: <JenkinsOverview />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsBasics",
        element: <JenkinsBasics />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsWebServerSetup",
        element: <JenkinsWebServerSetup />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsMasterSlaveArchitecture",
        element: <JenkinsMasterSlaveArchitecture />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsMasterSlaveArchitectureUsingDocker",
        element: <JenkinsMasterSlaveArchitectureUsingDocker />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsMavenAppDeployment",
        element: <JenkinsMavenAppDeployment />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsPipeline",
        element: <JenkinsPipeline />,
      },
      {
        path: "/Blogs/Jenkins/JenkinsPipelineasCode",
        element: <JenkinsPipelineasCode />,
      },
      {
        path: "/Blogs/Docker",
        element: <Docker />,
      },
      {
        path: "/Blogs/Docker/DockerBasic",
        element: <DockerBasic />,
      },
      {
        path: "/Blogs/Docker/DIND",
        element: <DIND />,
      },
      {
        path: "/Blogs/Docker/WebserverSetup",
        element: <WebserverSetup />,
      },
      {
        path: "/Blogs/Terraform",
        element: <Terraform />,
      },
      {
        path: "/Blogs/Terraform/TerraformCompute",
        element: <TerraformCompute />,
      },
      {
        path: "/Blogs/Terraform/TerraformWorkflow",
        element: <TerraformWorkflow />,
      },
      {
        path: "/Blogs/Terraform/TerraformModules",
        element: <TerraformModules />,
      },
      {
        path: "/Blogs/Terraform/TerraformConcept1",
        element: <TerraformConcept1 />,
      },
      {
        path: "/Blogs/Terraform/TerraformConcept2",
        element: <TerraformConcept2 />,
      },
      {
        path: "/Blogs/Cryptography",
        element: <Cryptography />,
      },
      {
        path: "/Blogs/AWS",
        element: <AWS />,
      },   
      {
        path: "/Blogs/Ansible",
        element: <Ansible />,
      },      
      {
        path: "/APITrigger",
        element: <APITrigger />,
      },    
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);


function App() {
  return (
    <RouterProvider router={appRouter} />
  );
}

export default App
