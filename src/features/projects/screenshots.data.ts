import image0 from "@/assets/projects/mssp/home.webp";
import preview0 from "@/assets/projects/mssp/home-preview.webp";
import image1 from "@/assets/projects/mssp/charts.webp";
import preview1 from "@/assets/projects/mssp/charts-preview.webp";
import image2 from "@/assets/projects/mssp/mobile.webp";
import preview2 from "@/assets/projects/mssp/mobile-preview.webp";
import image3 from "@/assets/projects/payesh/signin.webp";
import preview3 from "@/assets/projects/payesh/signin-preview.webp";
import image7 from "@/assets/projects/salam-operator/doctors.webp";
import preview7 from "@/assets/projects/salam-operator/doctors-preview.webp";
import image8 from "@/assets/projects/salam-operator/home.webp";
import preview8 from "@/assets/projects/salam-operator/home-preview.webp";
import image9 from "@/assets/projects/salam-operator/map.webp";
import preview9 from "@/assets/projects/salam-operator/map-preview.webp";
import image10 from "@/assets/projects/salam-operator/doctors-mobile.webp";
import preview10 from "@/assets/projects/salam-operator/doctors-mobile-preview.webp";
import image11 from "@/assets/projects/salam-operator/home-mobile.webp";
import preview11 from "@/assets/projects/salam-operator/home-mobile-preview.webp";
import image12 from "@/assets/projects/cancermed/home.webp";
import preview12 from "@/assets/projects/cancermed/home-preview.webp";
import image13 from "@/assets/projects/cancermed/mobile.webp";
import preview13 from "@/assets/projects/cancermed/mobile-preview.webp";
import image14 from "@/assets/projects/sepehr-pharmacy/catalog.webp";
import preview14 from "@/assets/projects/sepehr-pharmacy/catalog-preview.webp";
import image15 from "@/assets/projects/sepehr-pharmacy/entry.webp";
import preview15 from "@/assets/projects/sepehr-pharmacy/entry-preview.webp";
import image16 from "@/assets/projects/sepehr-pharmacy/mobile.webp";
import preview16 from "@/assets/projects/sepehr-pharmacy/mobile-preview.webp";
import image17 from "@/assets/projects/sepehr-salamat/home.webp";
import preview17 from "@/assets/projects/sepehr-salamat/home-preview.webp";
import image18 from "@/assets/projects/sepehr-salamat/map.webp";
import preview18 from "@/assets/projects/sepehr-salamat/map-preview.webp";
import image19 from "@/assets/projects/sepehr-salamat/mobile.webp";
import preview19 from "@/assets/projects/sepehr-salamat/mobile-preview.webp";
import image20 from "@/assets/projects/pharmacy-aggregator/home.webp";
import preview20 from "@/assets/projects/pharmacy-aggregator/home-preview.webp";
import image21 from "@/assets/projects/pharmacy-aggregator/process.webp";
import preview21 from "@/assets/projects/pharmacy-aggregator/process-preview.webp";
import image22 from "@/assets/projects/pharmacy-aggregator/mobile.webp";
import preview22 from "@/assets/projects/pharmacy-aggregator/mobile-preview.webp";
import image23 from "@/assets/projects/training-management/home.webp";
import preview23 from "@/assets/projects/training-management/home-preview.webp";
import image24 from "@/assets/projects/training-management/mobile.webp";
import preview24 from "@/assets/projects/training-management/mobile-preview.webp";

import type { ProjectSlug } from "@/features/projects/projects.data";
import type { Screenshot } from "@/features/projects/types";

