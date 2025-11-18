// Service for creating a First Person Player with camera and physics

// import * as pc from "playcanvas";

// /**
//  * Create an FPS player with camera and controls
//  * @param {pc.Application} app - PlayCanvas application
//  * @param {Object} podDetails - Pod configuration details
//  * @param {number} fov - Field of view for camera
//  * @param {boolean} editMode - Whether in edit mode
//  * @returns {Object} - Object containing player and playerCamera entities
//  */
// export function FpsPlayer(app, podDetails = {}, fov = 60, editMode = false) {
//   // Create player entity (capsule with physics)
//   const player = new pc.Entity("Player");

//   // Add rigidbody for physics - IMPORTANT: Must match characterController expectations
//   player.addComponent("rigidbody", {
//     type: "dynamic",
//     mass: 80,
//     linearDamping: 0.9, // Controller will override this
//     angularDamping: 0.9, // Controller will override this
//     friction: 0.5,
//     restitution: 0,
//     linearFactor: new pc.Vec3(1, 1, 1), // Controller will override this
//     angularFactor: new pc.Vec3(0, 0, 0), // Controller will override this
//   });

//   // Add capsule collision
//   player.addComponent("collision", {
//     type: "capsule",
//     radius: 0.5,
//     height: 1.8,
//     axis: 1, // Y-axis
//   });

//   // Set player starting position
//   const startPosition = podDetails.startPosition || new pc.Vec3(0, 2, 5);
//   player.setPosition(startPosition);

//   // Create camera entity - MUST be named "PlayerCamera" or pass as attribute
//   const playerCamera = new pc.Entity("PlayerCamera");
//   playerCamera.addComponent("camera", {
//     clearColor: new pc.Color(0.1, 0.1, 0.1),
//     farClip: 1000,
//     fov: fov,
//     nearClip: 0.1,
//   });

//   // Position camera at player's eye level
//   playerCamera.setLocalPosition(0, 1, 0);

//   // CRITICAL: Add camera as child of player BEFORE adding script
//   player.addChild(playerCamera);

//   // Add player to scene BEFORE adding script component
//   app.root.addChild(player);

//   // CRITICAL: Add script component to player entity
//   player.addComponent("script");

//   // Now create the characterController script with proper attributes
//   try {
//     player.script.create("characterController", {
//       attributes: {
//         camera: playerCamera, // Pass the camera entity reference
//         speed: 12, // Normal movement speed
//         fastSpeed: 20, // Sprint speed (Shift key)
//         sensitivity: 0.3, // Mouse sensitivity
//         lookSpeed: 0.2, // Drag look speed
//       },
//     });
//     console.log("✓ CharacterController script added successfully");
//     console.log("  - Click and drag to look around");
//     console.log("  - WASD or Arrow keys to move");
//     console.log("  - Hold Shift to sprint");
//   } catch (error) {
//     console.error("✗ Failed to add characterController script:", error);
//     console.error(
//       "Make sure FirstPersonCamera() is called before creating player"
//     );
//   }

//   console.log("FPS Player created at:", player.getPosition());

//   return {
//     player: player,
//     playerCamera: playerCamera,
//   };
// }

/** trying to place 3d model of character */
// fps-player.js
// Third Person Player with Orbit Camera - Character Always Visible

// import * as pc from "playcanvas";

// export function FpsPlayer(
//   app,
//   podDetails = {},
//   fov = 68,
//   avatarUrl = "/models/Dayo.glb",
//   cameraDistance = 5,
//   cameraHeight = 2
// ) {
//   // Create player entity (invisible capsule with physics)
//   const player = new pc.Entity("Player");

//   // Add rigidbody for physics
//   player.addComponent("rigidbody", {
//     type: "dynamic",
//     mass: 80,
//     linearDamping: 0.9,
//     angularDamping: 0.9,
//     friction: 0.5,
//     restitution: 0,
//     linearFactor: new pc.Vec3(1, 1, 1),
//     angularFactor: new pc.Vec3(0, 0, 0), // Prevent physics rotation
//   });

//   // Add capsule collision (invisible physics body)
//   player.addComponent("collision", {
//     type: "capsule",
//     radius: 0.5,
//     height: 1.8,
//     axis: 1, // Y-axis
//   });

