import * as pc from 'playcanvas';

const initAmmo = () => {
  return new Promise((resolve, reject) => {
    try {
      // Configure WasmModule for Ammo.js with all necessary files
      pc.WasmModule.setConfig('Ammo', {
        glueUrl: '/lib/ammo/ammo.wasm.js',
        wasmUrl: '/lib/ammo/ammo.wasm.wasm',
        fallbackUrl: '/lib/ammo/ammo.js',
      });

      // Get the Ammo instance using WasmModule
      pc.WasmModule.getInstance('Ammo', (AmmoLib) => {
        console.log('Ammo.js loaded and ready to use.');
        window.Ammo = AmmoLib; // Store Ammo in window object
        resolve(AmmoLib);
      });
    } catch (error) {
      console.error('Error initializing Ammo.js:', error);
      reject(error);
    }
  });
};

// Load Draco.js using the correct method��
const loadDracoDecoder = async (pc) => {
  // Set the configuration for Draco decoder
  pc.WasmModule.setConfig('DracoDecoderModule', {
    glueUrl: '/lib/draco/draco.wasm.js',
    wasmUrl: '/lib/draco/draco.wasm.wasm',
    fallbackUrl: '/lib/draco/draco.js',
  });

  // Wait until the Draco decoder is ready
  await new Promise((resolve) => {
    pc.WasmModule.getInstance('DracoDecoderModule', () => resolve());
  });
};

export { initAmmo, loadDracoDecoder };
