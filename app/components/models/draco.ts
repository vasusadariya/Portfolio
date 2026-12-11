// Draco decoder served from our own domain (copied from three/examples/jsm/libs/draco/gltf).
// drei's default loads it from www.gstatic.com, which adds a third-party
// request and breaks the scene on networks that block Google's CDN.
export const DRACO_PATH = '/draco/';
