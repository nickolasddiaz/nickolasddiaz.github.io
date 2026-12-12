#include "kernel/types.h" 
#include "user/user.h"
int main(void)
{
    printf("Free pages: %d\n", freepages()); 
    exit(0);
}
