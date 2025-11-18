// first-person-camera.js
// Advanced First Person Camera Script for PlayCanvas - FIXED 360 ROTATION

import * as pc from "playcanvas";

export function FirstPersonCamera() {
  // const CharacterController = pc.createScript("characterController");

  // CharacterController.attributes.add("camera", {
  //   type: "entity",
  //   title: "Camera Entity",
  // });

  // CharacterController.attributes.add("speed", {
  //   type: "number",
  //   default: 8,
  //   title: "Movement Speed",
  // });

  // CharacterController.attributes.add("fastSpeed", {
  //   type: "number",
  //   default: 20,
  //   title: "Fast Movement Speed",
  // });

  // CharacterController.attributes.add("sensitivity", {
  //   type: "number",
  //   default: 0.3,
  //   title: "Look Sensitivity",
  // });

  // CharacterController.attributes.add("lookSpeed", {
  //   type: "number",
  //   default: 0.2,
  //   title: "Drag Look Speed",
  // });

  // CharacterController.prototype.initialize = function () {
  //   this.pitch = new pc.Quat();
  //   this.yaw = new pc.Quat();
  //   this.velocity = new pc.Vec3();
  //   this.look = new pc.Vec2(0, 0);
  //   this.targetVelocity = new pc.Vec3();

  //   // Drag camera states
  //   this.isMouseDown = false;
  //   this.lastX = 0;
  //   this.lastY = 0;
  //   this.eulers = new pc.Vec3();

  //   // Mode tracking
  //   this.isDragMode = false;

  //   // Store camera reference
  //   this.cameraEntity = this.camera || this.entity.findByName("camera");

  //   // Get initial rotation
  //   var angles = this.entity.getLocalEulerAngles();
  //   this.eulers.x = angles.x;
  //   this.eulers.y = angles.y;

  //   // Bind methods
  //   this.onMouseMove = this.onMouseMove.bind(this);
  //   this.onMouseDown = this.onMouseDown.bind(this);
  //   this.onMouseUp = this.onMouseUp.bind(this);
  //   this.onMouseLeave = this.onMouseLeave.bind(this);

  //   // Add event listeners
  //   document.addEventListener("mousemove", this.onMouseMove);
  //   document.addEventListener("mouseleave", this.onMouseLeave);
  //   this.app.mouse.on(pc.EVENT_MOUSEDOWN, this.onMouseDown, this);
  //   this.app.mouse.on(pc.EVENT_MOUSEUP, this.onMouseUp, this);

  //   if (!this.entity.rigidbody) {
  //     console.warn("CharacterController needs a rigidbody component");
  //     return;
  //   }

  //   const rigidbody = this.entity.rigidbody;
  //   rigidbody.linearDamping = 0.9;
  //   rigidbody.angularDamping = 0.9;
  //   rigidbody.linearFactor = new pc.Vec3(1, 1, 1);
  //   rigidbody.angularFactor = new pc.Vec3(0, 0, 0);
  // };

  // // CharacterController.prototype.onMouseDown = function (event) {
  // //   if (event.button === pc.MOUSEBUTTON_LEFT) {
  // //     this.isDragMode = true;
  // //     this.isMouseDown = true;
  // //     this.lastX = event.x;
  // //     this.lastY = event.y;
  // //     document.body.style.cursor = "grab";
  // //   }
  // // };

  // CharacterController.prototype.onMouseLeave = function () {
  //   // Instead of stopping drag, we'll keep tracking if mouse button is still down
  //   if (this.isMouseDown) {
  //     this.isDragMode = false;
  //   }
  //   document.body.style.cursor = "grab";
  // };

  // CharacterController.prototype.onMouseMove = function (e) {
  //   // Only allow mouse dragging if we are not actively moving the character with the keyboard
  //   if (this.isMouseDown) {
  //     const dx = e.x - this.lastX; // Mouse movement in the X-direction (horizontal)
  //     const dy = e.y - this.lastY; // Mouse movement in the Y-direction (vertical)

  //     this.lastX = e.x;
  //     this.lastY = e.y;

  //     // Update both x (pitch) and y (yaw) euler angles based on mouse movement
  //     this.eulers.x -= dy * this.lookSpeed * 0.5; // Vertical rotation
  //     this.eulers.y -= dx * this.lookSpeed * 0.5; // Horizontal rotation

  //     // Clamp vertical rotation (pitch) to prevent flipping the camera upside down
  //     this.eulers.x = pc.math.clamp(this.eulers.x, 0, 89);
  //     // this.eulers.y = pc.math.clamp(this.eulers.y, -89, 89);

  //     // Create quaternions for pitch and yaw rotation
  //     this.pitch.setFromEulerAngles(this.eulers.x, this.eulers.y, 0); // Vertical rotation (pitch)
  //     // this.yaw.setFromEulerAngles(this.eulers.x, this.eulers.y, 0); // Horizontal rotation (yaw)

  //     // Apply yaw (horizontal rotation) to the character (entity)
  //     // this.entity.setRotation(this.yaw);

  //     // Apply pitch (vertical rotation) to the camera
  //     if (this.cameraEntity) {
  //       this.cameraEntity.setLocalRotation(this.pitch);
  //     }
  //   }
  // };

  // CharacterController.prototype.update = function (dt) {
  //   if (!this.entity.rigidbody) return;

  //   // Track if the character is moving using keyboard keys
  //   this.isMoving =
  //     this.app.keyboard.isPressed(pc.KEY_W) ||
  //     this.app.keyboard.isPressed(pc.KEY_A) ||
  //     this.app.keyboard.isPressed(pc.KEY_S) ||
  //     this.app.keyboard.isPressed(pc.KEY_D) ||
  //     this.app.keyboard.isPressed(pc.KEY_UP) ||
  //     this.app.keyboard.isPressed(pc.KEY_DOWN) ||
  //     this.app.keyboard.isPressed(pc.KEY_LEFT) ||
  //     this.app.keyboard.isPressed(pc.KEY_RIGHT);

  //   const rigidbody = this.entity.rigidbody;
  //   const cameraForward = this.cameraEntity.forward.clone();
  //   const cameraRight = this.cameraEntity.right.clone();

  //   // Make sure to ignore the vertical component of camera movement (no y-axis)
  //   cameraForward.y = 0;
  //   cameraRight.y = 0;

  //   cameraForward.normalize();
  //   cameraRight.normalize();

  //   const movement = new pc.Vec3();
  //   const speed = this.app.keyboard.isPressed(pc.KEY_SHIFT)
  //     ? this.fastSpeed
  //     : this.speed;

  //   // Keyboard-based movement (WASD or arrow keys)
  //   if (
  //     this.app.keyboard.isPressed(pc.KEY_W) ||
  //     this.app.keyboard.isPressed(pc.KEY_UP)
  //   ) {
  //     movement.add(cameraForward);
  //   }
  //   if (
  //     this.app.keyboard.isPressed(pc.KEY_S) ||
  //     this.app.keyboard.isPressed(pc.KEY_DOWN)
  //   ) {
  //     movement.sub(cameraForward);
  //   }
  //   if (
  //     this.app.keyboard.isPressed(pc.KEY_A) ||
  //     this.app.keyboard.isPressed(pc.KEY_LEFT)
  //   ) {
  //     movement.sub(cameraRight);
  //   }
  //   if (
  //     this.app.keyboard.isPressed(pc.KEY_D) ||
  //     this.app.keyboard.isPressed(pc.KEY_RIGHT)
  //   ) {
  //     movement.add(cameraRight);
  //   }

  //   if (!movement.equals(pc.Vec3.ZERO)) {
  //     movement.normalize().scale(speed);
  //   }

  //   const currentVelocity = rigidbody.linearVelocity;
  //   const lerpFactor = Math.min(dt * 12, 1);

  //   // Update target velocity (only x and z components for horizontal movement)
  //   this.targetVelocity.x = movement.x;
  //   this.targetVelocity.z = movement.z;
  //   this.targetVelocity.y = currentVelocity.y;

  //   // Smoothly interpolate between current and target velocity for a smoother movement
  //   this.velocity.lerp(currentVelocity, this.targetVelocity, lerpFactor);

  //   // if (this.app.keyboard.wasPressed(pc.KEY_SPACE)) {
  //   //   this.velocity.y = 4;
  //   // }

  //   rigidbody.linearVelocity = this.velocity;
  // };

  // // Reset isMoving when mouse is released, to ensure it doesn't interfere with the drag mode
  // CharacterController.prototype.onMouseUp = function (event) {
  //   // Check if the event is triggered on an overlay element
  //   if (event.element && event.element.classList.contains("overlay-element")) {
  //     return; // Ignore events on the overlay
  //   }
  //   if (event.button === pc.MOUSEBUTTON_LEFT) {
  //     this.isMouseDown = false;
  //     // this.isDragMode = false;
  //     document.body.style.cursor = "grab";
  //   }
  // };

  // // Ensure mouse dragging only occurs if the character isn't moving
  // CharacterController.prototype.onMouseDown = function (event) {
  //   if (event.element && event.element.classList.contains("overlay-element")) {
  //     return; // Ignore events on the overlay
  //   }
  //   if (event.button === pc.MOUSEBUTTON_LEFT) {
  //     // if (!this.isMoving) {
  //     // this.isDragMode = true;
  //     this.isMouseDown = true;
  //     this.lastX = event.x;
  //     this.lastY = event.y;
  //     document.body.style.cursor = "grabbing";
  //     // }
  //   }
  // };

  // CharacterController.prototype.destroy = function () {
  //   document.removeEventListener("mousemove", this.onMouseMove);
  //   document.removeEventListener("mouseleave", this.onMouseLeave);
  //   this.app.mouse.off(pc.EVENT_MOUSEDOWN, this.onMouseDown, this);
  //   this.app.mouse.off(pc.EVENT_MOUSEUP, this.onMouseUp, this);
  // };
  var CharacterController = pc.createScript("characterController");

  CharacterController.attributes.add("speed", { type: "number", default: 5 });
  CharacterController.attributes.add("jumpImpulse", {
    type: "number",
    default: 400,
  });

  // initialize code called once per entity
  CharacterController.prototype.initialize = function () {
    this.groundCheckRay = new pc.Vec3(0, -1.2, 0);
    this.rayEnd = new pc.Vec3();

    this.groundNormal = new pc.Vec3();
    this.onGround = true;
    this.jumping = false;
  };

  CharacterController.prototype.move = function (direction) {
    if (this.onGround && !this.jumping) {
      var tmp = new pc.Vec3();

      var length = direction.length();
      if (length > 0) {
        // calculate new forward vec parallel to the current ground surface
        tmp.cross(this.groundNormal, direction).cross(tmp, this.groundNormal);
        tmp.normalize().scale(length * this.speed);
      }
      this.entity.rigidbody.linearVelocity = tmp;
    }
  };

  CharacterController.prototype.jump = function () {
    if (this.onGround && !this.jumping) {
      this.entity.rigidbody.applyImpulse(0, this.jumpImpulse, 0);
      this.onGround = false;
      this.jumping = true;
      setTimeout(
        function () {
          this.jumping = false;
        }.bind(this),
        500
      );
    }
  };

  // update code called every frame
  CharacterController.prototype.update = function (dt) {
    var pos = this.entity.getPosition();
    // //console.log('CHRCTR POSITION', this.entity);
    this.rayEnd.add2(pos, this.groundCheckRay);

    // Fire a ray straight down to just below the bottom of the rigid body,
    // if it hits something then the character is standing on something.
    var result = this.app.systems.rigidbody.raycastFirst(pos, this.rayEnd);
    this.onGround = !!result;
    if (result) {
      this.groundNormal.copy(result.normal);
    }
  };

  ////////////////////////////////////////////////////////////////////////////////
  //         First Person Controls That Drive a Character Controller            //
  ////////////////////////////////////////////////////////////////////////////////
  var FirstPersonCamera = pc.createScript("firstPersonCamera");

  FirstPersonCamera.attributes.add("camera", {
    title: "Camera",
    description:
      "The camera controlled by this first person view. It should be a child of the entity to which this script is assigned. If no camera is assigned, the script will create one for you.",
    type: "entity",
  });

  FirstPersonCamera.prototype.initialize = function () {
    var app = this.app;

    // Check the user has set a camera entity for the FPS view
    if (!this.camera) {
      // If not look for a chile of the character controller called 'Camera'
      this.camera = this.entity.findByName("Camera");
      if (!this.camera) {
        // Still don't have a camera so just create one!
        this.camera = new pc.Entity("FPS Camera");
        this.camera.addComponent("camera");
      }
    }

    this.x = new pc.Vec3();
    this.z = new pc.Vec3();
    this.heading = new pc.Vec3();
    this.magnitude = new pc.Vec2();

    this.azimuth = 0;
    this.elevation = 0;

    // Calculate camera azimuth/elevation
    var temp = this.camera.forward.clone();
    temp.y = 0;
    temp.normalize();
    this.azimuth = Math.atan2(-temp.x, -temp.z) * (180 / Math.PI);

    var rot = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, -this.azimuth);
    rot.transformVector(this.camera.forward, temp);
    this.elevation = Math.atan(temp.y, temp.z) * (180 / Math.PI);

    this.forward = 0;
    this.strafe = 0;
    this.jump = false;
    this.cnt = 0;

    app.on(
      "firstperson:forward",
      function (value) {
        this.forward = value;
      },
      this
    );
    app.on(
      "firstperson:strafe",
      function (value) {
        this.strafe = value;
      },
      this
    );
    app.on(
      "firstperson:look",
      function (azimuthDelta, elevationDelta) {
        this.azimuth += azimuthDelta;
        this.elevation += elevationDelta;
        this.elevation = pc.math.clamp(this.elevation, -90, 90);
      },
      this
    );
    app.on(
      "firstperson:jump",
      function () {
        this.jump = true;
      },
      this
    );
  };

  FirstPersonCamera.prototype.postUpdate = function (dt) {
    // Update the camera's orientation
    // this.camera.setEulerAngles(this.elevation, this.azimuth, 0);

    // Yaw on the entity (so the whole character turns)
    this.entity.setEulerAngles(0, this.azimuth, 0);

    // Pitch on the camera (so it looks up/down)
    this.camera.setLocalEulerAngles(this.elevation, 0, 0);

    // Calculate the camera's heading in the XZ plane
    this.z.copy(this.entity.forward);
    this.z.y = 0;
    this.z.normalize();

    this.x.copy(this.entity.right);
    this.x.y = 0;
    this.x.normalize();

    this.heading.set(0, 0, 0);

    // Move forwards/backwards
    if (this.forward !== 0) {
      this.z.scale(this.forward);
      this.heading.add(this.z);
    }

    // Strafe left/right
    if (this.strafe !== 0) {
      this.x.scale(this.strafe);
      this.heading.add(this.x);
    }

    if (this.heading.length() > 0.0001) {
      this.magnitude.set(this.forward, this.strafe);
      this.heading.normalize().scale(this.magnitude.length());
    }

    if (this.jump) {
      this.entity.script.characterController.jump();
      this.jump = false;
    }

    this.entity.script.characterController.move(this.heading);

    var pos = this.camera.getPosition();
    this.app.fire("cameramove", pos);
  };

  ////////////////////////////////////////////////////////////////////////////////
  //  FPS Keyboard Controls (Movement Only - Work Alongside Mouse Look Script)  //
  ////////////////////////////////////////////////////////////////////////////////
  var KeyboardInput = pc.createScript("keyboardInput");

  KeyboardInput.prototype.initialize = function () {
    var app = this.app;

    var updateMovement = function (keyCode, value) {
      // Check if ad is active - if so, block all movement
      if (window.ad === true) {
        return; // Exit early, don't process any movement
      }

      switch (keyCode) {
        case 38: // Up arrow
        case 87: // W
          app.fire("firstperson:forward", value);
          break;
        case 40: // Down arrow
        case 83: // S
          app.fire("firstperson:forward", -value);
          break;
        case 37: // Left arrow
        case 65: // A
          app.fire("firstperson:strafe", -value);
          break;
        case 39: // Right arrow
        case 68: // D
          app.fire("firstperson:strafe", value);
          break;
      }
    };
    var keyDown = function (e) {
      // Also check for ad state in keyDown for jump
      if (window.ad === true) {
        return; // Block all input when ad is active
      }

      if (!e.repeat) {
        updateMovement(e.keyCode, 1);

        if (e.keyCode === 32) {
          // Space
          app.fire("firstperson:jump");
        }
      }
    };
    var keyUp = function (e) {
      // Check for ad state in keyUp as well
      if (window.ad === true) {
        return; // Block all input when ad is active
      }

      updateMovement(e.keyCode, 0);
    };

    // Manage DOM event listeners
    var addEventListeners = function () {
      window.addEventListener("keydown", keyDown, true);
      window.addEventListener("keyup", keyUp, true);
    };
    var removeEventListeners = function () {
      window.removeEventListener("keydown", keyDown, true);
      window.removeEventListener("keyup", keyUp, true);
    };

    this.on("enable", addEventListeners);
    this.on("disable", removeEventListeners);

    addEventListeners();
  };

  ////////////////////////////////////////////////////////////////////////////////
  //                         FPS Mouse Look Controls                            //
  ////////////////////////////////////////////////////////////////////////////////
  var MouseInput = pc.createScript("mouseInput");

  MouseInput.attributes.add("sensitivity", {
    title: "Mouse Sensitivity",
    description: "How sensitive the mouse controls are",
    type: "number",
    default: 0.2,
  });

  MouseInput.prototype.initialize = function () {
    var app = this.app;
    var canvas = app.graphicsDevice.canvas;

    // Track if mouse is down to enable dragging
    this.isMouseDown = false;
    this.lastX = 0;
    this.lastY = 0;

    // Mouse down handler - starts the drag
    var mouseDown = function (e) {
      this.isMouseDown = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;

      // Change cursor to grabbing style
      canvas.style.cursor = "grabbing";
    }.bind(this);

    // Mouse up handler - ends the drag
    var mouseUp = function (e) {
      this.isMouseDown = false;

      // Change cursor back to grab style when not dragging
      canvas.style.cursor = "grab";
    }.bind(this);

    // Mouse move handler - calculate rotation when dragging
    var mouseMove = function (e) {
      if (this.isMouseDown) {
        // Calculate movement delta
        var deltaX = e.clientX - this.lastX;
        var deltaY = e.clientY - this.lastY;

        // Update last position
        this.lastX = e.clientX;
        this.lastY = e.clientY;

        // Apply sensitivity and fire look event
        app.fire(
          "firstperson:look",
          -deltaX * this.sensitivity,
          -deltaY * this.sensitivity
        );
      }
    }.bind(this);

    // Leave handler - handle case when mouse leaves canvas
    var mouseLeave = function (e) {
      this.isMouseDown = false;
      canvas.style.cursor = "grab";
    }.bind(this);

    // Set the initial cursor style
    canvas.style.cursor = "grab";

    // Manage DOM event listeners
    var addEventListeners = function () {
      canvas.addEventListener("mousedown", mouseDown, false);
      canvas.addEventListener("mouseup", mouseUp, false);
      canvas.addEventListener("mousemove", mouseMove, false);
      canvas.addEventListener("mouseleave", mouseLeave, false);

      // Prevent context menu when right-clicking
      canvas.addEventListener(
        "contextmenu",
        function (e) {
          e.preventDefault();
        },
        false
      );
    };

    var removeEventListeners = function () {
      canvas.removeEventListener("mousedown", mouseDown, false);
      canvas.removeEventListener("mouseup", mouseUp, false);
      canvas.removeEventListener("mousemove", mouseMove, false);
      canvas.removeEventListener("mouseleave", mouseLeave, false);

      // Reset cursor
      canvas.style.cursor = "auto";
    };

    this.on("enable", addEventListeners);
    this.on("disable", removeEventListeners);

    addEventListeners();
  };

  // Utility function for both touch and gamepad handling of deadzones
  // Takes a 2-axis joystick position in the range -1 to 1 and applies
  // an upper and lower radial deadzone, remapping values in the legal
  // range from 0 to 1.
  function applyRadialDeadZone(pos, remappedPos, deadZoneLow, deadZoneHigh) {
    var magnitude = pos.length();

    if (magnitude > deadZoneLow) {
      var legalRange = 1 - deadZoneHigh - deadZoneLow;
      var normalizedMag = Math.min(1, (magnitude - deadZoneLow) / legalRange);
      var scale = normalizedMag / magnitude;
      remappedPos.copy(pos).scale(scale);
    } else {
      remappedPos.set(0, 0);
    }
  }

  ////////////////////////////////////////////////////////////////////////////////
  //                     Device Detection Utility                               //
  ////////////////////////////////////////////////////////////////////////////////

  // Helper function to detect if the device is mobile
  function isMobileDevice() {
    // Check if the device supports touch events
    const hasTouchSupport =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    // Check if the user agent contains mobile indicators
    const userAgentCheck =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

    // Consider tablets as mobile devices for touch controls
    return hasTouchSupport && userAgentCheck;
  }

  ////////////////////////////////////////////////////////////////////////////////
  //                 Visual Joystick FPS Touch Controls                         //
  ////////////////////////////////////////////////////////////////////////////////
  var TouchInput = pc.createScript("touchInput");

  TouchInput.attributes.add("deadZone", {
    title: "Dead Zone",
    description:
      "Radial thickness of inner dead zone of the virtual joysticks. This dead zone ensures the virtual joysticks report a value of 0 even if a touch deviates a small amount from the initial touch.",
    type: "number",
    min: 0,
    max: 0.4,
    default: 0.3,
  });
  TouchInput.attributes.add("turnSpeed", {
    title: "Turn Speed",
    description: "Maximum turn speed in degrees per second",
    type: "number",
    default: 150,
  });
  TouchInput.attributes.add("joystickSizePercent", {
    title: "Joystick Size",
    description:
      "Size of the joystick as a percentage of the smaller screen dimension (width or height)",
    type: "number",
    default: 12,
    min: 5,
    max: 30,
  });
  TouchInput.attributes.add("knobSizePercent", {
    title: "Knob Size",
    description: "Size of the inner knob as a percentage of the joystick size",
    type: "number",
    default: 50,
    min: 30,
    max: 70,
  });
  TouchInput.attributes.add("doubleTapInterval", {
    title: "Double Tap Interval",
    description:
      "The time in milliseconds between two taps for a double tap to register. A double tap will trigger a jump.",
    type: "number",
    default: 300,
  });
  TouchInput.attributes.add("joystickColor", {
    title: "Joystick Color",
    description: "The color of the joystick outer circle",
    type: "string",
    default: "rgba(0, 0, 0, 0.3)", // Change to a darker, semi-transparent color
  });

  TouchInput.attributes.add("knobColor", {
    title: "Knob Color",
    description: "The color of the joystick inner knob",
    type: "string",
    default: "rgba(150, 150, 150, 0.5)", // Gray, semi-transparent for the knob
  });
  TouchInput.attributes.add("joystickPositionX", {
    title: "Joystick Position X",
    description:
      "Horizontal position of the joystick from the left edge (in percentage of screen width, 0-100)",
    type: "number",
    default: 20,
    min: 5,
    max: 95,
  });
  TouchInput.attributes.add("joystickPositionY", {
    title: "Joystick Position Y",
    description:
      "Vertical position of the joystick from the bottom edge (in percentage of screen height, 0-100)",
    type: "number",
    default: 25,
    min: 5,
    max: 95,
  });

  // Add new attributes for the "Move" label
  TouchInput.attributes.add("showMoveLabel", {
    title: "Show Move Label",
    description: 'Whether to show the "Move" label below the joystick',
    type: "boolean",
    default: true,
  });

  TouchInput.attributes.add("labelDistancePercent", {
    title: "Label Distance",
    description:
      "Distance of the label from the bottom of the joystick (as percentage of joystick size)",
    type: "number",
    default: 30,
    min: 10,
    max: 100,
  });

  TouchInput.attributes.add("labelWidth", {
    title: "Label Width",
    description: "Width of the move label in pixels",
    type: "number",
    default: 80,
  });

  TouchInput.attributes.add("labelHeight", {
    title: "Label Height",
    description: "Height of the move label in pixels",
    type: "number",
    default: 30,
  });

  TouchInput.attributes.add("labelFontSize", {
    title: "Label Font Size",
    description: "Font size for the move label",
    type: "number",
    default: 14,
  });

  // Add zoom attributes
  TouchInput.attributes.add("zoomSensitivity", {
    title: "Zoom Sensitivity",
    description: "Sensitivity for pinch-to-zoom and mouse wheel zoom",
    type: "number",
    default: 2,
    min: 0.1,
    max: 10,
  });

  TouchInput.attributes.add("minFov", {
    title: "Min FOV",
    description: "Minimum field of view (zoom in limit)",
    type: "number",
    default: 20,
    min: 5,
    max: 120,
  });

  TouchInput.attributes.add("maxFov", {
    title: "Max FOV",
    description: "Maximum field of view (zoom out limit)",
    type: "number",
    default: 90,
    min: 5,
    max: 120,
  });

  TouchInput.prototype.hasTouchCapability = function () {
    // First, check if the device has touch capability at all
    var hasTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0 ||
      (window.DocumentTouch && document instanceof DocumentTouch) ||
      "ontouchstart" in document.documentElement;

    if (!hasTouch) return false;

    var userAgent = navigator.userAgent.toLowerCase();

    // Check for specific tablet/mobile indicators
    var isTabletOrMobile =
      // iOS devices (iPhone, iPad, iPod)
      /iphone|ipad|ipod/i.test(userAgent) ||
      // Android devices
      /android/i.test(userAgent) ||
      // Windows tablets
      /windows phone|iemobile|wpdesktop/i.test(userAgent) ||
      // Other mobile devices
      /mobile|tablet|kindle|silk|opera mini|opera mobi/i.test(userAgent);

    // If it's clearly a tablet/mobile, return true
    if (isTabletOrMobile) return true;

    // For devices that might be ambiguous (like Surface Pro),
    // check if primary input is touch
    if (window.matchMedia) {
      var hasCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      var hasNoHover = window.matchMedia("(hover: none)").matches;

      // If primary input is touch (coarse) OR can't hover, it's likely a tablet
      if (hasCoarsePointer || hasNoHover) {
        return true;
      }
    }

    // Additional check for iPad that reports as Mac
    // iPad Pro and newer iPads on iOS 13+ report as MacIntel
    if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) {
      return true;
    }

    // If we get here, it's likely a desktop with touch (like a touchscreen laptop)
    return false;
  };
  // Define the calculateJoystickDimensions method on the prototype
  TouchInput.prototype.calculateJoystickDimensions = function () {
    // Use the smaller dimension (width or height) to base the joystick size
    var minDimension = Math.min(
      this.joystickCanvas.width,
      this.joystickCanvas.height
    );

    // Calculate outer radius based on percentage of the min dimension
    this.outerRadius = (minDimension * this.joystickSizePercent) / 100;

    // Calculate inner radius based on percentage of outer radius
    this.innerRadius = this.outerRadius * (this.knobSizePercent / 100);

    // Calculate label dimensions
    this.labelWidth = this.labelWidth || 80; // Default width if not set
    this.labelHeight = this.labelHeight || 30; // Default height if not set
  };

  TouchInput.prototype.initialize = function () {
    var app = this.app;
    var graphicsDevice = app.graphicsDevice;
    var canvas = graphicsDevice.canvas;

    // Check if we're on a mobile device - if not, don't initialize the touch controls
    // this.isMobile = isMobileDevice();
    this.isMobile = this.hasTouchCapability();

    if (!this.isMobile) {
      //console.log('Not a mobile device - touch controls disabled');
      // Still initialize zoom for desktop
      this.initializeZoom();
      return; // Exit initialization if not on mobile
    }

    //console.log('Mobile device detected - initializing touch controls');

    this.remappedPos = new pc.Vec2();
    this.lastStrafe = 0;
    this.lastForward = 0;

    // Initialize zoom variables
    this.pinchStartDistance = 0;
    this.lastZoomFov = null;

    // Create a new canvas for drawing the joystick UI
    this.joystickCanvas = document.createElement("canvas");
    this.joystickCanvas.width = canvas.clientWidth;
    this.joystickCanvas.height = canvas.clientHeight;
    this.joystickCanvas.style.position = "absolute";
    this.joystickCanvas.style.left = "0";
    this.joystickCanvas.style.top = "0";
    this.joystickCanvas.style.pointerEvents = "none"; // Allow touch events to pass through
    this.joystickCanvas.style.zIndex = "100";
    document.body.appendChild(this.joystickCanvas);
    this.joystickCtx = this.joystickCanvas.getContext("2d");

    // Calculate dynamic joystick sizes based on screen dimensions
    this.calculateJoystickDimensions();

    // Set fixed position for the joystick based on configured position
    var posX = (this.joystickPositionX / 100) * canvas.clientWidth;
    // var posX = canvas.clientWidth * 0.5;
    var posY =
      canvas.clientHeight -
      (this.joystickPositionY / 100) * canvas.clientHeight;

    this.leftStick = {
      identifier: -1,
      center: new pc.Vec2(posX, posY),
      pos: new pc.Vec2(0, 0),
      active: false,
    };
    this.rightStick = {
      identifier: -1,
      center: new pc.Vec2(),
      pos: new pc.Vec2(),
    };

    this.lastRightTap = 0;

    var touchStart = function (e) {
      // e.preventDefault();

      var touches = e.changedTouches;

      for (var i = 0; i < touches.length; i++) {
        var touch = touches[i];

        // Check if the touch is within the joystick area
        if (
          this.isPointInJoystick(touch.pageX, touch.pageY) &&
          this.leftStick.identifier === -1
        ) {
          // Touch is on the joystick for movement
          this.leftStick.identifier = touch.identifier;
          this.leftStick.active = true;

          // Calculate initial position relative to the center
          var deltaX = touch.pageX - this.leftStick.center.x;
          var deltaY = touch.pageY - this.leftStick.center.y;

          // Calculate the distance
          var distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          // Clamp to outer radius
          if (distance > this.outerRadius) {
            var scale = this.outerRadius / distance;
            deltaX *= scale;
            deltaY *= scale;
          }

          // Update position for movement calculation
          this.leftStick.pos.set(
            deltaX / this.outerRadius,
            deltaY / this.outerRadius
          );

          // Redraw the joystick
          this.drawJoystick();
        } else if (
          !this.isPointInJoystick(touch.pageX, touch.pageY) &&
          this.rightStick.identifier === -1
        ) {
          // Any touch outside the joystick area is for camera rotation
          this.rightStick.identifier = touch.identifier;
          this.rightStick.center.set(touch.pageX, touch.pageY);
          this.rightStick.pos.set(0, 0);

          // See how long since the last tap to detect a double tap (jump)
          var now = Date.now();
          if (now - this.lastRightTap < this.doubleTapInterval) {
            app.fire("firstperson:jump");
          }
          this.lastRightTap = now;
        }
      }
    }.bind(this);

    var touchMove = function (e) {
      e.preventDefault();

      var touches = e.changedTouches;

      for (var i = 0; i < touches.length; i++) {
        var touch = touches[i];

        // Update the current positions of the two virtual joysticks
        if (touch.identifier === this.leftStick.identifier) {
          // Calculate the delta from the center
          var deltaX = touch.pageX - this.leftStick.center.x;
          var deltaY = touch.pageY - this.leftStick.center.y;

          // Calculate the distance
          var distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          // Clamp to outer radius
          if (distance > this.outerRadius) {
            var scale = this.outerRadius / distance;
            deltaX *= scale;
            deltaY *= scale;
          }

          // Update position for movement calculation
          this.leftStick.pos.set(
            deltaX / this.outerRadius,
            deltaY / this.outerRadius
          );

          // Redraw the joystick
          this.drawJoystick();
        } else if (touch.identifier === this.rightStick.identifier) {
          this.rightStick.pos.set(touch.pageX, touch.pageY);
          this.rightStick.pos.sub(this.rightStick.center);
          this.rightStick.pos.scale(1 / this.outerRadius);
        }
      }
    }.bind(this);

    var touchEnd = function (e) {
      // e.preventDefault();

      var touches = e.changedTouches;

      // Reset pinch if no touches remain
      if (e.touches.length === 0) {
        this.pinchStartDistance = 0;
        this.lastZoomFov = null;
      }

      for (var i = 0; i < touches.length; i++) {
        var touch = touches[i];

        // If this touch is one of the sticks, get rid of it...
        if (touch.identifier === this.leftStick.identifier) {
          this.leftStick.identifier = -1;
          this.leftStick.active = false;
          this.leftStick.pos.set(0, 0); // Reset position to center
          app.fire("firstperson:forward", 0);
          app.fire("firstperson:strafe", 0);
          this.drawJoystick(); // Redraw the joystick in its default state
        } else if (touch.identifier === this.rightStick.identifier) {
          this.rightStick.identifier = -1;
        }
      }
    }.bind(this);

    // Helper function to check if a point is within the joystick area
    this.isPointInJoystick = function (x, y) {
      var dist = Math.sqrt(
        Math.pow(x - this.leftStick.center.x, 2) +
          Math.pow(y - this.leftStick.center.y, 2)
      );
      return dist <= this.outerRadius * 1.5; // Slightly larger touch area for better usability
    };

    // Manage DOM event listeners
    var addEventListeners = function () {
      canvas.addEventListener("touchstart", touchStart, false);
      canvas.addEventListener("touchmove", touchMove, false);
      canvas.addEventListener("touchend", touchEnd, false);

      // Listen for window resize to adjust the joystick canvas size
      window.addEventListener("resize", this.onWindowResize.bind(this), false);
    }.bind(this);

    var removeEventListeners = function () {
      canvas.removeEventListener("touchstart", touchStart, false);
      canvas.removeEventListener("touchmove", touchMove, false);
      canvas.removeEventListener("touchend", touchEnd, false);
      window.removeEventListener(
        "resize",
        this.onWindowResize.bind(this),
        false
      );

      // Remove the joystick canvas
      if (this.joystickCanvas && this.joystickCanvas.parentNode) {
        this.joystickCanvas.parentNode.removeChild(this.joystickCanvas);
      }
    }.bind(this);

    this.on("enable", addEventListeners);
    this.on("disable", removeEventListeners);

    addEventListeners();

    // Initialize zoom functionality
    this.initializeZoom();

    // Initial draw to show the joystick
    this.drawJoystick();
  };

  // Initialize zoom functionality (works for both mobile and desktop)
  TouchInput.prototype.initializeZoom = function () {
    var canvas = this.app.graphicsDevice.canvas;

    // Mouse wheel zoom for desktop
    var mouseWheelHandler = function (e) {
      e.preventDefault();

      var delta = e.deltaY || e.detail || e.wheelDelta;
      var zoomDirection = delta > 0 ? 1 : -1;

      this.handleZoom(zoomDirection * this.zoomSensitivity);
    }.bind(this);

    // Add mouse wheel event listener
    canvas.addEventListener("wheel", mouseWheelHandler, { passive: false });
    canvas.addEventListener("DOMMouseScroll", mouseWheelHandler, {
      passive: false,
    }); // Firefox

    // Store reference for cleanup
    this.mouseWheelHandler = mouseWheelHandler;

    // Clean up on disable
    this.on(
      "disable",
      function () {
        canvas.removeEventListener("wheel", this.mouseWheelHandler);
        canvas.removeEventListener("DOMMouseScroll", this.mouseWheelHandler);
      }.bind(this)
    );
  };

  // Handle pinch start
  TouchInput.prototype.handlePinchStart = function (touches) {
    if (touches.length === 2) {
      var touch1 = touches[0];
      var touch2 = touches[1];

      var dx = touch1.pageX - touch2.pageX;
      var dy = touch1.pageY - touch2.pageY;
      this.pinchStartDistance = Math.sqrt(dx * dx + dy * dy);

      // Store current FOV as starting point
      var camera = this.app.root.findByName("Camera");
      if (camera && camera.camera) {
        this.lastZoomFov = camera.camera.fov;
      }
    }
  };

  // Handle pinch move
  TouchInput.prototype.handlePinchMove = function (touches) {
    if (touches.length === 2 && this.pinchStartDistance > 0) {
      var touch1 = touches[0];
      var touch2 = touches[1];

      var dx = touch1.pageX - touch2.pageX;
      var dy = touch1.pageY - touch2.pageY;
      var currentDistance = Math.sqrt(dx * dx + dy * dy);

      var scale = currentDistance / this.pinchStartDistance;
      var zoomDelta = (1 - scale) * this.zoomSensitivity * 10;

      this.handleZoom(zoomDelta);
    }
  };

  // Handle zoom (both pinch and mouse wheel)
  TouchInput.prototype.handleZoom = function (zoomDelta) {
    var camera = this.app.root.findByName("Camera");
    if (!camera || !camera.camera) {
      // Try to find camera by tag if name doesn't work
      var cameras = this.app.root.findByTag("camera");
      if (cameras.length > 0) {
        camera = cameras[0];
      } else {
        return; // No camera found
      }
    }

    var currentFov = camera.camera.fov;
    var newFov = currentFov + zoomDelta;

    // Clamp FOV to min/max values
    newFov = Math.max(this.minFov, Math.min(this.maxFov, newFov));

    camera.camera.fov = newFov;

    // Fire zoom event if needed by other scripts
    this.app.fire("firstperson:zoom", newFov);
  };

  TouchInput.prototype.onWindowResize = function () {
    // If not on mobile, don't do anything
    if (!this.isMobile) return;

    var canvas = this.app.graphicsDevice.canvas;
    this.joystickCanvas.width = canvas.clientWidth;
    this.joystickCanvas.height = canvas.clientHeight;

    // Recalculate joystick dimensions when screen size changes
    this.calculateJoystickDimensions();

    // Update the joystick center position when window resizes
    var posX = (this.joystickPositionX / 100) * canvas.clientWidth;
    // var posX = canvas.clientWidth * 0.5;
    var posY =
      canvas.clientHeight -
      (this.joystickPositionY / 100) * canvas.clientHeight;

    this.leftStick.center.set(posX, posY);

    this.drawJoystick();
  };

  TouchInput.prototype.drawJoystick = function () {
    // If not on mobile or joystick canvas doesn't exist, don't draw anything
    if (!this.isMobile || !this.joystickCtx) return;

    if (window.chatOpened || window.showReport) {
      this.joystickCtx.clearRect(
        0,
        0,
        this.joystickCanvas.width,
        this.joystickCanvas.height
      );
      return;
    }
    // Clear the canvas
    this.joystickCtx.clearRect(
      0,
      0,
      this.joystickCanvas.width,
      this.joystickCanvas.height
    );

    // Draw the outer circle (base)
    this.joystickCtx.beginPath();
    this.joystickCtx.arc(
      this.leftStick.center.x,
      this.leftStick.center.y,
      this.outerRadius,
      0,
      Math.PI * 2
    );
    this.joystickCtx.fillStyle = "rgba(45,46,46,255)"; // Dark, semi-transparent background
    this.joystickCtx.fill();
    this.joystickCtx.strokeStyle = "rgba(50, 50, 50, 0.4)";
    this.joystickCtx.lineWidth = 1;
    this.joystickCtx.stroke();

    // Calculate the knob position
    var knobX =
      this.leftStick.center.x + this.leftStick.pos.x * this.outerRadius;
    var knobY =
      this.leftStick.center.y + this.leftStick.pos.y * this.outerRadius;

    // Draw the inner knob first
    this.joystickCtx.beginPath();
    this.joystickCtx.arc(knobX, knobY, this.innerRadius, 0, Math.PI * 2);
    this.joystickCtx.fillStyle = "rgba(80,80,80,255)";
    this.joystickCtx.fill();
    this.joystickCtx.strokeStyle = "rgba(150, 150, 150, 0.5)";
    this.joystickCtx.lineWidth = 1.5;
    this.joystickCtx.stroke();

    // Draw the 4 dots inside the knob in a cross pattern
    // Position dots closer to the edge (80% from center to edge)
    var dotDistance = this.innerRadius * 0.75;
    // Make dots smaller (8% of inner radius instead of 15%)
    var dotSize = this.innerRadius * 0.08;

    var dotPositions = [
      { x: 0, y: -dotDistance }, // top
      { x: dotDistance, y: 0 }, // right
      { x: 0, y: dotDistance }, // bottom
      { x: -dotDistance, y: 0 }, // left
    ];

    for (var i = 0; i < dotPositions.length; i++) {
      var dotX = knobX + dotPositions[i].x;
      var dotY = knobY + dotPositions[i].y;

      this.joystickCtx.beginPath();
      this.joystickCtx.arc(dotX, dotY, dotSize, 0, Math.PI * 2);
      this.joystickCtx.fillStyle = "rgba(180, 180, 180, 0.6)";
      this.joystickCtx.fill();
    }

    // Draw "Move" label below the joystick
    if (this.showMoveLabel) {
      this.drawMoveLabel();
    }
  };

  // New method to draw the "Move" label
  TouchInput.prototype.drawMoveLabel = function () {
    if (!this.joystickCtx) return;

    // Calculate label position below joystick
    var labelX = this.leftStick.center.x - this.labelWidth / 2;
    var labelDistance = (this.outerRadius * this.labelDistancePercent) / 100;
    var labelY = this.leftStick.center.y + this.outerRadius + labelDistance;

    // Draw label background (rectangle)
    this.joystickCtx.fillStyle = "rgba(45,46,46,255)"; // Match joystick color
    this.joystickCtx.strokeStyle = "rgba(80,80,80,255)"; // Slightly lighter border
    this.joystickCtx.lineWidth = 1;

    // Draw rounded rectangle for the label
    this.roundRect(
      this.joystickCtx,
      labelX,
      labelY,
      this.labelWidth,
      this.labelHeight,
      8 // Corner radius
    );

    // Draw the text "Move"
    this.joystickCtx.fillStyle = "rgba(200,200,200,255)"; // Light text color
    this.joystickCtx.font = this.labelFontSize + "px Arial";
    this.joystickCtx.textAlign = "center";
    this.joystickCtx.textBaseline = "middle";
    this.joystickCtx.fillText(
      "Move",
      this.leftStick.center.x,
      labelY + this.labelHeight / 2
    );
  };

  // Helper method to draw rounded rectangles
  TouchInput.prototype.roundRect = function (ctx, x, y, width, height, radius) {
    if (typeof radius === "undefined") {
      radius = 5;
    }

    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();

    ctx.fill();
    ctx.stroke();
  };

  TouchInput.prototype.update = function (dt) {
    if (!this.isMobile) return;
    if (window.chatOpened || window.hideJoystick || window.showReport) {
      if (this.joystickCtx) {
        this.joystickCtx.clearRect(
          0,
          0,
          this.joystickCanvas.width,
          this.joystickCanvas.height
        );
      }
      return;
    } else {
      this.drawJoystick();
    }
    var app = this.app;

    // Moving
    if (this.leftStick && this.leftStick.identifier !== -1) {
      // Apply a lower radial dead zone. We don't need an upper zone like with a real joypad
      applyRadialDeadZone(
        this.leftStick.pos,
        this.remappedPos,
        this.deadZone,
        0
      );

      var strafe = this.remappedPos.x;
      if (this.lastStrafe !== strafe) {
        app.fire("firstperson:strafe", strafe);
        this.lastStrafe = strafe;
      }
      var forward = -this.remappedPos.y;
      if (this.lastForward !== forward) {
        app.fire("firstperson:forward", forward);
        this.lastForward = forward;
      }
    }

    // Looking
    if (this.rightStick && this.rightStick.identifier !== -1) {
      // Apply a lower radial dead zone. We don't need an upper zone like with a real joypad
      applyRadialDeadZone(
        this.rightStick.pos,
        this.remappedPos,
        this.deadZone,
        0
      );

      var lookLeftRight = -this.remappedPos.x * this.turnSpeed * dt;
      var lookUpDown = -this.remappedPos.y * this.turnSpeed * dt;
      app.fire("firstperson:look", lookLeftRight, lookUpDown);
    }
  };

  var SwipeCameraRotation = pc.createScript("swipeCameraRotation");

  SwipeCameraRotation.attributes.add("camera", {
    title: "Camera",
    description: "The camera to be rotated by swipe or mouse movements",
    type: "entity",
  });

  SwipeCameraRotation.attributes.add("sensitivity", {
    title: "Sensitivity",
    description: "How sensitive the rotation controls are",
    type: "number",
    default: 0.2,
  });

  SwipeCameraRotation.attributes.add("turnSpeed", {
    title: "Turn Speed",
    description: "Maximum turn speed in degrees per second for touch swipes",
    type: "number",
    default: 150,
  });

  SwipeCameraRotation.attributes.add("allowRaycast", {
    title: "Allow Raycast",
    description: "Allow raycast to take precedence over camera rotation",
    type: "boolean",
    default: true,
  });

  SwipeCameraRotation.attributes.add("mouseDragThreshold", {
    title: "Mouse Drag Threshold",
    description: "Minimum mouse movement before starting rotation (pixels)",
    type: "number",
    default: 3,
  });

  // Add zoom-related attributes
  SwipeCameraRotation.attributes.add("zoomSensitivity", {
    title: "Zoom Sensitivity",
    description: "How sensitive the pinch zoom is",
    type: "number",
    default: 0.2,
  });

  SwipeCameraRotation.attributes.add("minFov", {
    title: "Minimum FOV",
    description: "Minimum field of view (zoom in limit)",
    type: "number",
    default: 20,
  });

  SwipeCameraRotation.attributes.add("maxFov", {
    title: "Maximum FOV",
    description: "Maximum field of view (zoom out limit)",
    type: "number",
    default: 90,
  });

  // Add smooth rotation attributes
  SwipeCameraRotation.attributes.add("rotationDuration", {
    title: "Rotation Duration",
    description: "Duration in seconds for smooth rotation to entity",
    type: "number",
    default: 1.5,
  });

  SwipeCameraRotation.attributes.add("rotationEasing", {
    title: "Rotation Easing",
    description: "Easing function for smooth rotation",
    type: "string",
    default: "InOutCubic",
    enum: [
      { Linear: "Linear" },
      { InOutQuad: "InOutQuad" },
      { InOutCubic: "InOutCubic" },
      { InOutExpo: "InOutExpo" },
    ],
  });

  // Add zoom animation attributes
  SwipeCameraRotation.attributes.add("zoomDuration", {
    title: "Zoom Duration",
    description: "Duration in seconds for smooth zoom animation",
    type: "number",
    default: 1.5,
  });

  SwipeCameraRotation.attributes.add("zoomWithRotation", {
    title: "Zoom With Rotation",
    description: "Whether to zoom simultaneously with rotation or after",
    type: "boolean",
    default: true,
  });

  SwipeCameraRotation.prototype.initialize = function () {
    var app = this.app;
    var canvas = app.graphicsDevice.canvas;

    // Check if the user has set a camera entity
    if (!this.camera) {
      // If not, look for a child called 'Camera'
      this.camera = this.entity.findByName("Camera");
      if (!this.camera) {
        // Still don't have a camera so create one
        this.camera = new pc.Entity("Swipe Camera");
        this.camera.addComponent("camera");
        this.entity.addChild(this.camera);
      }
    }

    this.azimuth = 0; // Horizontal rotation angle
    this.isMobile = this.isMobileDevice();

    // Initialize mouse control variables
    this.isMouseDown = false;
    this.mouseStartX = 0;
    this.mouseLastX = 0;
    this.isMouseRotating = false;
    this.mouseTotalMovement = 0;

    // Initialize touch control variables
    this.touchId = -1;
    this.lastTouchX = 0;
    this.isTouchRotating = false;

    // Initialize pinch zoom variables
    this.isPinching = false;
    this.lastPinchDistance = 0;
    this.pinchTouchIds = [-1, -1];
    this.pinchTouches = [{}, {}];

    // Store initial FOV
    this.initialFov = this.camera.camera.fov;

    // Initialize smooth rotation variables
    this.isRotatingToTarget = false;
    this.rotationStartTime = 0;
    this.rotationStartAngle = 0;
    this.rotationTargetAngle = 0;

    // Initialize smooth zoom variables
    this.isZoomingToTarget = false;
    this.zoomStartTime = 0;
    this.zoomStartFov = 0;
    this.zoomTargetFov = 0;

    // Listen for the focus entity event
    this.app.on("focusEntity", this.onFocusEntity, this);

    // Mouse event handlers
    var mouseDown = function (e) {
      // Check if clicking on overlay element - if so, don't do anything
      if (e.target && e.target.closest(".overlay-element")) {
        return;
      }

      // Cancel any ongoing smooth rotation and zoom
      this.isRotatingToTarget = false;
      this.isZoomingToTarget = false;

      this.isMouseDown = true;
      this.mouseStartX = e.clientX;
      this.mouseLastX = e.clientX;
      this.isMouseRotating = false;
      this.mouseTotalMovement = 0;

      canvas.style.cursor = "grabbing";
      e.preventDefault();
    }.bind(this);

    var mouseUp = function (e) {
      if (!this.isMouseDown) return;

      // If we didn't rotate and total movement is small, treat as a click for raycast
      if (
        !this.isMouseRotating &&
        this.mouseTotalMovement < this.mouseDragThreshold &&
        this.allowRaycast
      ) {
        // Allow the click event to propagate for raycasting
        // Don't prevent default here
      } else {
        e.preventDefault();
      }

      // Reset states
      this.isMouseDown = false;
      this.isMouseRotating = false;
      this.mouseTotalMovement = 0;
      canvas.style.cursor = "grab";
    }.bind(this);

    var mouseMove = function (e) {
      if (!this.isMouseDown) return;

      // Cancel any ongoing smooth rotation and zoom
      if (this.isRotatingToTarget) {
        this.isRotatingToTarget = false;
        this.isZoomingToTarget = false;
      }

      // Calculate horizontal movement delta
      var deltaX = e.clientX - this.mouseLastX;
      this.mouseLastX = e.clientX;

      // Track total movement since mouse down
      this.mouseTotalMovement += Math.abs(deltaX);

      // Start rotating if we've moved enough
      if (
        !this.isMouseRotating &&
        this.mouseTotalMovement >= this.mouseDragThreshold
      ) {
        this.isMouseRotating = true;
      }

      // Apply rotation if we're in rotation mode
      if (this.isMouseRotating) {
        // Only apply horizontal rotation
        this.azimuth -= deltaX * this.sensitivity;

        // Update entity rotation immediately
        this.entity.setEulerAngles(0, this.azimuth, 0);

        e.preventDefault();
      }
    }.bind(this);

    var mouseLeave = function (e) {
      this.isMouseDown = false;
      this.isMouseRotating = false;
      this.mouseTotalMovement = 0;
      canvas.style.cursor = "grab";
    }.bind(this);

    // Helper function to get pinch distance
    var getPinchDistance = function (touch1, touch2) {
      var dx = touch1.clientX - touch2.clientX;
      var dy = touch1.clientY - touch2.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    // Touch event handlers
    var touchStart = function (e) {
      // Check if touching overlay element
      let touch = e.changedTouches[0];
      const elementsAtPoint = document.elementsFromPoint(
        touch.clientX,
        touch.clientY
      );
      const hasOverlayElement = elementsAtPoint.some(
        (element) =>
          element.classList.contains("overlay-element") ||
          element.closest(".overlay-element")
      );

      if (hasOverlayElement) {
        return;
      }

      // Cancel any ongoing smooth rotation and zoom
      this.isRotatingToTarget = false;
      this.isZoomingToTarget = false;

      // Handle multiple touches for pinch zoom
      if (e.touches.length === 2 && !this.isPinching) {
        // Start pinch zoom
        this.isPinching = true;
        this.isTouchRotating = false;
        this.touchId = -1; // Reset single touch tracking

        // Store both touches
        this.pinchTouchIds[0] = e.touches[0].identifier;
        this.pinchTouchIds[1] = e.touches[1].identifier;
        this.pinchTouches[0] = {
          clientX: e.touches[0].clientX,
          clientY: e.touches[0].clientY,
        };
        this.pinchTouches[1] = {
          clientX: e.touches[1].clientX,
          clientY: e.touches[1].clientY,
        };

        // Calculate initial pinch distance
        this.lastPinchDistance = getPinchDistance(e.touches[0], e.touches[1]);

        e.preventDefault();
      } else if (e.touches.length === 1 && !this.isPinching) {
        // Single touch - rotation logic
        if (this.touchId === -1 && e.changedTouches.length > 0) {
          touch = e.changedTouches[0];
          this.touchId = touch.identifier;
          this.lastTouchX = touch.clientX;
          this.isTouchRotating = false;
        }
      }
    }.bind(this);

    var touchMove = function (e) {
      if (this.isPinching && e.touches.length >= 2) {
        // Find our tracked touches
        var touch1 = null;
        var touch2 = null;

        for (var i = 0; i < e.touches.length; i++) {
          if (e.touches[i].identifier === this.pinchTouchIds[0]) {
            touch1 = e.touches[i];
          } else if (e.touches[i].identifier === this.pinchTouchIds[1]) {
            touch2 = e.touches[i];
          }
        }

        if (touch1 && touch2) {
          // Calculate current pinch distance
          var currentPinchDistance = getPinchDistance(touch1, touch2);
          var pinchDelta = currentPinchDistance - this.lastPinchDistance;

          // Update FOV based on pinch
          var currentFov = this.camera.camera.fov;
          var newFov = currentFov - pinchDelta * this.zoomSensitivity;

          // Clamp FOV within limits
          newFov = Math.max(this.minFov, Math.min(this.maxFov, newFov));
          this.camera.camera.fov = newFov;

          // Update last pinch distance
          this.lastPinchDistance = currentPinchDistance;

          e.preventDefault();
        }
      } else if (!this.isPinching) {
        // Cancel any ongoing smooth rotation and zoom
        if (this.isTouchRotating && this.isRotatingToTarget) {
          this.isRotatingToTarget = false;
          this.isZoomingToTarget = false;
        }

        // Single touch - rotation logic
        for (var i = 0; i < e.changedTouches.length; i++) {
          var touch = e.changedTouches[i];

          if (touch.identifier === this.touchId) {
            // Calculate swipe distance
            var deltaX = touch.clientX - this.lastTouchX;
            this.lastTouchX = touch.clientX;

            // If we've moved enough, switch to rotation mode
            if (!this.isTouchRotating && Math.abs(deltaX) > 10) {
              this.isTouchRotating = true;
            }

            // Apply rotation if we're in rotation mode
            if (this.isTouchRotating) {
              // Apply horizontal rotation based on swipe
              this.azimuth -= deltaX * this.sensitivity;

              // Update entity rotation immediately
              this.entity.setEulerAngles(0, this.azimuth, 0);

              e.preventDefault();
            }
            break;
          }
        }
      }
    }.bind(this);

    var touchEnd = function (e) {
      // Check if pinch is ending
      if (this.isPinching) {
        // Check if we still have 2 or more touches
        if (e.touches.length < 2) {
          this.isPinching = false;
          this.pinchTouchIds = [-1, -1];

          // If there's still one touch, we might want to start tracking it for rotation
          if (e.touches.length === 1) {
            this.touchId = e.touches[0].identifier;
            this.lastTouchX = e.touches[0].clientX;
            this.isTouchRotating = false;
          }
        }
      } else {
        // Single touch end
        for (var i = 0; i < e.changedTouches.length; i++) {
          var touch = e.changedTouches[i];

          if (touch.identifier === this.touchId) {
            // If we never started rotating and raycast is allowed, let the tap through
            if (!this.isTouchRotating && this.allowRaycast) {
              // Don't prevent default so the raycast can happen
            } else {
              e.preventDefault();
            }

            // Reset tracking
            this.touchId = -1;
            this.isTouchRotating = false;
            break;
          }
        }
      }
    }.bind(this);

    // Mouse wheel zoom support
    var mouseWheel = function (e) {
      e.preventDefault();

      // Cancel any ongoing zoom animation
      this.isZoomingToTarget = false;

      var delta = e.deltaY || e.detail || e.wheelDelta;
      var currentFov = this.camera.camera.fov;
      var newFov = currentFov + (delta > 0 ? 2 : -2);

      // Clamp FOV within limits
      newFov = Math.max(this.minFov, Math.min(this.maxFov, newFov));
      this.camera.camera.fov = newFov;
    }.bind(this);

    // Set initial cursor style
    canvas.style.cursor = "grab";

    // Event listener management
    var addEventListeners = function () {
      // Mouse events
      canvas.addEventListener("mousedown", mouseDown, false);
      canvas.addEventListener("mouseup", mouseUp, false);
      canvas.addEventListener("mousemove", mouseMove, false);
      canvas.addEventListener("mouseleave", mouseLeave, false);

      // Mouse wheel
      canvas.addEventListener("wheel", mouseWheel, false);

      // Touch events
      canvas.addEventListener("touchstart", touchStart, false);
      canvas.addEventListener("touchmove", touchMove, { passive: false });
      canvas.addEventListener("touchend", touchEnd, false);
      canvas.addEventListener("touchcancel", touchEnd, false);

      // Prevent context menu
      canvas.addEventListener(
        "contextmenu",
        function (e) {
          e.preventDefault();
        },
        false
      );
    };

    var removeEventListeners = function () {
      // Mouse events
      canvas.removeEventListener("mousedown", mouseDown, false);
      canvas.removeEventListener("mouseup", mouseUp, false);
      canvas.removeEventListener("mousemove", mouseMove, false);
      canvas.removeEventListener("mouseleave", mouseLeave, false);

      // Mouse wheel
      canvas.removeEventListener("wheel", mouseWheel, false);

      // Touch events
      canvas.removeEventListener("touchstart", touchStart, false);
      canvas.removeEventListener("touchmove", touchMove);
      canvas.removeEventListener("touchend", touchEnd, false);
      canvas.removeEventListener("touchcancel", touchEnd, false);

      // Reset cursor
      canvas.style.cursor = "auto";
    };

    this.on("enable", addEventListeners);
    this.on("disable", removeEventListeners);
    this.on(
      "destroy",
      function () {
        this.app.off("focusEntity", this.onFocusEntity, this);
      }.bind(this)
    );

    addEventListeners();
  };

  SwipeCameraRotation.prototype.onFocusEntity = function (entityName) {
    // Find the entity by name in the entire scene hierarchy
    var targetEntity = this.findEntityInHierarchy(this.app.root, entityName);

    if (!targetEntity) {
      console.warn("Entity not found in scene hierarchy:", entityName);
      return;
    }

    // Get the world position of the target entity (this handles nested entities properly)
    var targetPos = targetEntity.getPosition();

    // If the entity has a parent transformation, get the actual world position
    if (targetEntity.parent && targetEntity.parent !== this.app.root) {
      targetPos = new pc.Vec3();
      targetEntity.getWorldTransform().getTranslation(targetPos);
    }

    // Get camera's current world position (this is the entity that holds the camera)
    var cameraPos = this.entity.getPosition();

    // Calculate the direction vector from camera to target
    var direction = new pc.Vec3();
    direction.sub2(targetPos, cameraPos);
    direction.y = 0; // Keep only horizontal rotation for azimuth
    direction.normalize();

    // Calculate the target azimuth angle to look at the object
    // Fixed: Using correct atan2 parameters for PlayCanvas coordinate system
    var targetAngle =
      Math.atan2(-direction.x, -direction.z) * pc.math.RAD_TO_DEG;

    // Normalize current azimuth and target angle to be within -180 to 180
    while (this.azimuth > 180) this.azimuth -= 360;
    while (this.azimuth < -180) this.azimuth += 360;
    while (targetAngle > 180) targetAngle -= 360;
    while (targetAngle < -180) targetAngle += 360;

    // Calculate the shortest rotation path
    var diff = targetAngle - this.azimuth;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    // Set up smooth rotation
    this.isRotatingToTarget = true;
    this.rotationStartTime = Date.now();
    this.rotationStartAngle = this.azimuth;
    this.rotationTargetAngle = this.azimuth + diff;

    // Set up smooth zoom to maximum FOV (zoom out)
    this.isZoomingToTarget = true;
    this.zoomStartTime = Date.now();
    this.zoomStartFov = this.camera.camera.fov;
    this.zoomTargetFov = this.maxFov;

    // Clear any existing timeout
    if (this.zoomBackTimeout) {
      clearTimeout(this.zoomBackTimeout);
    }

    // After 2 seconds, zoom back to FOV 58
    var self = this;
    this.zoomBackTimeout = setTimeout(function () {
      self.isZoomingToTarget = true;
      self.zoomStartTime = Date.now();
      self.zoomStartFov = self.camera.camera.fov;
      self.zoomTargetFov = 58; // Target FOV of 58

      console.log("Zooming back to FOV 58");
    }, 2000); // 2000 milliseconds = 2 seconds

    console.log("Centering camera on entity:", entityName);
    console.log("Target world position:", targetPos);
    console.log("Camera position:", cameraPos);
    console.log("Direction to target:", direction);
    console.log("Target angle:", this.rotationTargetAngle);
    console.log(
      "Entity parent:",
      targetEntity.parent ? targetEntity.parent.name : "root"
    );
    console.log("Zooming to maximum FOV:", this.maxFov);
  };

  // Helper function to find entity in the entire scene hierarchy
  SwipeCameraRotation.prototype.findEntityInHierarchy = function (
    parent,
    entityName
  ) {
    // Check if current entity matches
    if (parent.name === entityName) {
      return parent;
    }

    // Recursively search in children
    var children = parent.children;
    for (var i = 0; i < children.length; i++) {
      var found = this.findEntityInHierarchy(children[i], entityName);
      if (found) {
        return found;
      }
    }

    return null;
  };

  // Update function for smooth rotation and zoom
  SwipeCameraRotation.prototype.update = function (dt) {
    var rotationComplete = false;
    var zoomComplete = false;

    // Handle smooth rotation
    if (this.isRotatingToTarget) {
      var now = Date.now();
      var elapsed = (now - this.rotationStartTime) / 1000; // Convert to seconds
      var progress = Math.min(elapsed / this.rotationDuration, 1);

      // Apply easing function
      var easedProgress = this.applyEasing(progress);

      // Interpolate the angle
      this.azimuth = pc.math.lerp(
        this.rotationStartAngle,
        this.rotationTargetAngle,
        easedProgress
      );

      // Update entity rotation
      this.entity.setEulerAngles(0, this.azimuth, 0);

      // Check if rotation is complete
      if (progress >= 1) {
        this.isRotatingToTarget = false;
        this.azimuth = this.rotationTargetAngle;
        rotationComplete = true;
      }
    } else {
      rotationComplete = true;
    }

    // Handle smooth zoom
    if (this.isZoomingToTarget) {
      var now = Date.now();
      var zoomElapsed = (now - this.zoomStartTime) / 1000; // Convert to seconds

      // If zoomWithRotation is false, wait for rotation to complete
      if (!this.zoomWithRotation && this.isRotatingToTarget) {
        // Reset zoom start time to current time so zoom starts after rotation
        this.zoomStartTime = Date.now();
      } else {
        var zoomProgress = Math.min(zoomElapsed / this.zoomDuration, 1);

        // Apply easing function to zoom
        var easedZoomProgress = this.applyEasing(zoomProgress);

        // Interpolate the FOV
        this.camera.camera.fov = pc.math.lerp(
          this.zoomStartFov,
          this.zoomTargetFov,
          easedZoomProgress
        );

        // Check if zoom is complete
        if (zoomProgress >= 1) {
          this.isZoomingToTarget = false;
          this.camera.camera.fov = this.zoomTargetFov;
          zoomComplete = true;
        }
      }
    } else {
      zoomComplete = true;
    }

    // Dispatch event when both rotation and zoom are complete
    if (
      rotationComplete &&
      zoomComplete &&
      !this.isRotatingToTarget &&
      !this.isZoomingToTarget
    ) {
      // Make sure we fire this event only once
      if (this.focusCompleteEventPending) {
        this.focusCompleteEventPending = false;
        this.app.fire("focusComplete", {
          azimuth: this.azimuth,
          fov: this.camera.camera.fov,
        });
      }
    } else if (this.isRotatingToTarget || this.isZoomingToTarget) {
      // Mark that we should fire the event when complete
      this.focusCompleteEventPending = true;
    }
  };

  // Easing functions
  SwipeCameraRotation.prototype.applyEasing = function (t) {
    switch (this.rotationEasing) {
      case "Linear":
        return t;
      case "InOutQuad":
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      case "InOutCubic":
        return t < 0.5
          ? 4 * t * t * t
          : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
      case "InOutExpo":
        if (t === 0) return 0;
        if (t === 1) return 1;
        if (t < 0.5) {
          return Math.pow(2, 20 * t - 10) / 2;
        }
        return (2 - Math.pow(2, -20 * t + 10)) / 2;
      default:
        return t;
    }
  };

  // Helper function to detect if the device is mobile
  SwipeCameraRotation.prototype.isMobileDevice = function () {
    const hasTouchSupport =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const userAgentCheck =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
    return hasTouchSupport && userAgentCheck;
  };

  // Add a method to manually update the azimuth (useful for external scripts)
  SwipeCameraRotation.prototype.setAzimuth = function (angle) {
    this.azimuth = angle;
    this.entity.setEulerAngles(0, this.azimuth, 0);
  };

  // Method to focus on entity (can be called directly)
  SwipeCameraRotation.prototype.focusOnEntity = function (entityName) {
    this.onFocusEntity(entityName);
  };
}

