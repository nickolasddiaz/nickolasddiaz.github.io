#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#include <semaphore.h>
#include <assert.h>

// 1.	Producer–consumer program. Write a complete C program that uses POSIX threads to 
// implement a circular buffer shared by exactly one producer and one consumer.
// (a)	Use a buffer capacity of 5 and correctly wrap the insertion and removal indices.
// (b)	Have the producer insert the integers 1 through 20, exactly once each. The consumer removes and prints all 20 items.
// (c)	Use sem_t variables empty and full, initialized to 5 and 0, plus a pthread mutex to protect the buffer and its shared indices.
// (d)	Create and join both threads, and correctly initialize and clean up synchronization resources.
// (e)	Include the compile command and a sample run; state how you verified that no item was lost, duplicated, or consumed out of order.

#define BUFFER_CAPACITY 5
int buffer[BUFFER_CAPACITY];
const int LOOPS = 20;
int producer_index = 0;
int consumer_index = 0;

sem_t empty;
sem_t full;
pthread_mutex_t mutex;


void *consumer([[maybe_unused]] void *_arg) {
    int prev_index = 0;
    for (int i = 1; i <= LOOPS; i++){
        sem_wait(&full);
        pthread_mutex_lock(&mutex);

        int num = buffer[consumer_index];
        consumer_index++;
        consumer_index %= BUFFER_CAPACITY;

        printf("consumer: receiving: %d\n", num);

        assert(num == prev_index + 1);
        prev_index = num;
        
        pthread_mutex_unlock(&mutex);
        sem_post(&empty);
    }

    assert(prev_index == LOOPS);

    return NULL;
}

void *producer([[maybe_unused]] void *_arg) {
    for (int i = 1; i <= LOOPS; i++){
        sem_wait(&empty);
        pthread_mutex_lock(&mutex);

        int num = buffer[producer_index] = i;
        producer_index++;
        producer_index %= BUFFER_CAPACITY;

        printf("producer: inserting: %d\n", num);

        pthread_mutex_unlock(&mutex);
        sem_post(&full);
    }

    return NULL;
}

int main(void) {
    pthread_t consumer_thread;
    pthread_t producer_thread;

    sem_init(&empty, 0, BUFFER_CAPACITY);
    sem_init(&full, 0, 0);
    pthread_mutex_init(&mutex, NULL);

    pthread_create(&consumer_thread, NULL, consumer, NULL);
    printf("Consumer Start: %lu\n", (unsigned long)consumer_thread);
    pthread_create(&producer_thread, NULL, producer, NULL);
    printf("Producer Start: %lu\n", (unsigned long)producer_thread);

    pthread_join(consumer_thread, NULL);
    pthread_join(producer_thread, NULL);

    printf("Consumer and producer finished\n");

    sem_destroy(&empty);
    sem_destroy(&full);
    pthread_mutex_destroy(&mutex);

    return 0;
}