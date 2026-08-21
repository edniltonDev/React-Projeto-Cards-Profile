import React from 'react';
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import styles from "./profile.module.css";

export function Profile(props) {
  return (
    <div className={styles.container}>

      <img src={props.avatar} alt={props.name} className={styles.avatar}/>
      <h2 className={styles.name}>{props.name}</h2>
      <div className={styles.info}>{props.bio}</div>
      <div className={styles.info}>{props.phone}</div>
      <div className={styles.info}>{props.email}</div>
      <div className={styles.links}>

        <a href={props.githubUrl} 
          target='_blank' 
          rel="noreferrer noopener" 
          className={props.theme === "male" ? styles.linkButtonMale : styles.linkButton}>
          <AiFillGithub className={styles.icon}/>
          Github
        </a>

        <a href={props.linkedinUrl} 
          target='_blank' 
          rel="noreferrer noopener" 
          className={props.theme === "male" ? styles.linkButtonMale : styles.linkButton}>
          <FaLinkedin className={styles.icon}/>
          Linkedin
        </a>
        <a href={props.instagramUrl} 
          target='_blank' 
          rel="noreferrer noopener" 
          className={props.theme === "male" ? styles.linkButtonMale : styles.linkButton}>
          <FaInstagram className={styles.icon}/>
          Instagram
        </a>
      </div>
    </div>
  )
}
// noreferer é para o mavegador não mostrar de onde veio a informação no cabeçalho da url
        // Avatar="https://randomuser.me/api/portraits/women/44.jpg"
        // name="Anna Caroline Dias"
        // bio="esenvolvedora FullStack"
        // phone="+5511998654321"
        // email="ana.carol.dias@email.com"
        // githubUrl="http://github.com"
        // linkedinUrl="https://linkedin.com/login/pt"
        // instagramUrl="https://instagram.com/"

// import { AiFillGithub,  FaLinkedin, FaInstagram } from "react-icons/fa";
// <FaInstagram />
// <FaLinkedin />
// <AiFillGithub />