import { useEffect, useState } from "react";

function TypingText() {
  const fullText = "Hasibul Game Point";
  const [text, setText] = useState("");

  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      setText(fullText.slice(0, index));
      if (index === fullText.length) clearInterval(interval);
    }, 60); // adjust it for ok i think it lock good on 60

    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-xl">
      {text}
    </p>
  );
}



export default TypingText;
