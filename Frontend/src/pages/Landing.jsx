import Navbar from '../components/layout/Navbar.jsx'
import Hero from "../components/layout/Hero.jsx"
import CourseSection from '../components/layout/CourseSection'
export default function Landing(){
    return(
        <div className='flex flex-col'>
        <Navbar />
        <Hero />
        <CourseSection/>
        </div>
    )   
}