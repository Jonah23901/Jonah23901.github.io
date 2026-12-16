function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for(var i = 0; i < scenery.building.instances.length; i++){
    var buildingInstance = scenery.building.instances[i];
  buildingInstance.x += buildingInstance.speedX;
  if(buildingInstance.x + buildingInstance.width < 0){
    buildingInstance.x = scenery.building.loopWidth;
  }
  }
  for(var h = 0; h < scenery.lamp.instances.length; h++){
  var lampInstance = scenery.lamp.instances[h];
  lampInstance.x += lampInstance.speedX;
    if(lampInstance.x + lampInstance.width < 0){
    lampInstance.x = scenery.lamp.loopWidth;
  }
  }
}
function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for(var t = 0; t < currentLevel.gameObjects.length; t++){
    var currentObject = currentLevel.gameObjects[t]
    alert(create(currentObject))
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if(obj.type === "obstacle"){
    make(obj)
  }else if(obj.type === "enemy"){
make(obj)
  }else if(obj.type === "powerup"){
  make(obj)
  }else if(obj.type === "goal"){
make(obj)
  }else if(obj.type === "platform") {
make(obj)
  }

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
}