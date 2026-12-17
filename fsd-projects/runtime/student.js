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
    create(currentObject)
    console.log(currentObject.type)
    console.log(currentObject.kind)
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if(obj.type === "obstacle"){
    makeObstacle(obj)
  }else if(obj.type === "enemy"){
makeEnemy(obj)
  }else if(obj.type === "powerup"){
  makePowerup(obj)
  }else if(obj.type === "goal"){
makeGoal(obj)
  }else if(obj.type === "platform") {
makePlatform(obj)
  }
}
function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
  var array = []
  for(var q = 0; q < gameObjects.length; q++){
if(type === gameObjects[q].type){
  array.push(gameObjects[q])
}
//console.log(array)
  }
  return array
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
for(var d = 0; d < objectList.length; d++){
  var object = objectList[d]
  object.X += object.speedXx
   object.x -= currentLevel.speed
}
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
  for (var i = 0; i < gameObjects.length; i++) { 
    var currentObject = gameObjects[i]; 
    for (var j = 0; j < projectiles.length; j++) { 
        var currentProjectile = projectiles[j]; 
        if (isCollidingWithProjectile(currentObject, currentProjectile) === true) {
            handleProjectileObjectCollision(j, i)
        }
    }
}
  }


function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
  for(var i = 0; i < gameObjects.length; i++){
    var currentObject = gameObjects[i];
    if(currentObject.type !== "platform"){
      if(isGenericCollision(currentObject) === true){
        handleHallebotGenericCollision(i)
      }
    }
  }
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
currentLevelIndex++
currentLevel = LEVELS[currentLevelIndex]
gameObjects = []
  if(currentLevelIndex >= LEVELS.length){
player.winConditionMet = true
}else{
  generateLevel();
}
}

