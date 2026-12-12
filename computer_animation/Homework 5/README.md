\# Computer Animation Fall 2026 Assignment 5



\## Author



Name: Nickolas Diaz

Student Number: U0000018638

Program of Study: Computer Science Advanced Topics



\## Project Files



The "Assignment\_5" folder is the project folder for Maya 2027.2

The .mp4 is the playblast movie in the / root folder compressed using "Handbreak"

Q1.webp is the Q1 where 3 objects are parented and translated to each other using scripting

Q2.mp4 is the Q2 where a camera is going around the cube

Q2\_Part2.mp3 is the Q2 where there is not camera



The scene file for Q1 is under /scenes/clips.ma

The scene file for Q2 is under /scenes/Q2.ma



The script file for Q1 is under /scripts/Q1\_Script.py

The script file for Q2 is under /scripts/Q1\_Script.py



\## Description



The Q1\_Script.py selects the first 3 objects

The first item is the parent while the other 2 are the children.

I attach a parent constraint for each of the children 

where it moves the child to the parents location without changing it's rotation



The Q2 script

first creates a group called 'box\_group'



It creates a 50 random polygon shapes including sphere, cube, cylinder, cone, torus

and randomly moves, rotates and scales them, and applies a random color.



It creates 10 point lights, with random color and position.



It create a big cube, large enough to be in the other shapes.

I apply a reverse and back face culling to it.



Lastly I loop through all the lights and modify it's intensity to 1.7 at the end keyframe.