// Public pages captured without authentication. Provenance: docs/project-screenshots.json.
export const screenshots: Partial<Record<ProjectSlug, readonly Screenshot[]>> =
  {
    mssp: [
      {
        image: image0,
        preview: preview0,
        altKey: "mssp.screenshots.home.alt",
        captionKey: "mssp.screenshots.home.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image1,
        preview: preview1,
        altKey: "mssp.screenshots.charts.alt",
        captionKey: "mssp.screenshots.charts.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image2,
        preview: preview2,
        altKey: "mssp.screenshots.mobile.alt",
        captionKey: "mssp.screenshots.mobile.caption",
        source: "live",
        device: "mobile",
      },
    ],
    payesh: [
      {
        image: image3,
        preview: preview3,
        altKey: "payesh.screenshots.signin.alt",
        captionKey: "payesh.screenshots.signin.caption",
        source: "live",
        device: "desktop",
      },
    ],
    "salam-operator": [
      {
        image: image7,
        preview: preview7,
        altKey: "salam-operator.screenshots.doctors.alt",
        captionKey: "salam-operator.screenshots.doctors.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image8,
        preview: preview8,
        altKey: "salam-operator.screenshots.home.alt",
        captionKey: "salam-operator.screenshots.home.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image9,
        preview: preview9,
        altKey: "salam-operator.screenshots.map.alt",
        captionKey: "salam-operator.screenshots.map.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image10,
        preview: preview10,
        altKey: "salam-operator.screenshots.doctorsMobile.alt",
        captionKey: "salam-operator.screenshots.doctorsMobile.caption",
        source: "live",
        device: "mobile",
      },
      {
        image: image11,
        preview: preview11,
        altKey: "salam-operator.screenshots.homeMobile.alt",
        captionKey: "salam-operator.screenshots.homeMobile.caption",
        source: "live",
        device: "mobile",
      },
    ],
    cancermed: [
      {
        image: image12,
        preview: preview12,
        altKey: "cancermed.screenshots.home.alt",
        captionKey: "cancermed.screenshots.home.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image13,
        preview: preview13,
        altKey: "cancermed.screenshots.mobile.alt",
        captionKey: "cancermed.screenshots.mobile.caption",
        source: "live",
        device: "mobile",
      },
    ],
    "sepehr-pharmacy": [
      {
        image: image14,
        preview: preview14,
        altKey: "sepehr-pharmacy.screenshots.catalog.alt",
        captionKey: "sepehr-pharmacy.screenshots.catalog.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image15,
        preview: preview15,
        altKey: "sepehr-pharmacy.screenshots.entry.alt",
        captionKey: "sepehr-pharmacy.screenshots.entry.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image16,
        preview: preview16,
        altKey: "sepehr-pharmacy.screenshots.mobile.alt",
        captionKey: "sepehr-pharmacy.screenshots.mobile.caption",
        source: "live",
        device: "mobile",
      },
    ],
    "sepehr-salamat": [
      {
        image: image17,
        preview: preview17,
        altKey: "sepehr-salamat.screenshots.home.alt",
        captionKey: "sepehr-salamat.screenshots.home.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image18,
        preview: preview18,
        altKey: "sepehr-salamat.screenshots.map.alt",
        captionKey: "sepehr-salamat.screenshots.map.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image19,
        preview: preview19,
        altKey: "sepehr-salamat.screenshots.mobile.alt",
        captionKey: "sepehr-salamat.screenshots.mobile.caption",
        source: "live",
        device: "mobile",
      },
    ],
    "pharmacy-aggregator": [
      {
        image: image20,
        preview: preview20,
        altKey: "pharmacy-aggregator.screenshots.home.alt",
        captionKey: "pharmacy-aggregator.screenshots.home.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image21,
        preview: preview21,
        altKey: "pharmacy-aggregator.screenshots.process.alt",
        captionKey: "pharmacy-aggregator.screenshots.process.caption",
        source: "live",
        device: "desktop",
      },
      {
        image: image22,
        preview: preview22,
        altKey: "pharmacy-aggregator.screenshots.mobile.alt",
        captionKey: "pharmacy-aggregator.screenshots.mobile.caption",
        source: "live",
        device: "mobile",
      },
    ],
    "training-management": [
      {
        image: image23,
        preview: preview23,
        altKey: "training-management.screenshots.home.alt",
        captionKey: "training-management.screenshots.home.caption",
        source: "local",
        device: "desktop",
      },
      {
        image: image24,
        preview: preview24,
        altKey: "training-management.screenshots.mobile.alt",
        captionKey: "training-management.screenshots.mobile.caption",
        source: "local",
        device: "mobile",
      },
    ],
  };
