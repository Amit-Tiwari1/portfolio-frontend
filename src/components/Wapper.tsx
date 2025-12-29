import { useEffect } from "react";
import Back from "./Back";
import Top from "./Top";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

const skillMapping: Record<string, string[]> = {
  WebDev: ["React JS", "Next JS", "Node.js", "MongoDB", "PostgreSQL", "Prisma", "Websocket", "MySQL", "SQL"],
  DevOps: ["Serverless", "Kubernetes", "Control Plane", "Worker Nodes", "Pods", "CI/CD", "Docker", "Prometheus", "Grafana"],
  Web3: ["Public key Cryptography", "Web Wallets", "Solana", "Tokens", "DEX", "AMMs", "EVM", "Bytecode"],
};

function Wapper() {
  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    const bgImages = document.querySelectorAll<HTMLImageElement>("#back img");
    const skillText = document.querySelector("#heroleft h1");
    const rightList = document.querySelector("#heroright ul");
    const skills = Object.keys(skillMapping);

    let currentIndex = 0;

    function updateText(skill: string) {
      if (!skillText || !rightList) return;

      gsap.to(skillText, {
        y: "-100%",
        duration: 0.4,
        onComplete: () => {
          skillText.textContent = skill;
          gsap.set(skillText, { y: "100%" });
          gsap.to(skillText, { y: "0%", duration: 0.4 });
        },
      });

      rightList.innerHTML = skillMapping[skill]
        .map((item) => `<li class="text-sm mb-1 opacity-80">${item}</li>`)
        .join("");

      gsap.fromTo(
        rightList.querySelectorAll("li"),
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, stagger: 0.1, duration: 0.3 }
      );
    }

    function updateImageAndText(skill: string, index: number) {
      updateText(skill);

      bgImages.forEach((img, i) => {
        img.classList.remove("opacity-100", "opacity-0");
        if (i === index) {
          img.classList.add("opacity-100");
          gsap.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1, ease: "power2.inOut" });
        } else {
          img.classList.add("opacity-0");
        }
      });
    }

    updateImageAndText(skills[currentIndex], currentIndex);

    ScrollTrigger.create({
      trigger: "#heroleft",
      start: "top center",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self: any) => {
        const newIndex = Math.floor(self.progress * skills.length);
        if (newIndex !== currentIndex && newIndex < skills.length) {
          currentIndex = newIndex;
          updateImageAndText(skills[currentIndex], currentIndex);
        }
      },
    });

    const wrapper = document.querySelector("#wrapper");

    function handleClick(e: Event) {
      const target = e.target as HTMLElement;

      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("select") ||
        target.closest("#nav")
      ) {
        return;
      }

      currentIndex = (currentIndex + 1) % skills.length;
      updateImageAndText(skills[currentIndex], currentIndex);
    }

    wrapper?.addEventListener("click", handleClick);

    return () => {
      wrapper?.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div id="wrapper" className="w-full h-[80%] relative overflow-hidden">
      <Back />
      <Top />
    </div>
  );
}

export default Wapper;