// first-person-camera.js
// Proper Third Person Camera with Orbit Control

// import * as pc from "playcanvas";

// export function FirstPersonCamera() {
//   const CharacterController = pc.createScript("characterController");

//   CharacterController.attributes.add("camera", {
//     type: "entity",
//     title: "Camera Entity",
//     description: "Reference to the camera entity",
//   });

//   CharacterController.attributes.add("speed", {
//     type: "number",
//     default: 8,
//     title: "Movement Speed",
//   });

//   CharacterController.attributes.add("fastSpeed", {
//     type: "number",
//     default: 15,
//     title: "Fast Movement Speed (Sprint)",
//   });

//   CharacterController.attributes.add("sensitivity", {
//     type: "number",
//     default: 0.3,
//     title: "Mouse Sensitivity",
//   });

//   CharacterController.attributes.add("lookSpeed", {
//     type: "number",
//     default: 0.2,
//     title: "Drag Look Speed",
//   });

//   CharacterController.attributes.add("cameraDistance", {
//     type: "number",
//     default: 5,
//     title: "Camera Distance",
//     description: "Distance from player to camera",
//   });

//   CharacterController.attributes.add("cameraHeight", {
//     type: "number",
//     default: 2,
//     title: "Camera Height Offset",
//     description: "Height offset for camera",
//   });

