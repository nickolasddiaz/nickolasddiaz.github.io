#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#include "D.h" 

// Thread-safe implementation. 
// Implement a thread-safe linked list with insertion and read operations, 
// or a reusable shared counter with increment and read operations. 
// Protect shared state using one global mutex. 
// Include the relevant C functions and identify 
// which operations are critical sections.


static pthread_mutex_t lock;

Node* create_node(int data){
    Node* new_node = (Node*)malloc(sizeof(Node));
    if (new_node == NULL) {
        printf("Memory allocation failed!\n");
        exit(1);
    }
    new_node->data = data;
    new_node->next = NULL;
    return new_node;
}

void insertAtHead(Node** head, int data){
    pthread_mutex_lock(&lock);
    Node* new_node = create_node(data);
    new_node->next = *head;
    *head = new_node;
    pthread_mutex_unlock(&lock);
}

void start_read(){
    pthread_mutex_lock(&lock);
}

void finish_read(){
    pthread_mutex_unlock(&lock);
}

void freeHead(Node** head){
    while (*head != NULL) {
        Node* current = *head;
        *head = (*head)->next;
        free(current);
    }
}