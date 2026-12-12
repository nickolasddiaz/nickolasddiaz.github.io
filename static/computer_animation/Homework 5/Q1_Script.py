# Q1_Script.py
# Nickolas Diaz

# will apply a parent constraint ONLY to the first three clips selected.
# and move the children's trnaslation to it's parent.
# while keeping it's rotation.

import maya.cmds as cmds


SELECTED_ITEMS = 3

selection_list = cmds.ls(orderedSelection = True)

if len(selection_list) >= SELECTED_ITEMS:
    parent_item = selection_list[0]
    children_items = selection_list[1:]
    
    for child in children_items:
        cmds.parentConstraint(
            parent_item, 
            child, 
            skipRotate=['x', 'y', 'z'], 
            maintainOffset=False, 
            weight=1.0
        )
        
else:
    cmds.warning("Needs at least 3 selected items")

