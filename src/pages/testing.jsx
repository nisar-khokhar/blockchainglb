import { useEffect, useState } from "react";
import * as pc from "playcanvas";
import { Application, Mouse, Keyboard, ElementInput } from "playcanvas";
import { initAmmo, loadDracoDecoder } from "../services/ammo-draco-loader.js";
import { FpsPlayer } from "../services/fps-player.js";
import { FirstPersonCamera } from "../../public/scripts/first-person-camera.js";
import { MiniStats } from "../services/mini-stats.js";
import { SetSkyboxDds } from "../services/set-skybox.js";

const Home = () => {
  const [app, setApp] = useState(null);
  const [isPlacementMode, setIsPlacementMode] = useState(false);
  const [uploadedModelName, setUploadedModelName] = useState(null);

  const deviceType = pc.DEVICETYPE_WEBGL2;

  // Define your GLB model asset
  const mainModelAsset = new pc.Asset("MainModel", "container", {
    url: "/models/Mall_GLB_03.glb",
  });

  const doors = new pc.Asset("door", "container", {
    url: "/models/door.glb",
  });

  // Load animation assets
  const armatureAnim = new pc.Asset("ArmatureAction.glb", "container", {
    url: "/public/animations/ArmatureAction.glb",
  });

  const armature001Anim = new pc.Asset("Armature.001Action.glb", "container", {
    url: "/public/animations/Armature.001Action.glb",
  });

  const initializeGame = async () => {
    try {
      const canvas = document.getElementById("application-canvas");
      if (!canvas) {
        console.error("Canvas element not found");
        return;
      }

      const gfxOptions = {
        deviceTypes: [deviceType],
        glslangUrl: "/lib/glslang/glslang.js",
        twgslUrl: "/lib/twgsl/twgsl.js",
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      };

      // Initialize Ammo.js for physics
      console.log("Initializing Ammo.js...");
      await initAmmo();

      // Load Draco decoder for compressed models
      console.log("Loading Draco decoder...");
      await loadDracoDecoder(pc);

      // Create canvas configuration
      const devicePixelRatio = window.devicePixelRatio;
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;

      const device = await pc.createGraphicsDevice(canvas, gfxOptions);
      if (!device) {
        console.error("Failed to create WebGL device.");
        return;
      }

      const createOptions = new pc.AppOptions();
      createOptions.graphicsDevice = device;
      createOptions.keyboard = new Keyboard(document.body);
      createOptions.mouse = new Mouse(canvas);
      createOptions.elementInput = new ElementInput(canvas);
      createOptions.touch = new pc.TouchDevice(canvas);

      createOptions.componentSystems = [
        pc.RenderComponentSystem,
        pc.CameraComponentSystem,
        pc.LightComponentSystem,
        pc.ScriptComponentSystem,
        pc.CollisionComponentSystem,
        pc.RigidBodyComponentSystem,
        pc.ElementComponentSystem,
        pc.ParticleSystemComponentSystem,
        pc.AnimComponent,
        pc.AnimComponentSystem,
        pc.ScreenComponentSystem,
        pc.ParticleSystemComponent,
      ];

      createOptions.resourceHandlers = [
        pc.TextureHandler,
        pc.ContainerHandler,
        pc.ScriptHandler,
        pc.JsonHandler,
        pc.FontHandler,
        pc.AnimClipHandler,
        pc.AnimStateGraphHandler,
        pc.CubemapHandler,
      ];

      const newApp = new Application(canvas, createOptions);

      newApp.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
      newApp.setCanvasResolution(pc.RESOLUTION_AUTO);

      const resizeCanvas = () => {
        const canvas = newApp.graphicsDevice.canvas;
        const devicePixelRatio = window.devicePixelRatio;
        canvas.width = window.innerWidth * devicePixelRatio;
        canvas.height = window.innerHeight * devicePixelRatio;
        newApp.graphicsDevice.updateClientRect();
      };

      newApp.on("resize", resizeCanvas);
      resizeCanvas();

      // Register scripts
      FirstPersonCamera();

      setApp(newApp);
      window.pc_app = newApp;

      // Add physics system with gravity
      newApp.systems.rigidbody.gravity.set(0, -9.8, 0);

      newApp.start();

      // Configure scene
      await setupScene(newApp);
    } catch (error) {
      console.error("Error initializing game:", error);
    }
  };

  const setupScene = async (app) => {
    console.log("Setting up scene...");
    MiniStats(pc, app);
    SetSkyboxDds(app);

    app.assets.add(armatureAnim);
    app.assets.load(armatureAnim);

    app.assets.add(armature001Anim);
    app.assets.load(armature001Anim);

    const light = new pc.Entity("directionalLight");
    light.addComponent("light", {
      type: "directional",
      color: new pc.Color(1, 1, 1),
      intensity: 1,
      castShadows: true,
      shadowBias: 0.2,
      shadowDistance: 40,
      normalOffsetBias: 0.05,
      shadowResolution: 2048,
      shadowType: pc.SHADOW_PCF3,
    });
    light.setLocalEulerAngles(45, 30, 0);
    app.root.addChild(light);
    console.log("Directional light added");

    app.scene.layers._update();

    // Load the main GLB model
    const modelLoadPromise = new Promise((resolve, reject) => {
      mainModelAsset.on("load", () => {
        const container = mainModelAsset.resource;
        const model = container.instantiateRenderEntity();
        console.log("Main model loaded successfully", model);

        // Add collision to all mesh entities
        const renders = model.findComponents("render");
        console.log(`Found ${renders.length} render components`);

        renders.forEach((render, index) => {
          const entity = render.entity;

          // Add static rigidbody
          entity.addComponent("rigidbody", {
            type: "static",
            friction: 0.5,
            restitution: 0,
          });

          // Add mesh collision
          entity.addComponent("collision", {
            type: "mesh",
            renderAsset: render.asset,
          });
        });

        // Add model to the scene
        app.root.addChild(model);
        console.log("Model added to scene with collision");

        resolve(model);
      });

      mainModelAsset.on("error", (err) => {
        console.error("Error loading main model:", err);
        reject(err);
      });
    });

    const doorLoadPromise = new Promise((resolve, reject) => {
      doors.on("load", () => {
        const container = doors.resource;
        const model = container.instantiateRenderEntity();

        console.log("Doors model loaded successfully", model);
        model.setLocalPosition(15, 0, 10);
        model.setLocalScale(2, 2, 2);

        // Wait for animation assets to load
        Promise.all([
          new Promise((res) => {
            if (armatureAnim.loaded) res();
            else armatureAnim.once("load", res);
          }),
          new Promise((res) => {
            if (armature001Anim.loaded) res();
            else armature001Anim.once("load", res);
          }),
        ]).then(() => {
          // Iterate through each child of the model
          model.children.forEach((child, childIndex) => {
            console.log(`Processing child ${childIndex}:`, child.name);

            // Determine which animation to use based on child name
            let animAsset = null;
            let animSpeed = 1.5;

            if (child.name.includes("Armature.001")) {
              animAsset = armature001Anim;
              animSpeed = 1.5; // Adjust speed as needed
              console.log(`Assigning Armature.001Action to ${child.name}`);
            } else if (child.name.includes("Armature")) {
              animAsset = armatureAnim;
              animSpeed = 1.5; // Adjust speed as needed
              console.log(`Assigning ArmatureAction to ${child.name}`);
            }

            if (animAsset && animAsset.resource.animations.length > 0) {
              // Add animation component to child
              child.addComponent("anim", {
                activate: true,
                speed: animSpeed,
              });

              // Load state graph
              child.anim.loadStateGraph({
                layers: [
                  {
                    name: "Base",
                    states: [
                      {
                        name: "START",
                        speed: 1,
                      },
                      {
                        name: "Initial State",
                        speed: 1,
                        loop: true,
                        // defaultState: true,
                      },
                    ],
                    transitions: [
                      {
                        from: "START",
                        to: "Initial State",
                      },
                    ],
                  },
                ],
                parameters: {},
              });

              // Assign animation to Initial State
              const animation = animAsset.resource.animations[0].resource;
              if (animation) {
                child.anim.assignAnimation("Initial State", animation);
                child.anim.baseLayer.playing = true;
                console.log(`Animation playing on ${child.name}`);
              }
            } else {
              console.warn(`No matching animation found for ${child.name}`);
            }

            // Add script component to each child
            child.addComponent("script");
            child.script.create("door");

            // Find and process Cube children
            child.children.forEach((grandchild) => {
              if (grandchild.name.includes("Cube")) {
                console.log(`Adding collision to: ${grandchild.name}`);

                // Add kinematic rigidbody
                grandchild.addComponent("rigidbody", {
                  type: "kinematic",
                  friction: 0.5,
                  restitution: 0.5,
                });

                // Add box collision
                const renderComponent = grandchild.findComponent("render");
                if (renderComponent) {
                  // Get the mesh instance to calculate bounds
                  const meshInstance = renderComponent.meshInstances[0];
                  if (meshInstance) {
                    const aabb = meshInstance.aabb;
                    const halfExtents = aabb.halfExtents;
                    console.log("half extents", halfExtents);

                    grandchild.addComponent("collision", {
                      type: "box",
                      halfExtents: halfExtents,
                    });
                  }
                } else {
                  console.warn(
                    `No render component found on ${grandchild.name}`
                  );
                  // Add default box collision anyway
                  grandchild.addComponent("collision", {
                    type: "box",
                    halfExtents: new pc.Vec3(0.5, 1, 0.05),
                  });
                }
              }
            });
          });

          // Add model to the scene
          app.root.addChild(model);
          console.log("Model added to scene with animations and collisions");

          resolve(model);
        });
      });

      doors.on("error", (err) => {
        console.error("Error loading main model:", err);
        reject(err);
      });
    });

    // Add and load the asset
    app.assets.add(mainModelAsset);
    app.assets.load(mainModelAsset);

    app.assets.add(doors);
    app.assets.load(doors);

    try {
      // Wait for model to load
      const model = await modelLoadPromise;

      const podDetails = {};
      const fov = 60;
      const editMode = false;

      const { player, playerCamera } = FpsPlayer(
        app,
        podDetails,
        fov,
        editMode
      );
      window.playerCamera = playerCamera;

      if (player.script.touchInput) {
        player.script.touchInput.joystickPositionX = 15; // Move left
        player.script.touchInput.joystickSizePercent = 15; // Make bigger
        player.script.touchInput.turnSpeed = 200; // Faster camera rotation
      }

      await doorLoadPromise;

      console.log("Scene setup complete");
    } catch (error) {
      console.error("Error during scene setup:", error);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    const asset = new pc.Asset(file.name, "container", { url });
    app.assets.add(asset);

    asset.ready(() => {
      console.log("✅ Model uploaded successfully:", file.name);
      window.uploadedModelAsset = asset;

      // Enable placement mode
      setIsPlacementMode(true);
      setUploadedModelName(file.name);
      console.log("🎯 Placement mode enabled - Click anywhere to place model");
    });

    app.assets.load(asset);

    // Reset file input so same file can be uploaded again
    e.target.value = "";
  };

  const handleCanvasClick = (e) => {
    // Only place model if in placement mode
    if (!isPlacementMode) {
      console.log("ℹ️ Not in placement mode. Upload a model to place it.");
      return;
    }

    const uploaded = window.uploadedModelAsset;
    if (!uploaded) {
      console.warn("⚠️ No uploaded model found. Upload a GLB first.");
      setIsPlacementMode(false);
      return;
    }

    const AppCamera = app.root.findByName("Camera");
    if (!AppCamera) {
      console.error("❌ Camera not found");
      return;
    }

    // Convert click to world position using raycast
    const rect = app.graphicsDevice.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const from = AppCamera.camera.screenToWorld(
      x,
      y,
      AppCamera.camera.nearClip
    );
    const to = AppCamera.camera.screenToWorld(x, y, AppCamera.camera.farClip);
    const result = app.systems.rigidbody.raycastFirst(from, to);

    let position = new pc.Vec3(0, 0, 0);

    if (result) {
      position.copy(result.point);
      // Offset slightly above the hit point to prevent z-fighting
      position.y += 0.1;
    } else {
      // If no collision, place at a default distance from camera
      const distance = 5;
      const direction = new pc.Vec3();
      direction.sub2(to, from).normalize();
      position.copy(from).add(direction.scale(distance));
    }

    // Instantiate and add the uploaded model
    const container = uploaded.resource;
    const entity = container.instantiateRenderEntity();
    entity.setPosition(position);
    entity.setLocalScale(2, 2, 2);

    const renders = entity.findComponents("render");
    console.log(`Found ${renders.length} render components`);

    renders.forEach((render, index) => {
      const entity = render.entity;

      // Add static rigidbody
      entity.addComponent("rigidbody", {
        type: "static",
        friction: 0.5,
        restitution: 0,
      });

      // Add mesh collision
      // entity.addComponent("collision", {
      //   type: "mesh",
      //   renderAsset: render.asset,
      // });
    });

    const anim = entity.addComponent("anim", {
      activate: true,
    });

    uploaded.resource.animations.forEach((animAsset) => {
      anim.assignAnimation(
        animAsset.name, // state name
        animAsset.resource, // AnimTrack (must be the .resource!)
        /* layerName */ undefined,
        /* speed */ 1.0,
        /* loop */ true
      );
    });

    app.root.addChild(entity);

    console.log(`✅ Placed "${uploaded.name}" at`, position);

    // Disable placement mode after placing
    setIsPlacementMode(false);
    setUploadedModelName(null);
    console.log(
      "🎯 Placement mode disabled - Upload another model to place again"
    );
  };

  const cancelPlacement = () => {
    setIsPlacementMode(false);
    setUploadedModelName(null);
    console.log("❌ Placement cancelled");
  };

  useEffect(() => {
    // Add global styles to prevent scrolling
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden";
    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.height = "100%";
    document.body.style.height = "100%";

    initializeGame().catch((error) => {
      console.error("Failed to initialize game:", error);
    });

    return () => {
      console.log("Cleaning up game component...");

      // Reset body styles
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";

      // Clean up app
      if (app) {
        app.destroy();
      }

      // Remove Ammo script if needed
      const ammoScript = document.querySelector('script[src*="ammo.wasm.js"]');
      if (ammoScript) {
        ammoScript.remove();
      }
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (app) {
        app.resizeCanvas();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [app]);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden m-0 p-0">
      {/* Canvas with click handler */}
      <canvas
        id="application-canvas"
        className="block w-full h-full touch-none"
        style={{
          display: "block",
          cursor: isPlacementMode ? "crosshair" : "default",
        }}
        onClick={handleCanvasClick}
      />

      {/* Upload Button */}
      <button
        id="upload-btn"
        className="absolute top-4 right-4  bg-purple-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-purple-700 z-550 cursor-pointer transition-colors"
        onClick={() => document.getElementById("glb-upload").click()}
        disabled={isPlacementMode}
        style={{
          opacity: isPlacementMode ? 0.5 : 1,
          cursor: isPlacementMode ? "not-allowed" : "pointer",
        }}
      >
        📦 Upload GLB
      </button>

      {/* Hidden File Input */}
      <input
        id="glb-upload"
        type="file"
        accept=".glb,.gltf"
        style={{ display: "none" }}
        onChange={handleFileUpload}
      />

      {/* Placement Mode Indicator */}
      {isPlacementMode && (
        <div className="absolute top-20 left-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🎯</div>
            <div>
              <div className="font-bold">Placement Mode Active</div>
              <div className="text-sm opacity-90">
                Click anywhere to place: {uploadedModelName}
              </div>
            </div>
            <button
              onClick={cancelPlacement}
              className="ml-4 bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Placement Instructions */}
      {isPlacementMode && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-green-600/90 text-white px-6 py-3 rounded-lg text-sm z-10 pointer-events-none shadow-lg">
          <p className="font-bold">
            👆 Click anywhere on the scene to place the model
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