//   CharacterController.prototype.initialize = function () {
//     // Camera rotation tracking
//     this.cameraYaw = 0; // Horizontal rotation around player
//     this.cameraPitch = 20; // Vertical angle (looking down at player)

//     // Movement
//     this.velocity = new pc.Vec3();
//     this.targetVelocity = new pc.Vec3();

//     // Mouse drag state
//     this.isMouseDown = false;
//     this.lastX = 0;
//     this.lastY = 0;

//     // Store camera reference
//     this.cameraEntity = this.camera || this.entity.findByName("PlayerCamera");

//     // Store avatar reference
//     this.avatarEntity = this.entity.findByName("Avatar");

//     if (!this.cameraEntity) {
//       console.error("❌ Camera entity not found!");
//       return;
//     }

//     // IMPORTANT: Make camera independent (not child of player)
//     // Remove camera from player hierarchy and add to root
//     if (this.cameraEntity.parent === this.entity) {
//       this.entity.removeChild(this.cameraEntity);
//       this.app.root.addChild(this.cameraEntity);
//       console.log("✓ Camera made independent from player");
//     }

//     console.log("✓ Third Person Orbit Controller initialized");

//     // Bind methods
//     this.onMouseMove = this.onMouseMove.bind(this);
//     this.onMouseDown = this.onMouseDown.bind(this);
//     this.onMouseUp = this.onMouseUp.bind(this);
//     this.onMouseLeave = this.onMouseLeave.bind(this);

