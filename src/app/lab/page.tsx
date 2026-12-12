import { Metadata } from "next";
import LabClient from "./LabClient";

export const metadata: Metadata = {
  title: "Lab — MADHU//OS",
  description:
    "The original 3D WebGL portfolio experience — scroll-linked camera, repository satellites, and interactive case studies.",
  robots: { index: false, follow: true },
};

export default function LabPage() {
  return <LabClient />;
}
