import './App.css';
import Navbar from './components/navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Blogs from './pages/blogs/Blogs';
import Career from './pages/career/Career';
import Courses from './pages/courses/Courses';
import Graphic from './pages/courses/Graphic';
import Footer from './components/footer/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/graphic' element={<Graphic />} />

        <Route path='/career' element={<Career />} />
        <Route path='/blogs' element={<Blogs />} />
        <Route path='/contact' element={<Contact />} />

      </Routes>
      <Footer />

    </div >

  );
}

export default App;
