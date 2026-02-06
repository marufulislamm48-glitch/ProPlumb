import Hero from '../components/Hero';
import Services from '../components/Services';
import BookingForm from '../components/BookingForm';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import ServiceAreas from '../components/ServiceAreas';

const Home = () => {
    return (
        <>
            <Hero />
            <Services />
            <WhyChooseUs />
            <BookingForm />
            <Testimonials />
            <ServiceAreas />
        </>
    );
};

export default Home;
