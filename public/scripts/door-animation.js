import * as pc from "playcanvas";
export function DoorAnimation() {
  var Door = pc.createScript("door");

  // initialize code called once per entity
  Door.prototype.initialize = function () {
    this.state = "closed";
    this.openDistance = 2; // Set the distance threshold for opening the door
    this.player = this.app.root.findByName("Player"); // Ensure this name matches your player entity's name
    this.entity.anim.playing = false;
    this.door = this.entity;

    this.entity.anim.on("door-opened", () => {
      this.state = "opened";
      this.entity.anim.playing = false;
      console.log("opened");
    });

    this.entity.anim.on("door-closed", () => {
      this.state = "closed";
      this.entity.anim.playing = false;
      console.log("closed");
    });
  };

  // update code called every frame
  Door.prototype.update = function (dt) {
    if (!this.player) return;
    // Calculate distance between door and player
    const distance = this.door
      .getPosition()
      .distance(this.player.getPosition());
    // Open the door if the player is close and the door is closed
    // Open the door
    if (
      distance < this.openDistance &&
      this.state === "closed" &&
      !this.entity.anim.playing
    ) {
      this.entity.anim.setTrigger("open"); // or setBoolean/setState depending on your setup
      this.entity.anim.playing = true;
    }
    // Close the door
    else if (
      distance > this.openDistance &&
      this.state === "opened" &&
      !this.entity.anim.playing
    ) {
      this.entity.anim.setTrigger("close"); // trigger the close animation
      this.entity.anim.playing = true;
    }
  };
}

// import * as pc from "playcanvas";
// export function DoorAnimation() {
//   var Door = pc.createScript("door");

//   // Static property to track all door instances
//   Door.doorInstances = [];

//   Door.prototype.initialize = function () {
//     this.state = "closed";
//     this.openDistance = 5;
//     this.player = this.app.root.findByName("Player");
//     this.entity.anim.playing = false;
//     this.door = this.app.root.findByName("door");

//     console.log("door", this.player);

//     // Add this door instance to the static array
//     Door.doorInstances.push(this);

//     console.log(
//       "Door initialized:",
//       this.entity.name,
//       "Total doors:",
//       Door.doorInstances.length
//     );

//     this.entity.anim.on("door-opened", () => {
//       this.state = "opened";
//       this.entity.anim.playing = false;
//       console.log("Door opened:", this.entity.name);
//     });

//     this.entity.anim.on("door-closed", () => {
//       this.state = "closed";
//       this.entity.anim.playing = false;
//       console.log("Door closed:", this.entity.name);
//     });
//   };

//   Door.prototype.update = function (dt) {
//     if (!this.player) return;

//     // Only check distance on one door instance to avoid redundant calculations
//     if (this !== Door.doorInstances[0]) return;

//     const distance = this.door
//       .getPosition()
//       .distance(this.player.getPosition());

//     // Check if any door is currently animating
//     const anyDoorAnimating = Door.doorInstances.some(
//       (door) => door.entity.anim.playing
//     );

//     // Open all doors if player is close and all doors are closed
//     if (
//       distance < this.openDistance &&
//       !anyDoorAnimating &&
//       Door.doorInstances.every((door) => door.state === "closed")
//     ) {
//       console.log("Opening all doors. Distance:", distance);
//       this.openAllDoors();
//     }
//     // Close all doors if player is away and all doors are opened
//     else if (
//       distance > this.openDistance &&
//       !anyDoorAnimating &&
//       Door.doorInstances.every((door) => door.state === "opened")
//     ) {
//       console.log("Closing all doors. Distance:", distance);
//       this.closeAllDoors();
//     }
//   };

//   Door.prototype.openAllDoors = function () {
//     Door.doorInstances.forEach((door) => {
//       door.state = "opening";
//       door.entity.anim.playing = true;
//       // Reset animation to start from beginning
//       door.entity.anim.baseLayer.currentTime = 0;
//     });
//   };

//   Door.prototype.closeAllDoors = function () {
//     Door.doorInstances.forEach((door) => {
//       door.state = "closing";
//       door.entity.anim.playing = true;
//       // Reset animation to start from beginning
//       door.entity.anim.baseLayer.currentTime = 0;
//     });
//   };

//   // Clean up when entity is destroyed
//   Door.prototype.onDestroy = function () {
//     const index = Door.doorInstances.indexOf(this);
//     if (index > -1) {
//       Door.doorInstances.splice(index, 1);
//     }
//   };
// }