//     // Add event listeners
//     document.addEventListener("mousemove", this.onMouseMove);
//     document.addEventListener("mouseleave", this.onMouseLeave);
//     this.app.mouse.on(pc.EVENT_MOUSEDOWN, this.onMouseDown, this);
//     this.app.mouse.on(pc.EVENT_MOUSEUP, this.onMouseUp, this);

//     // Verify rigidbody
//     if (!this.entity.rigidbody) {
//       console.error("❌ CharacterController needs a rigidbody!");
//       return;
//     }

//     // Configure rigidbody
//     const rigidbody = this.entity.rigidbody;
//     rigidbody.linearDamping = 0.9;
//     rigidbody.angularDamping = 0.9;
//     rigidbody.linearFactor = new pc.Vec3(1, 1, 1);
//     rigidbody.angularFactor = new pc.Vec3(0, 0, 0);

//     console.log("✓ Rigidbody configured");
//     console.log("✓ Camera will always face character");
//   };

//   CharacterController.prototype.onMouseDown = function (event) {
//     if (event.element && event.element.classList.contains("overlay-element")) {
//       return;
//     }

//     if (event.button === pc.MOUSEBUTTON_LEFT) {
//       this.isMouseDown = true;
//       this.lastX = event.x;
//       this.lastY = event.y;
//       document.body.style.cursor = "grabbing";
//     }
//   };

