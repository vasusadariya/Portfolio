import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

// Points on the 3D timeline, oldest first. The camera flies along a smooth
// curve through `point`: x is left/right on screen, y is up/down, z is depth.
// Points sit 1.875 apart in depth; keep the last one at about z = -15 or the
// camera flies past the painting's sky. Past z = -7 keep y near 0, or the camera dips into the painting's ground.
export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2021',
    title: 'Dholakiya Schools',
    subtitle: 'Higher Secondary — Science',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -3, -1.875),
    year: '2023',
    title: 'NIT Surat',
    subtitle: 'B.Tech — Electronics & Communication',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, -5, -3.75),
    year: '2025',
    title: 'Agora Blockchain',
    subtitle: 'Open-source contributor (AOSSIE)',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-3, -3, -5.625),
    year: '2025',
    title: 'Google Winter of Code',
    subtitle: '1st place — HelperBuddy',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, -1, -7.5),
    year: '2025',
    title: 'Qwykli',
    subtitle: 'Software Development Intern',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-3, -0.5, -9.375),
    year: '2026',
    title: 'CareerPassport.ai',
    subtitle: 'AI Engineer Intern — founding team',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, -0.5, -11.25),
    year: '2026',
    title: 'Toggle Wars',
    subtitle: 'Track winner — WeMakeDevs x Flagsmith',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-3, -0.5, -13.125),
    year: '2027',
    title: 'NIT Surat',
    subtitle: 'B.Tech graduation — ECE',
    position: 'left',
  },
  {
    point: new THREE.Vector3(0, -1, -15),
    year: 'Next',
    title: '?',
    subtitle: 'Open to SDE, backend & AI roles',
    position: 'right',
  },
];
