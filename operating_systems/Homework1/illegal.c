#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

extern int errno;

int main() {
    // opening a file
    // https://www.geeksforgeeks.org/c/input-output-system-calls-c-create-open-close-read-write/

    char illegal_device[] = "/dev/mem";

    // needs root privileges to run
    int fd = open(illegal_device, O_RDWR | O_SYNC);
    printf("fd = %d\n", fd);

    if (fd == -1) {
        printf("Error Number % d\n", errno);
        perror("Program failed to open");
    }
    return 0;
}