//   CharacterController.prototype.onMouseUp = function (event) {
//     if (event.element && event.element.classList.contains("overlay-element")) {
//       return;
//     }

//     if (event.button === pc.MOUSEBUTTON_LEFT) {
//       this.isMouseDown = false;
//       document.body.style.cursor = "default";
//     }
//   };

//   CharacterController.prototype.onMouseLeave = function () {
//     if (this.isMouseDown) {
//       this.isMouseDown = false;
//       document.body.style.cursor = "default";
//     }
//   };

//   CharacterController.prototype.onMouseMove = function (e) {
//     if (!this.isMouseDown) return;

//     // Calculate mouse delta
//     const dx = e.x - this.lastX;
//     const dy = e.y - this.lastY;

//     this.lastX = e.x;
//     this.lastY = e.y;

//     // Update camera rotation angles
//     this.cameraYaw -= dx * this.lookSpeed * 0.5; // Horizontal orbit
//     this.cameraPitch -= dy * this.lookSpeed * 0.5; // Vertical tilt

//     // Clamp pitch to prevent camera from going through floor or flipping
//     this.cameraPitch = pc.math.clamp(this.cameraPitch, 5, 85);
//   };

//   CharacterController.prototype.updateCamera = function () {
//     if (!this.cameraEntity) return;

