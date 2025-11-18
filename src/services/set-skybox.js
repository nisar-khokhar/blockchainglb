import * as pc from "playcanvas";

export function SetSkyboxDds(app) {
  // console.log("SKYYYY", podDetails);

  app.scene.exposure = 1.4;
  app.scene.skyboxMip = 0; // 0 = sharpest
  app.scene.skyboxIntensity = 1;
  app.scene.ambientLight = new pc.Color(1, 1, 1);

  const skybox = new pc.Asset("cubemap.dds", "cubemap", {
    url: "/skybox/skybox.dds",
  });
  skybox.loadFaces = true;
  app.assets.add(skybox);

  skybox.once("load", function () {
    const cubemap = skybox.resources[1];
    app.scene.skybox = cubemap;
  });

  app.assets.load(skybox);
}
