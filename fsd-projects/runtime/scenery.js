// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  space: {
    imageURL:"images/backgrounds/space.png",
    loopwidth: 0,
    instances: [{ x: 0, y: 400, width: 1400, height:500}],
  },
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 0, width: 100, height: 300, speedX: -2 },
      { x: 500, width: 75, height: 100, speedX: -2 },
      { x: 1000, width: 150, height: 400, speedX: -2 }
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 1200, width: 50, height: 150, speedX: -2 }, {x: 900, width: 50, height: 150, speedX: -2}, {x: 300, width: 50, height: 150, speedX: -2}, {x: 600, width: 50, height: 150, speedX: -2}]
  },
};
