#include "kernel/types.h" 
#include "user/user.h"



int main(void)
{
    struct memstat stats = {};
    int status = memstats(&stats);
    if(status != 0){
        printf("memstats failed with error: %d\n", status);
        exit(status);
    }
    printf("Free pages: \t%d\nAllocated pages:%d\nTotal allocs: \t%ld\nTotal frees: \t%ld\n", 
        stats.free_pages,
        stats.allocated_pages,
        stats.total_allocs,
        stats.total_frees
    ); 
    exit(0);
}