//     // Get player position (target to look at)
//     const playerPos = this.entity.getPosition();

//     // Calculate camera position based on spherical coordinates
//     // Convert angles to radians
//     const yawRad = this.cameraYaw * pc.math.DEG_TO_RAD;
//     const pitchRad = this.cameraPitch * pc.math.DEG_TO_RAD;

//     // Calculate offset from player
//     const offsetX = this.cameraDistance * Math.sin(yawRad) * Math.cos(pitchRad);
//     const offsetY =
//       this.cameraDistance * Math.sin(pitchRad) + this.cameraHeight;
//     const offsetZ = this.cameraDistance * Math.cos(yawRad) * Math.cos(pitchRad);

//     // Set camera position (player position + offset)
//     const cameraPos = new pc.Vec3(
//       playerPos.x + offsetX,
//       playerPos.y + offsetY,
//       playerPos.z + offsetZ
//     );

//     this.cameraEntity.setPosition(cameraPos);

//     // Make camera look at player (at chest height for better framing)
//     const lookAtTarget = new pc.Vec3(
//       playerPos.x,
//       playerPos.y + 0.5, // Look at chest/head area
//       playerPos.z
//     );

//     this.cameraEntity.lookAt(lookAtTarget);
//   };

//   CharacterController.prototype.update = function (dt) {
//     if (!this.entity.rigidbody || !this.cameraEntity) return;

