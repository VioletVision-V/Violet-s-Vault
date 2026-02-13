const videos = ["PoIpnlOvZ7I","MB-jyy73IE4"];
let current = 0;

setInterval(() => {
  current = (current + 1) % videos.length;
  document.getElementById("bgVideo").src =
    `https://www.youtube.com/embed/${videos[current]}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videos[current]}`;
}, 15000);

function toggleDropdown(id){
  const box = document.getElementById(id);
  box.style.display =
    box.style.display === "block" ? "none" : "block";
}

function toggleSection(id){
  const section = document.getElementById(id);
  section.style.display =
    section.style.display === "block" ? "none" : "block";
}

/* Typewriter */
const aboutBtn = document.getElementById("aboutBtn");
const aboutText = document.getElementById("aboutText");

const aboutContent = `I originally quit playing Gorilla Tag, but one of my friends got me back into it.
I started joining the fan code Sava for a few months. I made some friends, got involved in some drama, 
and eventually decided to step back for a bit to work on myself before I became a toxic person.
I did a lot of things I’m not proud of, but I learned from them.

After about two months, I focused on improving myself, went to therapy, and actually started making progress.
I’ve always believed in God, and now I’m really trying to follow Him and grow into a better person every day.

Now I’m an intermediate thumbnail designer, mostly using Photoshop and Blender.
I’ve been exploring 3D modeling, animation, making websites, and learning UI/After Effects.

My YouTube started with edits for friends, but now I’m making content I’m proud of and pushing my skills further.

When I’m not designing, I like rollerblading, hanging out with friends, and staying busy.
I’m always trying to get better, learn more, and connect with people who love creating as much as I do.`;

aboutBtn.addEventListener("click", () => {
  aboutText.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    if (i < aboutContent.length) {
      aboutText.textContent += aboutContent[i];
      i++;
    } else {
      clearInterval(interval);
    }
  }, 18);
});