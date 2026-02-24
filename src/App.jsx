import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <div className="mx-20 my-3">
      <Header />
      <AppRoutes />
      <Footer/>
    </div>
  );
};
export default App;
