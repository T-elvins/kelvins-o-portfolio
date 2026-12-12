import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./style.module.scss";
import { height } from "../anim";
import Body from "./body/body";
import Footer from "./footer/footer";
import Image from "./image/image";

import { links } from "@/components/header/config";
import { config } from "@/data/config";

interface IndexProps {
  setIsActive: (isActive: boolean) => void;
}

interface SelectedLinkState {
  isActive: boolean;
  index: number;
}

const Index: React.FC<IndexProps> = ({ setIsActive }) => {
  const [selectedLink, setSelectedLink] = useState<SelectedLinkState>({
    isActive: false,
    index: 0,
  });

  return (
    <motion.div
      variants={height}
      initial="initial"
      animate="enter"
      exit="exit"
      className={styles.nav}
      data-lenis-prevent
    >
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <Body
            links={links}
            selectedLink={selectedLink}
            setSelectedLink={setSelectedLink}
            setIsActive={setIsActive}
          />
          <div className={styles.cta}>
            <a
              href={`https://wa.me/${config.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground text-background px-4 py-2 text-sm font-mono"
            >
              WhatsApp me
            </a>
            <a
              href={`tel:${config.phones[0].tel}`}
              className="rounded-full border border-border px-4 py-2 text-sm font-mono"
            >
              Call
            </a>
          </div>
        </div>
        <Image
          src={links[selectedLink.index].thumbnail}
          isActive={selectedLink.isActive}
        />
        {/* <p>{links[selectedLink.index].thumbnail}</p> */}
      </div>
    </motion.div>
  );
};

export default Index;
