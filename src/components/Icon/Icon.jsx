import {
  Ambulance, Backpack, Banknote, Bird, Briefcase, Bug, Camera, CarTaxiFront,
  Church, ClipboardList, Clock, CloudLightning, CloudRain, CloudSun, Compass,
  Drama, Droplets, FileText, Fish, Flame, Fuel, Gem, Globe, GraduationCap,
  Hammer, Handshake, Hospital, Hotel, Landmark, Leaf, Lightbulb, Lock, Map as MapIcon,
  MapPin, Microscope, Mountain, PawPrint, Pickaxe, Pill, Plane, Sailboat, Scale, Search,
  Ship, ShoppingCart, Siren, Smartphone, Sparkles, SprayCan, Sprout, Stethoscope,
  Sun, Syringe, Thermometer, TrainFront, TreeDeciduous, TreePalm, TreePine,
  Trophy, Turtle, Users, UtensilsCrossed, Wallet, Waves, Wheat,
} from 'lucide-react';
import './Icon.css';

/*
 * Icônes du site (Lucide, trait fin). Les données des pages utilisent ces
 * noms (ex. icon: 'leaf') ; ajouter une icône = l'importer et l'ajouter ici.
 */
const ICONS = {
  ambulance: Ambulance, backpack: Backpack, banknote: Banknote, bird: Bird,
  briefcase: Briefcase, bug: Bug, camera: Camera, taxi: CarTaxiFront,
  church: Church, clipboard: ClipboardList, clock: Clock, storm: CloudLightning,
  rain: CloudRain, 'cloud-sun': CloudSun, compass: Compass, drama: Drama,
  droplets: Droplets, document: FileText, fish: Fish, flame: Flame, fuel: Fuel,
  gem: Gem, globe: Globe, graduation: GraduationCap, hammer: Hammer,
  handshake: Handshake, hospital: Hospital, hotel: Hotel, landmark: Landmark,
  leaf: Leaf, lightbulb: Lightbulb, lock: Lock, map: MapIcon, pin: MapPin,
  microscope: Microscope, mountain: Mountain, paw: PawPrint, pickaxe: Pickaxe,
  pill: Pill, plane: Plane, boat: Sailboat, scale: Scale, search: Search, ship: Ship,
  cart: ShoppingCart, siren: Siren, phone: Smartphone, sparkles: Sparkles,
  spray: SprayCan, sprout: Sprout, stethoscope: Stethoscope, sun: Sun,
  syringe: Syringe, thermometer: Thermometer, train: TrainFront,
  tree: TreeDeciduous, palm: TreePalm, pine: TreePine, trophy: Trophy,
  turtle: Turtle, users: Users, food: UtensilsCrossed, wallet: Wallet,
  waves: Waves, wheat: Wheat,
};

export default function Icon({ name, size = '1em', strokeWidth = 1.5, className = '', ...rest }) {
  const Component = ICONS[name];
  if (!Component) {
    if (import.meta.env.DEV) console.warn(`Icône inconnue : ${name}`);
    return null;
  }
  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      className={`icon ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  );
}
