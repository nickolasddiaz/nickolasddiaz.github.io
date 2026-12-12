#ifndef D_H
#define D_H

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* create_node(int data); // helper function to create the Node
void insertAtHead(Node** head, int data); // locks before writing and inserts the data as a node
void freeHead(Node** head); // free the linked-list starting from the head
void start_read(); // should be called when starting to read, locks
void finish_read(); // should be called when ending the read, unlocks

#endif