#include <stdio.h> 
#include <stdlib.h> 
#include <unistd.h> 
#include <string.h> 
#include <sys/wait.h> 

int main(int argc, char *argv[]) { 
	int pid = fork(); 
	
	if (pid < 0) { 
	    // fork failed; exit 
        perror("Fork Failed");
		exit(EXIT_FAILURE); 
	} else if (pid == 0) { 
		// child (new process) 
		// execlp("ls", "ls", "-l", NULL);
		// printf("Unreachable code"); 

		printf("Child is sleeping: Child PID: %d \n", getpid());
		sleep(80);
	} else { 
		// parent goes down this path 

        // https://www.geeksforgeeks.org/linux-unix/exit-status-child-process-linux/
        // get child's exit status

		printf("Parent exits after a fork\n: Parent PID: %d \n", getpid());
		exit(0);

		// printf("Parent is sleeping: Child pid: %d", pid);
		// sleep(180);

        // int status;
        // waitpid(pid, &status, 0);

        // int exit_status = WEXITSTATUS(status);
        // if (exit_status){ // non-zero exit_status means that it is successfull else it is an error 
        //     fprintf(stderr, "fork failed\n"); // stderr uses perror under the hood
        //     exit(EXIT_FAILURE);
        // }

        // printf("Child successfully exited with a exit of : %d\n", exit_status); 
		
	} 
	
	return 0; 
}