//   // Set player starting position
//   const startPosition = podDetails.startPosition || new pc.Vec3(0, 2, 5);
//   player.setPosition(startPosition);

//   // Add player to scene first
//   app.root.addChild(player);

//   // Create camera entity - INDEPENDENT (not child of player)
//   const playerCamera = new pc.Entity("PlayerCamera");
//   playerCamera.addComponent("camera", {
//     clearColor: new pc.Color(1, 1, 1), // Sky blue background
//     farClip: 1000,
//     fov: fov,
//     nearClip: 0.1,
//   });

//   // CRITICAL: Add camera to ROOT, not as child of player
//   // This allows camera to orbit freely around player
//   app.root.addChild(playerCamera);

//   // Set initial camera position (behind and above player)
//   const initialCameraPos = new pc.Vec3(
//     startPosition.x,
//     startPosition.y + cameraHeight,
//     startPosition.z + cameraDistance
//   );
//   playerCamera.setPosition(initialCameraPos);

//   // Make camera look at player initially
//   playerCamera.lookAt(startPosition);

//   console.log("✓ Camera created independently (will orbit player)");

//   // Create avatar container
//   const avatarEntity = new pc.Entity("Avatar");

//   // Position avatar at player's feet
//   avatarEntity.setLocalPosition(0, -0.9, 0);

//   // Add avatar as child of player (moves with player)
//   player.addChild(avatarEntity);

//   // Load the avatar GLB model
//   const avatarAsset = new pc.Asset("PlayerAvatar", "container", {
//     url: avatarUrl,
//   });

//   // Handle avatar loading
//   avatarAsset.on("load", () => {
//     console.log("✓ Avatar model loaded successfully");

//     const container = avatarAsset.resource;
//     const avatarModel = container.instantiateRenderEntity();

//     // Scale avatar if needed
//     avatarModel.setLocalScale(2, 2, 2);

//     // Add the avatar model to the avatar entity
//     avatarEntity.addChild(avatarModel);

//     console.log("✓ Avatar added to player - visible from all angles");
//   });

//   avatarAsset.on("error", (err) => {
//     console.error("✗ Failed to load avatar:", err);
//     console.warn("Creating placeholder cube instead");
//   });

//   // Add and load the avatar asset
//   app.assets.add(avatarAsset);
//   app.assets.load(avatarAsset);

//   // Add script component for controls
//   player.addComponent("script");

//   // Add character controller script with orbit camera settings
//   try {
//     player.script.create("characterController", {
//       attributes: {
//         camera: playerCamera,
//         speed: 8,
//         fastSpeed: 15,
//         sensitivity: 0.3,
//         lookSpeed: 0.2,
//         cameraDistance: cameraDistance, // Distance from player
//         cameraHeight: cameraHeight, // Height offset
//       },
//     });
//     console.log("✓ Orbit CharacterController script added");
//     console.log("  - Camera will orbit around player");
//     console.log("  - Character always visible");
//     console.log("  - Click and drag to orbit camera");
//     console.log("  - WASD to move, Shift to sprint");
//   } catch (error) {
//     console.error("✗ Failed to add characterController script:", error);
//   }

//   console.log("Third Person Player created at:", player.getPosition());
//   console.log("Camera distance:", cameraDistance, "Height:", cameraHeight);

//   return {
//     player: player,
//     playerCamera: playerCamera,
//     avatar: avatarEntity,
//   };
// }

/** with touch controls scripts registered */
import * as pc from "playcanvas";

