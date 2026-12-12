# Q2_Script.py
# Nickolas Diaz

# Create a scene with three different types of lights. 
# Place them randomly inside a big cube and apply reverse 
# and backface culling on the cube to see inside it. 
# Create random polygons inside the cube. 
# Click the ‘Use all lights’ button, 
# while turning off the sRGB gamma (to clearly see the effects of the lights).

# Select the JUST the light object(s). 
# Through a function do the following: 
# Clear the previous keyframes on the lights. 
# Get the current reading of each light intensity, 
# this will be the intensity at the first frame. 
# Each light will have two keyframes one at the beginning of the timeline and 
# another at the end of the timeline. 
# The light intensity at the end will be 1.75 times 
# the light intensity at the beginning.

import maya.cmds as cmds
import random

random.seed(42)

CUBE_SIZE = 20
RAND_ROTATION = 360
SCALING_FACTOR_MIN = .3
SCALING_FACTOR_MAX = 3
NUM_POLYGONS = 50
NUM_LIGHTS = 10
START_INTENSITY = 1
END_INTENSITY = START_INTENSITY * 1.75
END_FRAME = 24 * 8

name = 'box_group'

# delete the previous group
groupList = cmds.ls(name)

if cubeList:
    cmds.delete(groupList)
    
# create the group    

group = cmds.group(empty=True, name = name)

polylist = []
lightlist = []

# random color

def randomColor():
    return (random.random(), random.random(), random.random())

# helper list to create a random polygon
randomShapeList = [cmds.polySphere, cmds.polyCube, 
    cmds.polyCylinder, cmds.polyCone, cmds.polyTorus]

def randomPolygon():
    return random.choice(randomShapeList)()
    
# helper list to create random lights

def create_point_light():
    light_shape = cmds.pointLight(intensity=START_INTENSITY, rgb=randomColor())
    return cmds.listRelatives(light_shape, parent=True)[0]
    

randomLightList = [create_point_light]

def randomLight():
    return random.choice(randomLightList)()


# creating the random polygons
for i in range(0, NUM_POLYGONS):
    polygon = randomPolygon()
    
    polylist.append(polygon)
    
    cmds.parent(polygon[0], group)
    
    x = random.uniform(-CUBE_SIZE, CUBE_SIZE)
    y = random.uniform(-CUBE_SIZE, CUBE_SIZE)
    z = random.uniform(-CUBE_SIZE, CUBE_SIZE)
    
    xRot = random.uniform(0,RAND_ROTATION)
    yRot = random.uniform(0,RAND_ROTATION)
    zRot = random.uniform(0,RAND_ROTATION)
    
    scalingFactorX = random.uniform(SCALING_FACTOR_MIN, SCALING_FACTOR_MAX)
    scalingFactorY = random.uniform(SCALING_FACTOR_MIN, SCALING_FACTOR_MAX)
    scalingFactorZ = random.uniform(SCALING_FACTOR_MIN, SCALING_FACTOR_MAX)
    
    cmds.polyColorPerVertex(polygon, rgb=randomColor())
    cmds.setAttr(polygon[0] + ".displayColors", True)
    cmds.move(x, y, z, polygon)
    cmds.rotate(xRot, yRot, zRot, polygon)
    cmds.scale(scalingFactorX,scalingFactorY, scalingFactorX, polygon)

# create random lights
for i in range(0, NUM_LIGHTS):
    light_transform = randomLight()
    lightlist.append(light_transform)
    cmds.parent(light_transform, group)
    
    x = random.uniform(-CUBE_SIZE, CUBE_SIZE)
    y = random.uniform(-CUBE_SIZE, CUBE_SIZE)
    z = random.uniform(-CUBE_SIZE, CUBE_SIZE)
    
    cmds.move(x, y, z, light_transform)


# big cube creation
big_cube = cmds.polyCube(w=CUBE_SIZE*2.5, h=CUBE_SIZE*2.5, d=CUBE_SIZE*2.5, name=f"big_cube#")
cmds.parent(big_cube[0], group)

# Mesh Display > Reverse
cmds.polyNormal(
      big_cube, normalMode=0, userNormalMode=0, constructionHistory=True
  )
# Display > Polygons > Backface Culling
cmds.setAttr(f"{big_cube[0]}.backfaceCulling", 1)

# keyframing all the light's intensity
for light in lightlist:
    cmds.cutKey(light, clear=True)
    
    cmds.setKeyframe(light, attribute="intensity", time=0, value=START_INTENSITY)
    cmds.setKeyframe(light, attribute="intensity", time=END_FRAME, value=END_INTENSITY)
    




