import SplitText from "./SplitText";
import '../stylings/Menu.css'
export const Menu = () => {
  const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};
  return (
    <>
    <SplitText
  text="WELCOME TO MENU"
  className="text-2xl font-semibold text-center"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>
   <div>
    <div className="imagesoffood">
      <img src="/Users/mridulbansal/Downloads/NIRMAAN2/foodieworld/src/images/burger.jpeg" alt="burger" />
      <h1>burger</h1>
    </div>
    <div className="imagesoffood">
      <img src="/Users/mridulbansal/Downloads/NIRMAAN2/foodieworld/src/images/Gemini_Generated_Image_bjqbw2bjqbw2bjqb.png" alt="" />
      <h1>burger</h1>
    </div>
    <div className="imagesoffood">
      <img src="/Users/mridulbansal/Downloads/NIRMAAN2/foodieworld/src/images/WhatsApp Image 2025-09-20 at 18.38.47.jpeg" alt="" />
      <h1>burger</h1>
    </div>
    <div className="imagesoffood">
      <img src="/Users/mridulbansal/Downloads/NIRMAAN2/foodieworld/src/images/WhatsApp Image 2025-09-20 at 18.39.01.jpeg" alt="" />
      <h1>burger</h1>
    </div>
    <div className="imagesoffood">
      <img src="/Users/mridulbansal/Downloads/NIRMAAN2/foodieworld/src/images/WhatsApp Image 2025-09-20 at 18.39.39.jpeg" alt="" />
      <h1>burger</h1>
    </div>

   </div>

    </>
  )
}
