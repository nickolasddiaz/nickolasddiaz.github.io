\# Computer Animation Fall 2026 Assignment 4



\## Author



Name: Nickolas Diaz

Student Number: U0000018638

Program of Study: Computer Science Advanced Topics



\## Project Files



The "Assignment\_4" folder is the project folder for Maya 2027.2

The .mp4 is the playblast movie in the / Initals-Video.mp4 compressed using "Handbreak"

It is 40 seconds long



Initials.mb is the 3D model without animations

assignment\_4.mb is the imported Initials.mb with animations



\## Description



An animation of my initials N.D. walking towards the camera.


I modeled the 3D text using the "Polygon Type: 3D text creation" I used Georgia as the font and used mesh > separate to separate the characters.


The location of the joints for both characters: 
For the N: The head joint is the bottom left, next is top left, next is bottom right, and the tail is top right

For the D: The head joint is the bottom left, next is top left, next is top right, and the tail is bottom right



I have 4 IKHandles for each character



\## Object Structure of assignment\_4.mb



everything is under group

Under Initials > I have the N and D meshes

N\_IK\_Ctrl1-4 is the handles for N mesh

D\_IK\_Ctrl1-4 is the handles for D mesh

The camera and aim is under group > N\_IK\_Ctrl\_1 > camera1\_group



I made a layer called "MakeJointsNonSelectable" for all the joints so that it is not selectable



The joints are under N\_IK\_Ctrl\_1 and D\_IK\_Ctrl\_1

I had a problem with creating the IKHandles, there are 4 joints per character but do to the restriction that creating a IKHandle requires two joints. I was only able to create 3 IKHanles per character. As a workaround I moved the joints to be children of the first IKHandle.



Lastly I used the animation graph editor > curves > post infinity > cycle with offset to create the infinite animation.

