#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#include <assert.h>
#include "D.h" 

// Concurrent test. 
// Create multiple threads that use your data structure. 
// Show test output and verify that the final count or list size is correct. 
// Explain how you checked for lost updates or corrupted shared state.

static Node* head;

struct threadsInfo {
    int start_index;
    int end_index;
};

void *mythread(void *arg) {
    struct threadsInfo *info = (struct threadsInfo *)arg;

    for (int i = info->start_index; i < info->end_index; i++){
        insertAtHead(&head, i);
    }

    pthread_t id = pthread_self();
    printf("Thread ID = %lu, start index = %d, end index = %d\n",
        (unsigned long)id, info->start_index, info->end_index);

    return NULL;
}

int main(void) {
    int N = 8;
    int actual_count = 10'000;
    head = create_node(0);
    int numbersToLoop = actual_count / N;
    int sum = (actual_count * (actual_count + 1)) / 2 - actual_count;
    pthread_t threads[N];
    struct threadsInfo threadsinfo[N];

    int num = 0;
    for (int i = 0; i < N; i++){
        threadsinfo[i].start_index = num;
        num += numbersToLoop;
        threadsinfo[i].end_index = num ;
        pthread_create(&threads[i], NULL, mythread, &threadsinfo[i]);
    }

    for (int i = 0; i < N; i++){
        pthread_join(threads[i], NULL);
    }

    Node* next = head;
    int count = -1;
    int actual_sum = 0;
    start_read();
    while (next != NULL) {
        printf("data: %d\n", next->data);
        actual_sum += next->data;
        next = next->next;
        count++;
    }
    finish_read();
    

    freeHead(&head);
    printf("number of insertions: %d, actual number of insertions: %d, number of theads: %d, sum: %d, actual sum: %d\n",
         actual_count, count, N, sum, actual_sum);
    assert(count == actual_count);
    assert(sum == actual_sum);

    return 0;
}