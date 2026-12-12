#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>

// Protecting shared data. 
// Modify the shared-counter program from Part A to protect each increment using pthread_mutex_t, pthread_mutex_lock(), and pthread_mutex_unlock(). 
// Show results for at least two thread counts and verify that the final counter equals 10,000 × N. 
// Identify the critical section.

static int total = 0;
static pthread_mutex_t lock;

struct threadsInfo {
    int start_index;
    int end_index;
};

void *mythread(void *arg) {
    struct threadsInfo *info = (struct threadsInfo *)arg;

    for (int i = info->start_index; i < info->end_index; i++){
        pthread_mutex_lock(&lock);
        total += 1;
        pthread_mutex_unlock(&lock);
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