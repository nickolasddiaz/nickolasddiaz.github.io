#include "kernel/types.h"
#include "kernel/stat.h"
#include "user/user.h"

int 
main(int argc, char *argv[])
{
  int i;

  if (argc < 2) {
    hello("Usage: Print list of strings");
    exit(1);
  } 

  hello("Hello,");
  for (i = 1; i < argc; i++) {
    hello(argv[i]);
  }
  hello("\n");

  exit(0);
}