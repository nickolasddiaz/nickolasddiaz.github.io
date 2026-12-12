#include "kernel/types.h" 
#include "user/user.h"
#include <stddef.h>

void print_stats(){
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
}

int main(void)
{
    int n = 8000;
    printf("before allocating %d integers\n", n);
    print_stats();
    int *arr = malloc(n * sizeof(int));
    if (arr == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    printf("after allocating %d integers\n", n);
    print_stats();
    free(arr);
    printf("after freeing %d integers\n", n);
    print_stats();
    exit(0);
}
