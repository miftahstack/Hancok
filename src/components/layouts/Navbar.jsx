// Own Components
import Container from "../Container";
import Flex from "../Flex";
// import Image from "../Image";
// Own Components

// React Icons
import { FaGlobe } from "react-icons/fa";
import { FaSignInAlt } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
// React Icons

const Navbar = () => {
   return (
      <>
         <section>
            <Container>
               <Flex className={`justify-between p-4`}>
                  <div className="">
                     {/* <Image /> */}
                  </div>
                  <div className="">
                     <ul className="flex items-center gapx-x-4">
                        <li>Home</li>
                        <li>About US</li>
                        <li>Tornament</li>
                        <li>Store</li>
                        <li>Team</li>
                        <li>FAQ</li>
                        <li>Contact Us</li>
                     </ul>
                  </div>
                  <div className="flex items-center">
                     <FaGlobe />
                     <div className="flex items-center gap-x-2 ml-2">
                        <span>Sign In</span>
                        <FaSignInAlt />
                     </div>
                     <FaSearch />
                  </div>
               </Flex>
            </Container>
         </section>
      </>
   )
}

export default Navbar