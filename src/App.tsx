import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (<>  <Toaster position="top-right" toastOptions={{
    duration: 4000, 
  }} />

   <BrowserRouter>

   <AppRoutes/>
   </BrowserRouter></>
  );
};

export default App;