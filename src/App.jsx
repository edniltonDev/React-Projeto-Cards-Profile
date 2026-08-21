import React from 'react'
import { Header } from './components/header/Header'
import "./global.css"
import { Footer } from './components/footer/Footer'
import { Profile } from './components/profile/Profile'


export function App() {
  return (
    <>
      <Header />
      <div className="app">
        <Profile 
        avatar="https://randomuser.me/api/portraits/men/32.jpg"
        name="João Souza"
        bio="Engenheiro"
        phone="+5511998652222"
        email="ajoao.en@email.com"
        githubUrl="http://github.com"
        linkedinUrl="https://linkedin.com/login/pt"
        instagramUrl="https://instagram.com/"
        theme="male"
        />
      
      <Profile 
        avatar="https://randomuser.me/api/portraits/women/44.jpg"
        name="Anna Caroline Dias"
        bio="esenvolvedora FullStack"
        phone="+5511998654321"
        email="ana.carol.dias@email.com"
        githubUrl="http://github.com"
        linkedinUrl="https://linkedin.com/login/pt"
        instagramUrl="https://instagram.com/"
        />
        <Profile 
        avatar="https://randomuser.me/api/portraits/women/55.jpg"
        name="Rose gonçalves"
        bio="Desenvolvedora frontend"
        phone="+5511998653333"
        email="rose.bs@email.com"
        githubUrl="http://github.com"
        linkedinUrl="https://linkedin.com/login/pt"
        instagramUrl="https://instagram.com/"
        />
        <Profile 
        avatar="https://randomuser.me/api/portraits/men/65.jpg"
        name="Théo Gomes"
        bio="Desenvolvedor frontend"
        phone="+5511998654444"
        email="theo.g@email.com"
        githubUrl="http://github.com"
        linkedinUrl="https://linkedin.com/login/pt"
        instagramUrl="https://instagram.com/"
        theme="male"
        />
        <Profile 
        avatar="https://randomuser.me/api/portraits/women/56.jpg"
        name="Bethe Smith"
        bio="Desenvolvedora frontend"
        phone="+5511998653333"
        email="rose.bs@email.com"
        githubUrl="http://github.com"
        linkedinUrl="https://linkedin.com/login/pt"
        instagramUrl="https://instagram.com/"
        />
        <Profile 
        avatar="https://randomuser.me/api/portraits/men/90.jpg"
        name="Jhon Jhon"
        bio="Desenvolvedor frontend"
        phone="+5511998654444"
        email="theo.g@email.com"
        githubUrl="http://github.com"
        linkedinUrl="https://linkedin.com/login/pt"
        instagramUrl="https://instagram.com/"
        theme="male"
        />
      </div>
      <Footer />
    </>
  )
}

