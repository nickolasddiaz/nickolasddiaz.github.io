% guess.m
% This code generates a random integer number between 1 and 100 and prompts the
% user to guess it.

% Generate a random number between 0 and 100

test = ceil(abs(input('Give me a really high number ')));
a = test*rand(1);

% round off that number by using the command 'ceil' (ceiling) to get an integer number between 1 and 100
% 'ceil' rounds a real number to the closest bigger integer 
number = ceil(a);

% Create messages on the screen by using the command 'disp'
% disp(' ') just displays a blank line. 
% disp('your text here') displays 'your text here'.
disp(' ')
disp('I am thinking of a number between 1 and '+ test)
disp(' ')

% Make the user's initial guess equal to zero (this will enable the while
% loop below)
userguess = 0;

% Begin a while loop. You want the users to keep guessing until they get
% the number. The symbol '~=' means 'not equal'. 
while(number ~= userguess)

% Create communication with user by using the command 'input'. Prompt the
% user to enter a number and give a new value to the variable userguess.
userguess = input('Take a guess and press enter: ');

%Make sure the number is between 1 and 100 (| means 'or'). 
%if ((userguess>100) | (userguess<1))
%    error('The number must be between 1 and 100. Game over.')
%end
% the error function terminates execution of the program 

% Let the user know if the number is too big
        if(userguess > number)
            disp(' ')
            disp('Too big. Try again')
            disp(' ')
           
% Let the user know if the number is too small
        elseif(userguess < number)
            disp(' ')
            disp('Too small. Try again')
            disp(' ')
            
% Let the user know if he/she guessed the number           
        else 
            disp(' ')
            disp('You got it!')
            disp(' ')
            
       end  % Always remember to 'end' the 'if' constructions
        
end % Always remember to 'end' the 'while' loops

