import Section2 from "../utils/Section2";
import Section1 from "../utils/Section1";
import Secton3 from "../utils/Secton3";
import Section4 from "../utils/Section4";
import Section5 from "../utils/Section5";
import Section6 from "../utils/Section6";
import Section7 from "../utils/Section7";
import Section9 from "../utils/Section9";
import Section8 from "../utils/Section8";
import Section10 from "../utils/Section10";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="absolute top-0 h-[140dvh]">
      <Section1 />
      <div className="relative z-10 md:bottom-7 bottom-16 mx-2">
        <Section2 />
      </div>
      <Secton3/>
      <Section4/>
      <Section5/>
      <Section6/>
      <Section7/>
      <Section9/>
      <Section8/>
      <div className="h-22"></div>
      <Section10/>
      <Footer/>
    </div>
  );
};

export default Home;