export function FpsPlayer(app, podDetails = {}, fov = 60, editMode = false) {
  // Create player entity (capsule with physics)
  const player = new pc.Entity("Player");

  // Add rigidbody for physics
  player.addComponent("rigidbody", {
    type: "dynamic",
    mass: 80,
    linearDamping: 0.9,
    angularDamping: 0.9,
    friction: 0.5,
    restitution: 0,
    linearFactor: new pc.Vec3(1, 1, 1),
    angularFactor: new pc.Vec3(0, 0, 0),
  });

  // Add capsule collision
  player.addComponent("collision", {
    type: "capsule",
    radius: 0.5,
    height: 1.8,
    axis: 1, // Y-axis
  });

  // Set player starting position
  const startPosition = podDetails.startPosition || new pc.Vec3(0, 2, 5);
  player.setPosition(startPosition);

  // Create camera entity
  const playerCamera = new pc.Entity("Camera");
  playerCamera.addComponent("camera", {
    clearColor: new pc.Color(0.1, 0.1, 0.1),
    farClip: 1000,
    fov: fov,
    nearClip: 0.1,
  });

  // Position camera at player's eye level
  playerCamera.setLocalPosition(0, 0.6, 0);

  // Add camera as child of player
  player.addChild(playerCamera);

  // Add player to scene
  app.root.addChild(player);

  // Add script component to player
  player.addComponent("script");

  // Detect if mobile device
  const isMobile = isMobileDevice();

  if (isMobile) {
    console.log("Mobile device detected - initializing touch controls");

    // Add the character controller script (for movement logic)
    try {
      player.script.create("characterController", {
        attributes: {
          speed: 5,
          jumpImpulse: 400,
        },
      });
      console.log("✓ CharacterController script added");
    } catch (error) {
      console.error("✗ Failed to add characterController:", error);
    }

    // Add first person camera script (connects movement to camera direction)
    try {
      player.script.create("firstPersonCamera", {
        attributes: {
          camera: playerCamera,
        },
      });
      console.log("✓ FirstPersonCamera script added");
    } catch (error) {
      console.error("✗ Failed to add firstPersonCamera:", error);
    }

    // Add keyboard input (still works on mobile browsers if keyboard is connected)

    // Add touch input (joystick for movement, swipe for camera)
    try {
      player.script.create("touchInput", {
        attributes: {
          deadZone: 0.3,
          turnSpeed: 100,
          joystickSizePercent: 12,
          knobSizePercent: 50,
          doubleTapInterval: 300,
          joystickColor: "rgba(45, 46, 46, 0.8)",
          knobColor: "rgba(80, 80, 80, 0.8)",
          joystickPositionX: 20,
          joystickPositionY: 25,
          showMoveLabel: true,
          labelDistancePercent: 30,
          labelWidth: 80,
          labelHeight: 30,
          labelFontSize: 14,
          zoomSensitivity: 2,
          minFov: 20,
          maxFov: 90,
        },
      });
      console.log("✓ TouchInput script added (left joystick for movement)");
    } catch (error) {
      console.error("✗ Failed to add touchInput:", error);
    }

    console.log("Mobile controls ready:");
    console.log("  - Left joystick: Movement");
    console.log("  - Right side drag: Camera rotation");
    console.log("  - Double tap right side: Jump");
    console.log("  - Pinch: Zoom");
  } else {
    console.log(
      "Desktop device detected - initializing mouse/keyboard controls"
    );

    // Desktop: Use the drag-to-look characterController
    try {
      player.script.create("characterController", {
        attributes: {
          camera: playerCamera,
          speed: 12,
          fastSpeed: 20,
          sensitivity: 0.3,
          lookSpeed: 0.2,
        },
      });

      console.log("✓ CharacterController script added");
      console.log("Desktop controls:");
      console.log("  - Click and drag: Look around");
      console.log("  - WASD/Arrow keys: Move");
      console.log("  - Hold Shift: Sprint");
    } catch (error) {
      console.error("✗ Failed to add characterController:", error);
    }
    try {
      player.script.create("firstPersonCamera", {
        attributes: {
          camera: playerCamera,
        },
      });
      console.log("✓ FirstPersonCamera script added");
    } catch (error) {
      console.error("✗ Failed to add firstPersonCamera:", error);
    }

    try {
      player.script.create("keyboardInput");
      console.log("✓ KeyboardInput script added");
    } catch (error) {
      console.error("✗ Failed to add keyboardInput:", error);
    }

    // Add mouse input for desktop-like controls on tablets
    try {
      player.script.create("mouseInput", {
        attributes: {
          sensitivity: 0.2,
        },
      });
      console.log("✓ MouseInput script added");
    } catch (error) {
      console.error("✗ Failed to add mouseInput:", error);
    }
  }

  return {
    player: player,
    playerCamera: playerCamera,
  };
}

// Helper function to detect mobile devices
function isMobileDevice() {
  const hasTouchSupport =
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0;

  const userAgentCheck =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

  // Check for iPad that reports as Mac
  if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) {
    return true;
  }

  return hasTouchSupport && userAgentCheck;
}
