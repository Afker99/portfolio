import { useState } from "react";
import styled from "styled-components";

const Nav = styled.nav`
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 3rem;

  @media (max-width: 600px) {
    padding: 1rem;
  }
`;

const NavItem = styled.a`
  color: #404040;
  text-decoration: none;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  transition: all 0.2s;

  :hover {
    color: #141414;
  }

  @media (max-width: 600px) {
    font-size: 1.5rem;
    font-weight: 300;
    text-transform: capitalize;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: 600px) {
    display: none;
  }
`;

const HamburgerMenu = styled.div<{ $open: boolean }>`
  z-index: 1000;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  display: none;
  position: fixed;
  top: 1rem;

  background-color: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 1rem;

  @media (max-width: 600px) {
    display: flex;
  }

  div {
    width: 70%;
    height: 1px;
    background-color: #151515;
    position: absolute;
    transition: transform 0.2s;
  }

  .top {
    transform: ${({ $open }) => ($open ? "rotate(45deg)" : "translateY(-4px)")};
  }

  .bottom {
    transform: ${({ $open }) => ($open ? "rotate(-45deg)" : "translateY(4px)")};
  }
`;

const FullScreenMenus = styled.div<{ $open: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
  justify-content: center;

  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});

  transition: all 0.4s ease-in;

  @media (min-width: 601px) {
    display: none;
  }

  @keyframes slideIn {
    0% {
      transform: translateX(-100%);
    }

    100% {
      transform: translateX(0);
    }
  }
`;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Nav aria-label="Page sections">
      <NavLinks id="homepage-section-links">
        <NavItem href="#projects">Recent projects</NavItem>
        <NavItem href="#about">About me</NavItem>
        <NavItem href="#education">Education</NavItem>
      </NavLinks>
      <HamburgerMenu
        $open={isOpen}
        onClick={() => setIsOpen((state) => !state)}
      >
        <div className="top"></div>
        <div className="bottom"></div>
      </HamburgerMenu>

      {isOpen && (
        <FullScreenMenus $open={isOpen}>
          <NavItem
            href="#projects"
            onClick={() => setIsOpen((state) => !state)}
          >
            Recent projects
          </NavItem>
          <NavItem href="#about" onClick={() => setIsOpen((state) => !state)}>
            About me
          </NavItem>
          <NavItem
            href="#education"
            onClick={() => setIsOpen((state) => !state)}
          >
            Education
          </NavItem>
        </FullScreenMenus>
      )}
    </Nav>
  );
}

export default Navbar;
