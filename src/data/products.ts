import { MapPin, Network, Grid3X3, Warehouse, CreditCard, Package, FileBox } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  trademark: string;
  icon: React.ElementType;
  title: string;
  description: string;
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: "lynktrac",
    name: "Lynktrac",
    trademark: "®",
    icon: MapPin,
    title: "Cargo Tracking and Security",
    description: "Lynkit's product Lynktrac® is an asset tracking and security solution for cargo trucks, oil tankers, cargo trains and containers or other moveable assets. By combining GPS devices with various vision and sensor based IoT devices on a single consolidated platform, we have created the ultimate tool for visibility, route optimization and analytics to improve supply chain security and efficiency. This solution offers a full suite of GPS locks and GPS trackers (fixed and portable), driver dashboard cameras and a range of sensors (including fuel, light, proximity and temperature) manufactured to suit every use case. Lynktrac® fully integrates with our electronic consignment note and proof of delivery platform Lynkit.io allowing for end to end automation and linkages in the supply chain.",
    imageUrl: "/images/product-lynktrac.png"
  },
  {
    id: "lynkit-io",
    name: "Lynkit.io",
    trademark: "™",
    icon: Network,
    title: "Blockchain based Transport Management System",
    description: "Lynkit.io™ is India's first blockchain based platform for transport and supply chain management. This product has been showcased by the Linux Foundation as a business-ready application on their global blockchain showcase. Lynkit.io™ is built on Distributed Ledger Technology that enables businesses, transporters, agents and freight forwarders to issue and exchange e-consignment notes & proof of delivery (POD) receipts with complete visibility, data security, privacy control, all in real-time. The application is designed keeping in mind the principles of business collaboration, scalability and digital transformation along with various industry use cases that can be leveraged using this technology such as IoT integration for data validations, eKYC, vendor management and origin tracking.",
    imageUrl: "/images/product-lynkit-io.png"
  },
  {
    id: "lynkgrid",
    name: "Lynkgrid",
    trademark: "®",
    icon: Grid3X3,
    title: "Yard and Parking Management System",
    description: "Lynkit's product Lynkgrid® is a terminal automation platform that provides a fully automated GPS-RFID based solution to locate, stack and retrieve containers in any port, terminal or yard. Lynkgrid® renders a 3-axis augmented reality interface for the detection and movement analysis of every container using Real Time Kinematics (RTK), providing an unprecedented centimeter level of accuracy. The solution brings all operational units, including crane, yard and terminal operators, gate and parking operations, shipping lines and goods owners all under one application. Through real-time analytics and in-built task management systems, the solution substantially reduces trailer congestion, container dwell times and optimizes moves per container.",
    imageUrl: "/images/product-lynkgrid.png"
  },
  {
    id: "lynkgrid-warehouse",
    name: "Lynkgrid",
    trademark: "® - Warehouse",
    icon: Warehouse,
    title: "Warehouse Automation System",
    description: "Lynkgrid® - 2D for Warehouse is specifically designed to manage the needs of warehouses or any covered storage and distribution centers, where it renders the location of goods on a 2-D augmented reality interface of the warehouse. All moves in, out and within the warehouse are recorded to allow for easy location and retrieval of goods. This can be further augmented with RFID technology to automate inventory management and record-keeping. In addition to the location system, Lynkgrid® - Warehouse also provides an option to manage the goods register, fully compliant with the requirements for bonded warehouses. Other features include shipment label generation, which can also be integrated with barcode printers and scanners, analytics and MIS report generation, and a configurable system of alerts and notifications to internal teams as well as customers.",
    imageUrl: "/images/product-warehouse.png"
  },
  {
    id: "lynkid",
    name: "LynkID",
    trademark: "©",
    icon: CreditCard,
    title: "Digital Identity Management",
    description: "LynkID© is our comprehensive digital identity verification and management platform designed for secure authentication across supply chain operations. The solution enables businesses to verify and manage identities of drivers, vendors, and personnel with advanced KYC capabilities, biometric verification, and blockchain-secured credentials. LynkID seamlessly integrates with all Lynkit products to provide end-to-end identity assurance throughout your logistics operations.",
    imageUrl: "/images/product-lynkid.png"
  },
  {
    id: "pikmybox",
    name: "PikMyBox",
    trademark: "™",
    icon: Package,
    title: "Container Booking Platform",
    description: "PikMyBox™ is an innovative container booking and management platform that connects shippers with container providers in real-time. The platform offers transparent pricing, instant availability checks, and seamless booking workflows for shipping containers of all sizes. With integrated tracking and documentation features, PikMyBox streamlines the container procurement process and reduces operational overhead for businesses of all scales.",
    imageUrl: "/images/product-pikmybox.png"
  },
  {
    id: "lynkit-xbl",
    name: "Lynkit XBL",
    trademark: "",
    icon: FileBox,
    title: "Cross-Border Logistics Solution",
    description: "Lynkit XBL is our specialized cross-border logistics platform designed to simplify international trade and customs operations. The solution provides automated customs documentation, real-time regulatory compliance checks, and seamless integration with global trade systems. Lynkit XBL enables businesses to navigate complex international shipping requirements with ease while maintaining full visibility across border crossings.",
    imageUrl: "/images/product-xbl.png"
  }
];
