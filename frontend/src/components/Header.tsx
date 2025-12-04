import { useNavigate } from "react-router-dom";
import { Button, Image} from '@mantine/core'
import Logo from '../assets/logo-type-blue.png'
import '../App.css'


export default function About()
{
    const navigate = useNavigate();
   return (
    <div>
        <div>
        <Image
          className="logo"
          src={Logo}
          onClick={() => navigate("/opening")}
        />
      </div>
        <Button onClick={() => navigate("/home")}>home</Button>
        <Button onClick={() => navigate("/about")}>about</Button>
        <Button onClick={() => navigate("/projects")}>projects</Button>
    </div>
   );
}