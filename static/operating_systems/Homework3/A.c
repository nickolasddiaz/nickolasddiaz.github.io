#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>

// Thread creation and partial sums. 
// Write a C program using pthread_create() that divides the integers 1 through 1000 into N nonoverlapping ranges. 
// Each thread must calculate its partial sum and print its thread ID, start index, end index, and partial sum. 
// In main(), join every thread, combine the partial sums, and print the final total. Test N = 2, 4, and 8. 
// Explain whether the total changes and why pthread_join() is required.

struct threadsInfo {
    int start_index;
    int end_index;
    int partial_sum;
};

void *mythread(void *arg) {
    struct threadsInfo *info = (struct threadsInfo *)arg;

    for (int i = info->start_index; i < info->end_index; i++){
        info->partial_sum += 1;
    }

    pthread_t id = pthread_self();
    printf("Thread ID = %lu, start index = %d, end index = %d, partial sum = %d\n", 
        (unsigned long)id, info->start_index, info->end_index, info->partial_sum);

    return NULL;
}

int main(void) {
    int N = 8;
    int numbersToLoop = 1'000 / N;
    pthread_t threads[N];
    struct threadsInfo threadsinfo[N];

    int num = 0;
    for (int i = 0; i < N; i++){
        threadsinfo[i].start_index = num;
        num+=numbersToLoop;
        threadsinfo[i].end_index = num ;
        threadsinfo[i].partial_sum = 0;
        pthread_create(&threads[i], NULL, mythread, &threadsinfo[i]);
    }

    for (int i = 0; i < N; i++){
        pthread_join(threads[i], NULL);
    }

    int total = 0;
    for (int i = 0; i < N; i++){
        total += threadsinfo[i].partial_sum;
    }

    printf("Total sum = %d\n", total);

    return 0;
}