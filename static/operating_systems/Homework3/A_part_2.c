#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>

// Unsynchronized shared counter. 
// Write or adapt a C program in which each of N threads increments the same global counter 10,000 times without a lock. 
// Run it several times with N = 2, 4, or 8. Report the expected result (10,000 × N) and observed results. 
// Explain the race condition and why an occasionally correct final value does not imply thread safety.

static int total = 0;

struct threadsInfo {
    int start_index;
    int end_index;
};

void *mythread(void *arg) {
    struct threadsInfo *info = (struct threadsInfo *)arg;

    for (int i = info->start_index; i < info->end_index; i++){
        total += 1;
    }

    pthread_t id = pthread_self();
    printf("Thread ID = %lu, start index = %d, end index = %d\n",
        (unsigned long)id, info->start_index, info->end_index);

    return NULL;
}

int main(void) {
    int N = 8;
    int numbersToLoop = 100'000'000 / N;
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

    printf("Total sum = %d\n", total);

    return 0;
}