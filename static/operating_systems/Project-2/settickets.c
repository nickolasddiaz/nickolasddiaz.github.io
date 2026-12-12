#include "kernel/types.h"
#include "kernel/stat.h"
#include "user/user.h"

int 
main(int argc, char *argv[])
{

  if (argc < 2) {
    fprintf(2, "Usage: settickets {number}..\n");
    exit(1);
  } 

  int num_exit = settickets(atoi(argv[1]));

  exit(num_exit);
}