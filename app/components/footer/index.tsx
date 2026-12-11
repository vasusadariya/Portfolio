import { Svg, Text, useCursor, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";
import { FOOTER_LINKS } from "../../constants";
import { FooterLink } from "../../types";
import { useIsCompact } from "../../hooks/useIsCompact";

const FooterLinkItem = ({ link, isCompact }: { link: FooterLink, isCompact: boolean }) => {
  const textRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const onPointerOver = () => setHovered(true);
  const onPointerOut = () => setHovered(false);
  const onClick = () => window.open(link.url, '_blank');
  const onPointerMove = (e: MouseEvent) => {
    if (isMobile) return;
    const hoverDiv = document.getElementById(`footer-link-${link.name}`);
    gsap.to(hoverDiv, {
      top: `${e.clientY + 14}px`,
      left: `${e.clientX}px`,
      duration: 0.6,
    });
  };

  const fontProps = {
    font: "/Vercetti-Regular.woff",
    fontSize: 0.2,
    color: 'white',
    onPointerOver,
    onPointerMove,
    onPointerOut,
    onClick,
  };

  useEffect(() => {
    if (!document.getElementById(`footer-link-${link.name}`)) {
      const hoverDiv = document.createElement('div');
      hoverDiv.id = `footer-link-${link.name}`;
      hoverDiv.textContent = link.hoverText ?? link.name.toUpperCase();
      hoverDiv.style.position = 'fixed';
      hoverDiv.style.zIndex = '2';
      hoverDiv.style.bottom = '0';
      hoverDiv.style.opacity = '0';
      hoverDiv.style.left = window.innerWidth / 2 + 'px';
      hoverDiv.style.fontSize = '0.8rem';
      hoverDiv.style.color = '#fff';
      hoverDiv.style.pointerEvents = 'none';
      document.body.appendChild(hoverDiv);
    }
  }, [])

  useEffect(() => {
    if (isMobile) return

    const hoverDiv = document.getElementById(`footer-link-${link.name}`);

    if (hovered) {
      gsap.fromTo(hoverDiv, { opacity: 0 }, { opacity: 0.5, delay: 0.2 });
    } else {
      gsap.to(hoverDiv, { opacity: 0 });
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        letterSpacing: hovered ? 0.3 : 0,
        duration: 0.3,
      });
    }

    return () => {
      gsap.killTweensOf(hoverDiv);
      gsap.killTweensOf(textRef.current);
    }
  }, [hovered]);

  useCursor(hovered);

  // Narrow screens use icons: the five text labels don't fit side by side.
  if (isCompact) {
    return <Svg onClick={onClick} onPointerOver={onPointerOver} onPointerOut={onPointerOut}
      scale={0.0015} position={[0.1, 0.25, 0]} src={link.icon} />;
  }

  return (
    <Text ref={textRef} {...fontProps} >
      {link.name.toUpperCase()}
    </Text>
  )
}

const Footer = () => {
  const groupRef = useRef<THREE.Group>(null);
  const quoteRef = useRef<THREE.Group>(null);
  const hasAnimated = useRef(false);
  const data = useScroll();
  const isCompact = useIsCompact();

  useFrame(() => {
    const d = data.range(0.8, 0.2);
    if (groupRef.current) {
      groupRef.current.visible = d > 0;
      
      if (d > 0.1 && quoteRef.current && !hasAnimated.current) {
        hasAnimated.current = true;
        gsap.fromTo(quoteRef.current.position, {
          y: -10, // hidden below
        }, {
          y: 0, // final position
          duration: 3,
        });
      }
    }
  });

  const getLinks = () => {
    return FOOTER_LINKS.map((link, i) => {
      return (
        <group key={i} position={[i * (isCompact ? 0.85 : 2), 0, 0]}>
          <FooterLinkItem link={link} isCompact={isCompact}/>
        </group>
      );
    });
  };

  const quoteFontProps = {
    font: "/soria-font.ttf",
    fontSize: isCompact ? 0.24 : 0.5,
    maxWidth: isCompact ? 5.2 : 16,
    textAlign: 'center' as const,
    color: 'white',
  };

  return (
    <group position={[0, -44, 18]} rotation={[-Math.PI / 2, 0, 0]} ref={groupRef}>
      <group position={[isCompact ? -1.8 : -4, isCompact ? -0.45 : 0, 0]}>
        { getLinks() }
      </group>
      <group position={[0, 0, isCompact ? -1.2 : -2]}>
        {/* Soria has curly quotes but no dash, so the credit uses Vercetti. */}
        <group position={[0, -10, 0]} ref={quoteRef}>
          <Text {...quoteFontProps}>{'“The best way to predict the future is to invent it.”'}</Text>
          <Text font="/Vercetti-Regular.woff" color="white" fillOpacity={0.7}
            fontSize={isCompact ? 0.14 : 0.2} letterSpacing={0.2}
            position={[0, isCompact ? -0.42 : -0.6, 0]}>
            — ALAN KAY
          </Text>
        </group>
      </group>
    </group>
  );
};

export default Footer;