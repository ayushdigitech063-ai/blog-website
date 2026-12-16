import {
  FaBriefcase,
  FaGraduationCap,
  FaHeartbeat,
  FaLaptopCode,
  FaPlane,
  FaSpa,
  FaTag,
} from 'react-icons/fa';

const ICON_MAP = {
  travel: FaPlane,
  technology: FaLaptopCode,
  business: FaBriefcase,
  lifestyle: FaSpa,
  education: FaGraduationCap,
  'food-health': FaHeartbeat,
};

export function getCategoryIcon(iconKey) {
  return ICON_MAP[iconKey] || FaTag;
}
