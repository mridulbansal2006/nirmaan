import React from 'react'
import '../stylings/Home.css'
import { IoMdContact } from "react-icons/io";

export const Home = () => {
  const pdfdownload=()=>{
    const pdfUrl = '/Users/mridulbansal/Downloads/NIRMAAN2/foodieworld/src/data.pdf'
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'data.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  }
  return (
    <>
    <div id='bagroundimage'>
      <h1 id='text'>The Korean Taste</h1>
      <div id='maintextbox'>
        <h1> Related to The Korean Taste, Sadashiv Peth</h1>
        <br />
        <p id='paragraph'>
         
Restaurants in Pune, Pune Restaurants, Sadashiv Peth restaurants, Best Sadashiv<br/> Peth restaurants, Deccan & Peths restaurants,<br/> Order food online in Sadashiv Peth, Order food online in Pune, New Year Parties in <br/>Pune, Christmas' Special in Pune
        </p>
      </div>
      <p id='homepagetext'>Kasba Vishram Bagh, Navi Peth, Ganjave Chowk, <br/> Lal Bahadur Shastri Road, Sadashiv Peth, Pune</p>
      <h3 id='homepagecontact'><IoMdContact /> +918678965413</h3>
      
      <button id='downloadmenu' onClick={pdfdownload}>download menu</button>
    </div>
    </>
  )
}

