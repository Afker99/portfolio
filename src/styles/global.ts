import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  :root { 
    font-family: 'Inter', sans-serif; 
    color: #141414; 
    background: #fff; 
    font-synthesis: none; 
    text-rendering: optimizeLegibility; 
  }

  * { 
    box-sizing: border-box; 
    margin: 0; 
    padding:0; 
  }

  html { 
    scroll-behavior: smooth; 
    scroll-padding-top: 32px; 
  }

  body { 
    font-size: 1rem; 
  }
`;
