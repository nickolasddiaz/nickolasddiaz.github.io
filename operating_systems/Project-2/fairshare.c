#include "kernel/types.h"
#include "kernel/stat.h"
#include "user/user.h"
#include <sys/types.h>


void 
forktest(int ticket_count, int deadline)
{
    pid_t pid = fork();
    if(pid<0){
        exit(1);
    }
    else if (pid == 0){ // child
        int iteration_count = 0;
        settickets(ticket_count);

        while(deadline > uptime()){
            iteration_count += 1;
        }

        // prints its PID, ticket count, and iteration count.
        printf("PID: %d, ticket count: %d, iteration count: %d \n ", getpid(), ticket_count, iteration_count);
        exit(0);
    }
}

int
main(int argc, char **argv)
{
    int deadline = uptime() + 200;

    forktest(1, deadline);
    forktest(2, deadline);
    forktest(4, deadline);

    int status;
    wait(&status);
    wait(&status);
    wait(&status);

    return 0;
}
