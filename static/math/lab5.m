%"LAB 7, your Nickolas Diaz
function [T,v] = DiazNickolasVII(TE,TF,wE)

% Check if dimensions do not agree 
if( ~ isequal(size(TE), size(TF)))
    error("Dimensions of TE and TF do not agree")
elseif(size(TE,1) ~= size(wE,1) &&  size(wE,2) ~= 1)
    error("Dimensions of TE/TF and wE do not agree")
elseif (rank(TE) < size(TE, 1) || rank(TF) < size(TF, 1))
    error('The matrix does not form a basis for R^n');
end

T = inv(TF) * TE;
v = T*wE;
end