#include "kernel/types.h" 
#include "user/user.h"
#include <stddef.h>


int main(void)
{
    struct memstat * stats = (struct memstat *)42;

    int status = memstats(stats);
    if(status != 0){
        printf("memstats failed with error: %d\n", status);
        exit(status);
    }
    exit(0);
}
