import { Truck, Package, Route as RouteIcon, Warehouse, Briefcase, Boxes, type LucideIcon } from "lucide-react";

export const COMPANY = {
  name: "RAM Logistics",
  tagline: "Delivering Trust. Connecting World.",
  address: ["Shop No. 24A/2, Vrindavan Society,", "Thane West, Near Vrindavan Bus Stop,", "Maharashtra, India"],
  contact: "Ruchi Gulati",
  phone: "+91 92667 44525",
  phoneHref: "tel:+919266744525",
  whatsapp: "919266744525",
  gstin: "27AZYPS6937K1Z3",
};

export type Service = { slug: string; title: string; icon: LucideIcon; short: string; long: string; benefits: string[] };

export const SERVICES: Service[] = [
  { slug: "transportation", title: "Transportation & Freight", icon: Truck,
    short: "Coordinated movement of goods for businesses of every size.",
    long: "We plan and coordinate the movement of your goods, matching each load with suitable transport so shipments move smoothly from pickup to delivery.",
    benefits: ["Load planning support", "Clear pickup and delivery coordination", "Regular status updates"] },
  { slug: "road", title: "Road Transportation", icon: RouteIcon,
    short: "Dependable road movement for local and intercity shipments.",
    long: "Road transport arranged around your schedule, with attention to safe handling and timely communication throughout the journey.",
    benefits: ["Flexible scheduling", "Careful handling", "Single point of contact"] },
  { slug: "cargo", title: "Cargo & Freight Management", icon: Package,
    short: "End-to-end handling of your cargo requirements.",
    long: "From documentation to dispatch, we help manage the details of your cargo so your team can focus on running the business.",
    benefits: ["Documentation assistance", "Organised dispatch", "Transparent communication"] },
  { slug: "supply-chain", title: "Supply Chain Solutions", icon: Boxes,
    short: "Practical support to keep your supply chain moving.",
    long: "We work with you to understand your flow of goods and coordinate logistics that fit your operational needs.",
    benefits: ["Requirement-based planning", "Coordinated logistics", "Ongoing partnership"] },
  { slug: "warehousing", title: "Warehousing & Distribution", icon: Warehouse,
    short: "Storage and distribution coordination for your goods.",
    long: "Coordination of storage and onward distribution so your goods are ready to move when you need them.",
    benefits: ["Distribution coordination", "Organised handling", "Responsive support"] },
  { slug: "business", title: "Business Logistics", icon: Briefcase,
    short: "Logistics support tailored for business clients.",
    long: "Recurring or one-time logistics support for businesses, shaped around your volumes, timelines and destinations.",
    benefits: ["Tailored to your business", "Recurring or one-time", "Dedicated coordination"] },
];
