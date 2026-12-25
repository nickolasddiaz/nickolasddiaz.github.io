%"LAB 3, your Nickolas Diaz
function[] = DiazNickolasIII(A,b)


if(size(A,1) ~= size(b,1))
    error("The row of A and B are not the same")
end


if rank([A b]) == rank(A)
    if rank(A) == size(A, 2)
        disp('Matrix has a unique solution');
        rref(A,b)
    else
        disp('Matrix has an infinite amount of solutions # of solutions ');
        freeVar = size(A, 2) - rank(A);
        disp(freeVar)
    end
else
    disp('Matrix does not have any solutions'); 
end