//     // Update camera position and rotation FIRST
//     this.updateCamera();

//     const rigidbody = this.entity.rigidbody;

//     // Get camera direction for movement (camera forward projected to ground)
//     const cameraForward = this.cameraEntity.forward.clone();
//     const cameraRight = this.cameraEntity.right.clone();

//     // Flatten to horizontal plane (ignore Y component)
//     cameraForward.y = 0;
//     cameraRight.y = 0;
//     cameraForward.normalize();
//     cameraRight.normalize();

//     // Calculate movement input
//     const movement = new pc.Vec3();
//     const isMoving =
//       this.app.keyboard.isPressed(pc.KEY_W) ||
//       this.app.keyboard.isPressed(pc.KEY_A) ||
//       this.app.keyboard.isPressed(pc.KEY_S) ||
//       this.app.keyboard.isPressed(pc.KEY_D) ||
//       this.app.keyboard.isPressed(pc.KEY_UP) ||
//       this.app.keyboard.isPressed(pc.KEY_DOWN) ||
//       this.app.keyboard.isPressed(pc.KEY_LEFT) ||
//       this.app.keyboard.isPressed(pc.KEY_RIGHT);

//     // Determine speed (sprint with Shift)
//     const speed = this.app.keyboard.isPressed(pc.KEY_SHIFT)
//       ? this.fastSpeed
//       : this.speed;

