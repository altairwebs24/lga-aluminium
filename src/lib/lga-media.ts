const storageBase = `${import.meta.env["VITE_SUPABASE_URL"]?.replace(/\/+$/, "") ?? ""}/storage/v1/object/public/lga-aluminium-media`;

export const lgaMedia = {
  logo: `${storageBase}/lga-aluminium-logo.jpg`,
  heroVideo: `${storageBase}/hero-window-systems.mp4`,
  secondVideo: `${storageBase}/architecture-windows.mp4`,
  projects: {
    garagePanels: `${storageBase}/garage-panel-door.jpg`,
    slidingDoors: `${storageBase}/sliding-glass-doors.jpg`,
    darkSlidingDoors: `${storageBase}/dark-aluminium-sliding-doors.jpg`,
    glassGarage: `${storageBase}/garage-glass-door.jpg`,
    productRange: `${storageBase}/product-range.jpg`,
  },
};