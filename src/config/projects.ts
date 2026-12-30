export type ProjectPhoto = {
  src: string;
  alt: string;
  href: string;
};

/**
 * Home page gallery. Photos are square crops framed on the installed device;
 * the uncropped originals live in `public/images/projects`.
 * The grid is 2 or 4 columns wide, so keep the count a multiple of 4.
 */
export const projectPhotos: ProjectPhoto[] = [
  {
    src: "/images/gallery/video-doorbell-install.jpg",
    alt: "Installer drilling a video doorbell mount beside a front door",
    href: "/video-doorbell-installation",
  },
  {
    src: "/images/gallery/soffit-security-cameras.jpg",
    alt: "Two security cameras mounted beneath exterior soffits",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/living-room-tv-soundbar.jpg",
    alt: "Wall-mounted TV and soundbar above a white media cabinet",
    href: "/home-theater-installation",
  },
  {
    src: "/images/gallery/brick-dome-camera.jpg",
    alt: "White dome security camera mounted on a brick wall",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/wiring-diagnostics.jpg",
    alt: "Testing home low-voltage wiring with a diagnostic tool",
    href: "/home-wifi-installation",
  },
  {
    src: "/images/gallery/brick-entry-doorbell.jpg",
    alt: "Video doorbell mounted on a brick wall",
    href: "/video-doorbell-installation",
  },
  {
    src: "/images/gallery/roofline-floodlight-camera.jpg",
    alt: "White floodlight camera under the roofline above brick",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/wall-mounted-display.jpg",
    alt: "Wall-mounted TV displaying artwork above a chair",
    href: "/home-theater-installation",
  },
  {
    src: "/images/gallery/exterior-install.jpg",
    alt: "Installer on a ladder working on the exterior of a brick home",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/smart-thermostat.jpg",
    alt: "Wall-mounted smart thermostat displaying 75 degrees",
    href: "/smart-home-installation",
  },
  {
    src: "/images/gallery/siding-floodlight-camera.jpg",
    alt: "White floodlight camera mounted on siding beside a window",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/samsung-tv-soundbar.jpg",
    alt: "Large wall-mounted TV with a soundbar below",
    href: "/home-theater-installation",
  },
  {
    src: "/images/gallery/ceiling-device-install.jpg",
    alt: "Installer fitting a device into a ceiling",
    href: "/home-audio-installation",
  },
  {
    src: "/images/gallery/entry-security-camera.jpg",
    alt: "Outdoor camera and floodlight above an exterior doorway",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/indoor-security-camera.jpg",
    alt: "Ceiling-mounted security camera beside a light panel",
    href: "/security-camera-installation",
  },
  {
    src: "/images/gallery/gable-security-camera.jpg",
    alt: "Small security camera high on exterior siding above a ladder",
    href: "/security-camera-installation",
  },
];