//     // WASD movement relative to camera direction
//     if (
//       this.app.keyboard.isPressed(pc.KEY_W) ||
//       this.app.keyboard.isPressed(pc.KEY_UP)
//     ) {
//       movement.add(cameraForward);
//     }
//     if (
//       this.app.keyboard.isPressed(pc.KEY_S) ||
//       this.app.keyboard.isPressed(pc.KEY_DOWN)
//     ) {
//       movement.sub(cameraForward);
//     }
//     if (
//       this.app.keyboard.isPressed(pc.KEY_A) ||
//       this.app.keyboard.isPressed(pc.KEY_LEFT)
//     ) {
//       movement.sub(cameraRight);
//     }
//     if (
//       this.app.keyboard.isPressed(pc.KEY_D) ||
//       this.app.keyboard.isPressed(pc.KEY_RIGHT)
//     ) {
//       movement.add(cameraRight);
//     }

//     // Rotate avatar to face movement direction
//     if (isMoving && movement.length() > 0 && this.avatarEntity) {
//       // Calculate angle to face movement direction
//       const angle = Math.atan2(movement.x, movement.z) * pc.math.RAD_TO_DEG;

//       // Smoothly rotate avatar to face movement direction
//       const currentRotation = this.avatarEntity.getLocalEulerAngles();
//       const lerpedAngle = pc.math.lerp(
//         currentRotation.y,
//         angle,
//         Math.min(dt * 10, 1) // Rotation speed
//       );

//       this.avatarEntity.setLocalEulerAngles(0, lerpedAngle, 0);
//     }

//     // Apply movement
//     if (!movement.equals(pc.Vec3.ZERO)) {
//       movement.normalize().scale(speed);
//     }

//     // Get current velocity
//     const currentVelocity = rigidbody.linearVelocity;

//     // Smooth interpolation for movement
//     const lerpFactor = Math.min(dt * 12, 1);

//     // Set target velocity (preserve Y for gravity)
//     this.targetVelocity.x = movement.x;
//     this.targetVelocity.z = movement.z;
//     this.targetVelocity.y = currentVelocity.y;

//     // Lerp velocity for smooth movement
//     this.velocity.lerp(currentVelocity, this.targetVelocity, lerpFactor);

//     // Optional: Add jump
//     // if (this.app.keyboard.wasPressed(pc.KEY_SPACE)) {
//     //   this.velocity.y = 8;
//     // }

//     // Apply velocity to rigidbody
//     rigidbody.linearVelocity = this.velocity;
//   };

//   CharacterController.prototype.destroy = function () {
//     // Clean up event listeners
//     document.removeEventListener("mousemove", this.onMouseMove);
//     document.removeEventListener("mouseleave", this.onMouseLeave);
//     this.app.mouse.off(pc.EVENT_MOUSEDOWN, this.onMouseDown, this);
//     this.app.mouse.off(pc.EVENT_MOUSEUP, this.onMouseUp, this);
//     document.body.style.cursor = "default";

//     console.log("CharacterController destroyed");
//   };

//   console.log("✓ Third Person Orbit Controller script registered");
// }
