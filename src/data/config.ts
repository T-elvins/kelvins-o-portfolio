const config = {
  title: "Kelvins Ontiri | Full-Stack Developer & Digital Product Designer",
  description: {
    long: "Explore the portfolio of Kelvins Ontiri, a full-stack developer and DevOps enthusiast who designs and ships production-ready web & mobile products — from fintech apps and e-commerce platforms to verified marketplaces and corporate websites. Hands-on experience deploying & automating workflows and working with clients worldwide. Strong analytical skills, effective communication, and a team-oriented approach to driving process improvements and delivering results.",
    short:
      "Discover the portfolio of Kelvins Ontiri — a full-stack developer building fast, beautiful, real-world products in fintech, e-commerce, marketplaces and more.",
  },
  keywords: [
    "kelvins",
    "kelvins ontiri",
    "kelvins portfolio",
    "portfolio",
    "full-stack developer",
    "DevOps",
    "Development",
    "Database",
    "DebitHub",
    "BelieveInABlessed",
    "DriveWise Kenya",
    "Jewelry Website",
    "Finance me",
    "creative technologist",
    "web development",
    "mobile app development",
    "e-commerce websites",
    "fintech apps",
    "interactive websites",
    "AWS",
    "DevSecOps",
    "AIOps",
    "Azure",
  ],
  author: "kelvins",
  email: "kelvins200k@gmail.com",
  // WhatsApp chats go to the new line. Calls can reach either number.
  whatsapp: "254100762354",
  phones: [
    { label: "+254 748 446 765", tel: "+254748446765" },
    { label: "+254 100 762 354", tel: "+254100762354" },
  ],
  site: "https://kelvins-dev-portfolio.vercel.app",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },

  social: {
    instagram: "#",
    github: "#",
    linkedin: "#",
    twitter: "https://twitter.com/yourusername", 
  },
};


export { config };
