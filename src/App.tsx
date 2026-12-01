import CapturePage from "./components/capturePage";
import { useState } from "react";
import ReviewPage from "./components/reviewPage";
import { BrowserRouter , Route , Routes } from "react-router-dom";
const App = () => {
    const [reviewData , setReviewData] = useState<ReceiptData|null >(null)
    interface ReceiptData{
            vendor : string,
            date : string,
            items:[{
                name:string ,
                price: number
            }],
            total : number
    }
    return (
        <BrowserRouter>
              
              <Routes>
                <Route path="/" element ={<CapturePage  setReviewData={setReviewData} />}/>
                <Route path="/reveiwPage" element={<ReviewPage reviewData={reviewData}/>}/>
              </Routes>

             
        
        
        </BrowserRouter>
        
    );
}

export default App;
