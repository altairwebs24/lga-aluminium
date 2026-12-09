const storageBase = `${import.meta.env["VITE_SUPABASE_URL"]?.replace(/\/+$/, "") ?? ""}/storage/v1/object/public/lga-aluminium-media`;

export const lgaMedia = {
  logo: `${storageBase}/lga-aluminium-logo.png`,
  heroVideo: `${storageBase}/hero-window-systems.mp4`,
  secondVideo: `${storageBase}/architecture-windows.mp4`,
  projects: {
    garagePanels: `${storageBase}/garage-panel-door.jpg`,
    slidingDoors: `${storageBase}/sliding-glass-doors.jpg`,
    darkSlidingDoors: `${storageBase}/dark-aluminium-sliding-doors.jpg`,
    glassGarage: `${storageBase}/garage-glass-door.jpg`,
    productRange: `${storageBase}/product-range.jpg`,
    installationTeam: `${storageBase}/installation-team-at-work.jpg`,
    blueGlassInstallation: `${storageBase}/blue-glass-facade-installation.jpg`,
    blueShopfront: `${storageBase}/blue-framed-shopfront.jpg`,
    stableDoor: `${storageBase}/aluminium-stable-door.jpg`,
    windowInstallation: `${storageBase}/aluminium-window-installation.jpg`,
    patioEnclosure: `${storageBase}/glazed-patio-enclosure.jpg`,
    pictureWindow: `${storageBase}/picture-window-installation.jpg`,
    residentialWindows: `${storageBase}/residential-window-installation.jpg`,
    glassFacade: `${storageBase}/modern-glass-facade.jpg`,
    slidingGlassDoors: `${storageBase}/sliding-patio-doors-additional.jpg`,
  },
};