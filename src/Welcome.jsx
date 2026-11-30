import TextType from './TextType';
import './welcome.css';

export default function Welcome() {
  return <TextType as="h1" text={['WELCOME TO MY BLOG', '欢迎来到我的博客']}
    className="home-greeting" textColors={['#000000']} cursorColor="#000000"
    typeEffect="fade" cursorStyle="bar" cursorBlinkDuration={0.55}
    variableSpeed={{ min: 10, max: 85 }} deletingSpeed={25} pauseDuration={2000}
    deleteMode="backspace" loop />;
}
