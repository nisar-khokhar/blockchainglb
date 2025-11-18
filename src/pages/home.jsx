import { useEffect, useState } from "react";
import * as pc from "playcanvas";
import { Application, Mouse, Keyboard, ElementInput } from "playcanvas";
import { initAmmo, loadDracoDecoder } from "../services/ammo-draco-loader.js";
import { FpsPlayer } from "../services/fps-player.js";
import { FirstPersonCamera } from "../../public/scripts/first-person-camera.js";
import { MiniStats } from "../services/mini-stats.js";
import { SetSkyboxDds } from "../services/set-skybox.js";
import { DoorAnimation } from "../../public/scripts/door-animation.js";

const Home = () => {
  const [app, setApp] = useState(null);
  const [isPlacementMode, setIsPlacementMode] = useState(false);
  const [uploadedModelName, setUploadedModelName] = useState(null);

  const deviceType = pc.DEVICETYPE_WEBGL2;

  // Define your GLB model asset
  const mainModelAsset = new pc.Asset("MainModel", "container", {
    url: "/models/Final_02.glb",
  });

  const doors = new pc.Asset("door", "container", {
    url: "/models/Doors Animation.glb",
  });

  // Animation Assets
  const armature_001Anim = new pc.Asset("Armature_001Action.glb", "container", {
    url: "/animations/Armature_001Action.glb",
  });

  const armature_0001Anim = new pc.Asset(
    "Armature_0001Action.glb",
    "container",
    {
      url: "/animations/Armature_0001Action.glb",
    }
  );

  const armature_002Anim = new pc.Asset("Armature_002Action.glb", "container", {
    url: "/animations/Armature_002Action.glb",
  });

  const armature_0002Anim = new pc.Asset(
    "Armature_0002Action.glb",
    "container",
    {
      url: "/animations/Armature_0002Action.glb",
    }
  );

  const armature_003Anim = new pc.Asset("Armature_003Action.glb", "container", {
    url: "/animations/Armature_003Action.glb",
  });

  const armature_0003Anim = new pc.Asset(
    "Armature_0003Action.glb",
    "container",
    {
      url: "/animations/Armature_0003Action.glb",
    }
  );

  const armature_004Anim = new pc.Asset("Armature_004Action.glb", "container", {
    url: "/animations/Armature_004Action.glb",
  });

  const armature_0004Anim = new pc.Asset(
    "Armature_0004Action.glb",
    "container",
    {
      url: "/animations/Armature_0004Action.glb",
    }
  );

  const armature_0005Anim = new pc.Asset(
    "Armature_0005Action.glb",
    "container",
    {
      url: "/animations/Armature_0005Action.glb",
    }
  );

  const armature_005Anim = new pc.Asset(
    "Armature_0005Action.glb",
    "container",
    {
      url: "/animations/Armature_005Action.glb",
    }
  );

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
      // DoorAnimation();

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

    app.assets.add(armature_001Anim);
    app.assets.add(armature_0001Anim);
    app.assets.add(armature_002Anim);
    app.assets.add(armature_0002Anim);
    app.assets.add(armature_003Anim);
    app.assets.add(armature_0003Anim);
    app.assets.add(armature_004Anim);
    app.assets.add(armature_0004Anim);
    app.assets.add(armature_0005Anim);
    app.assets.add(armature_005Anim);

    app.assets.load(armature_001Anim);
    app.assets.load(armature_0001Anim);
    app.assets.load(armature_002Anim);
    app.assets.load(armature_0002Anim);
    app.assets.load(armature_003Anim);
    app.assets.load(armature_0003Anim);
    app.assets.load(armature_004Anim);
    app.assets.load(armature_0004Anim);
    app.assets.load(armature_0005Anim);
    app.assets.load(armature_005Anim);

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

    // Add and load the asset
    app.assets.add(mainModelAsset);
    app.assets.load(mainModelAsset);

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

      DoorAnimation();

      // const doorLoadPromise = new Promise((resolve, reject) => {
      //   doors.on("load", () => {
      //     const container = doors.resource;
      //     const model = container.instantiateRenderEntity();

      //     model.name = "doors"; // Parent entity

      //     console.log("🚪 Doors model loaded successfully", model);

      //     // Wait for all animation assets to load
      //     Promise.all([
      //       new Promise((res) =>
      //         armature_001Anim.loaded
      //           ? res()
      //           : armature_001Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_0001Anim.loaded
      //           ? res()
      //           : armature_0001Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_002Anim.loaded
      //           ? res()
      //           : armature_002Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_0002Anim.loaded
      //           ? res()
      //           : armature_0002Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_003Anim.loaded
      //           ? res()
      //           : armature_003Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_0003Anim.loaded
      //           ? res()
      //           : armature_0003Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_004Anim.loaded
      //           ? res()
      //           : armature_004Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_0004Anim.loaded
      //           ? res()
      //           : armature_0004Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_0005Anim.loaded
      //           ? res()
      //           : armature_0005Anim.once("load", res)
      //       ),
      //       new Promise((res) =>
      //         armature_005Anim.loaded
      //           ? res()
      //           : armature_005Anim.once("load", res)
      //       ),
      //     ]).then(() => {
      //       // Map of armature names → animation assets
      //       const animMap = {
      //         Armature_001: armature_001Anim,
      //         Armature_0001: armature_0001Anim,
      //         Armature_002: armature_002Anim,
      //         Armature_0002: armature_0002Anim,
      //         Armature_003: armature_003Anim,
      //         Armature_0003: armature_0003Anim,
      //         Armature_004: armature_004Anim,
      //         Armature_0004: armature_0004Anim,
      //         Armature_0005: armature_0005Anim,
      //         Armature_005: armature_005Anim,
      //       };

      //       console.log("═══════════════════════════════════");
      //       console.log("🔍 Processing door hierarchy...");
      //       console.log("═══════════════════════════════════");

      //       // ✅ LEVEL 1: Traverse Door_1.001, Door_2.002, etc.
      //       model.children.forEach((doorGroup, groupIndex) => {
      //         console.log(`\n📂 Door Group ${groupIndex}: ${doorGroup.name}`);

      //         // ✅ LEVEL 2: Traverse children of each door group
      //         doorGroup.children.forEach((child, childIndex) => {
      //           console.log(`  📦 Child ${childIndex}: ${child.name}`);

      //           // ✅ Check if this is an Armature
      //           if (child.name.includes("Armature_")) {
      //             console.log(`    🦴 Found Armature: ${child.name}`);

      //             // Match animation
      //             let matchedAnim = null;
      //             let matchedKey = null;

      //             Object.keys(animMap).forEach((key) => {
      //               if (child.name.includes(key)) {
      //                 matchedAnim = animMap[key];
      //                 matchedKey = key;
      //               }
      //             });

      //             if (
      //               matchedAnim &&
      //               matchedAnim.resource.animations.length > 0
      //             ) {
      //               const animClip =
      //                 matchedAnim.resource.animations[0].resource;

      //               // Add animation component
      //               if (!child.anim) {
      //                 child.addComponent("anim", {
      //                   activate: true,
      //                   speed: 1.5,
      //                 });
      //               }

      //               // Load state graph
      //               child.anim.loadStateGraph({
      //                 layers: [
      //                   {
      //                     name: "Base",
      //                     states: [
      //                       { name: "START", speed: 1 },
      //                       { name: "Initial State", loop: true, speed: 1 },
      //                     ],
      //                     transitions: [{ from: "START", to: "Initial State" }],
      //                   },
      //                 ],
      //                 parameters: {},
      //               });

      //               // Assign animation and stop initially
      //               child.anim.assignAnimation("Initial State", animClip);
      //               child.anim.baseLayer.playing = false; // ✅ Don't auto-play

      //               console.log(`      ✅ Animation assigned: ${matchedKey}`);

      //               // ✅ Add door script to this armature
      //               if (!child.script) {
      //                 child.addComponent("script");
      //               }
      //               child.script.create("door");
      //               console.log(`      ✅ Door script added`);
      //             } else {
      //               console.warn(
      //                 `      ⚠️ No animation match for ${child.name}`
      //               );
      //             }
      //           }

      //           // ✅ Check if this is a Door mesh (Door_0x, Door_x)
      //           else if (child.name.includes("Door_")) {
      //             console.log(`    🚪 Found Door mesh: ${child.name}`);
      //             console.log(`      🔲 Adding collision...`);

      //             // Add kinematic rigidbody
      //             child.addComponent("rigidbody", {
      //               type: "kinematic",
      //               friction: 0.5,
      //               restitution: 0.5,
      //             });

      //             // Get mesh bounds for collision
      //             const renderComponent = child.findComponent("render");
      //             if (renderComponent && renderComponent.meshInstances[0]) {
      //               const meshInstance = renderComponent.meshInstances[0];
      //               const halfExtents = meshInstance.aabb.halfExtents;

      //               child.addComponent("collision", {
      //                 type: "box",
      //                 halfExtents: halfExtents,
      //               });

      //               console.log(
      //                 `      ✅ Collision added with halfExtents:`,
      //                 halfExtents.toString()
      //               );
      //             } else {
      //               // Fallback to default box size
      //               child.addComponent("collision", {
      //                 type: "box",
      //                 halfExtents: new pc.Vec3(0.5, 1, 0.05),
      //               });
      //               console.log(`      ⚠️ Using default collision size`);
      //             }
      //           }
      //         });
      //       });

      //       // Add model to scene
      //       app.root.addChild(model);
      //       console.log("\n═══════════════════════════════════");
      //       console.log("✅ All doors loaded with animations & collisions");
      //       console.log("═══════════════════════════════════\n");

      //       resolve(model);
      //     });
      //   });

      //   doors.on("error", (err) => {
      //     console.error("❌ Error loading door model:", err);
      //     reject(err);
      //   });
      // });

      const doorLoadPromise = new Promise((resolve, reject) => {
        doors.on("load", () => {
          const container = doors.resource;
          const model = container.instantiateRenderEntity();

          model.name = "door";

          console.log("Doors model loaded successfully", model);
          // model.setLocalPosition(0, 0, 10);
          // model.setLocalScale(2, 2, 2);

          // Wait for all animation assets to load
          Promise.all([
            new Promise((res) =>
              armature_001Anim.loaded
                ? res()
                : armature_001Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_0001Anim.loaded
                ? res()
                : armature_0001Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_002Anim.loaded
                ? res()
                : armature_002Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_0002Anim.loaded
                ? res()
                : armature_0002Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_003Anim.loaded
                ? res()
                : armature_003Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_0003Anim.loaded
                ? res()
                : armature_0003Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_004Anim.loaded
                ? res()
                : armature_004Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_0004Anim.loaded
                ? res()
                : armature_0004Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_0005Anim.loaded
                ? res()
                : armature_0005Anim.once("load", res)
            ),
            new Promise((res) =>
              armature_005Anim.loaded
                ? res()
                : armature_005Anim.once("load", res)
            ),
          ]).then(() => {
            // Map of name patterns → corresponding animation asset
            const animMap = {
              Armature_001: armature_001Anim,
              Armature_0001: armature_0001Anim,
              Armature_002: armature_002Anim,
              Armature_0002: armature_0002Anim,
              Armature_003: armature_003Anim,
              Armature_0003: armature_0003Anim,
              Armature_004: armature_004Anim,
              Armature_0004: armature_0004Anim,
              Armature_0005: armature_0005Anim,
              Armature_005: armature_005Anim,
            };

            model.children.forEach((child, i) => {
              console.log(`Processing child ${i}:`, child.name);

              // Match the animation based on the child name
              let matchedAnim = null;
              Object.keys(animMap).forEach((key) => {
                if (child.name.includes(key)) matchedAnim = animMap[key];
              });

              if (matchedAnim && matchedAnim.resource.animations.length > 0) {
                const animClip = matchedAnim.resource.animations[0].resource;

                // Add anim component
                if (!child.anim) {
                  child.addComponent("anim", { activate: true, speed: 1.5 });
                }

                // Load basic state graph
                child.anim.loadStateGraph({
                  layers: [
                    {
                      name: "Base",
                      states: [
                        { name: "START" },
                        { name: "Initial State", loop: true, speed: 1 },
                      ],
                      transitions: [{ from: "START", to: "Initial State" }],
                    },
                  ],
                  parameters: {},
                });

                // Assign clip and start playing
                child.anim.assignAnimation("Initial State", animClip);
                child.anim.baseLayer.playing = true;
                console.log(`✅ Assigned ${matchedAnim.name} to ${child.name}`);
              } else {
                console.warn(
                  `⚠️ No matching animation found for ${child.name}`
                );
              }

              // Add the door script
              if (!child.script) child.addComponent("script");
              child.script.create("door");
            });

            app.root.addChild(model);
            console.log("✅ Model added with all animations & collisions");
            resolve(model);
          });
        });

        doors.on("error", (err) => {
          console.error("Error loading door model:", err);
          reject(err);
        });
      });

      app.assets.add(doors);
      app.assets.load(doors);

      const loadCharacters = () => {
        return new Promise((resolve, reject) => {
          const characterFiles = [
            "Character_01.glb",
            "Character_03.glb",
            "Character_04.glb",
            "Character_06.glb",
            "Character_07.glb",
            "Character_09.glb",
            "Character_10.glb",
            "Character_11.glb",
            "Character_1.glb",
            "Character_2.glb",
            "Character_3.glb",
          ];

          const loadPromises = characterFiles.map((fileName, index) => {
            return new Promise((res, rej) => {
              const asset = new pc.Asset(fileName, "container", {
                url: `/characters/${fileName}`,
              });

              app.assets.add(asset);

              asset.on("load", () => {
                const container = asset.resource;
                const model = container.instantiateRenderEntity();
                model.name = fileName.replace(".glb", "");
                console.log(`🎭 Loaded ${fileName}`, model);

                // Add collisions
                const renders = model.findComponents("render");
                renders.forEach((render) => {
                  const entity = render.entity;

                  // Add kinematic rigidbody
                  entity.addComponent("rigidbody", {
                    type: "kinematic",
                    friction: 0.5,
                    restitution: 0.5,
                  });

                  // Add mesh collision
                  entity.addComponent("collision", {
                    type: "mesh",
                    renderAsset: render.asset,
                  });
                });

                // Add anim component
                if (!model.anim) {
                  model.addComponent("anim", { activate: true });
                }

                // Define a default animation layer before assigning
                model.anim.loadStateGraph({
                  layers: [
                    {
                      name: "Base",
                      states: [{ name: "START" }, { name: "Idle", loop: true }],
                      transitions: [{ from: "START", to: "Idle" }],
                    },
                  ],
                  parameters: {},
                });

                // Assign all clips to Base layer
                asset.resource.animations.forEach((animAsset) => {
                  model.anim.assignAnimation(
                    "Idle",
                    animAsset.resource,
                    "Base"
                  );
                });

                model.anim.baseLayer.playing = true;

                // Add to scene
                app.root.addChild(model);
                console.log(
                  `✅ ${fileName} added to scene with mesh collision`
                );

                res(model);
              });

              asset.on("error", (err) => {
                console.error(`❌ Error loading ${fileName}:`, err);
                rej(err);
              });

              app.assets.load(asset);
            });
          });

          Promise.all(loadPromises)
            .then((models) => {
              console.log(
                "🎉 All characters loaded successfully:",
                models.length
              );
              resolve(models);
            })
            .catch((err) => {
              console.error("🚨 Error loading characters:", err);
              reject(err);
            });
        });
      };

      await loadCharacters();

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
      {/* <button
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
      </button> */}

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
