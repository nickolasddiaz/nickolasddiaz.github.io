// static variables for the producer/consumer
Static int count;
Static int producer_index = 0;
Static int consumer_index = 0;
Static int BUFFERSIZE = 3;
Static int buffer[BUFFERSIZE];

pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t condition_full = PTHREAD_COND_INITIALIZER;  
pthread_cond_t condition_empty = PTHREAD_COND_INITIALIZER;
void* producer(){
    loop: 100 times at index i{
       pthread_mutex_lock(&mutex);
     while (count == BUFFERSIZE){ // wait while the buffer is full
            pthread_cond_wait(&condition_full, &mutex);
          }
      // insert into the buffer
    Buffer[producer_index] = I;
producer_index += 1 
producer_index %= BUFFERSIZE
    Count++;
     pthread_cond_signal(&cond_empty); 
     pthread_mutex_unlock(&mutex);
   }
}
void* consumer(){
    loop: 100 times at index i{
       pthread_mutex_lock(&mutex);
     while (count == 0){ // wait while the buffer is empty
            pthread_cond_wait(&cond_full, &mutex);
          }
      // insert into the buffer
    Buffer[producer_index] = I;
Print(Buffer[consumer_index])
consumer_index += 1 
consumer_index %= BUFFERSIZE
    Count--;
     pthread_cond_signal(&cond_full); 
     pthread_mutex_unlock(&mutex);
   }
}
int main() {
    pthread_create(&thread_producer, NULL, producer, NULL);
    pthread_create(&thread_comsumer, NULL, producer, NULL);

    join the two threads
}
