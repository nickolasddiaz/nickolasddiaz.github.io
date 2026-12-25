function [] = mas31145()
A = [ 1 5 1; -2 1 0; 3 2 -5]
[LA,UA] = lu(A)

% Q1: lu(A) returns 2 matrixes LA upper triangular matrix and UA upper triangular matrix such that A=LA*UA

[L,U,P]=lu(A)

% Q2: Yes L is a lower triangle

P'*P
P*P'

% Q3: P'*P and P*P' are the same transpose of P (P') is sysmetric

T = A-P'*L*U

inv_LU = (U')*((L')*(P))
inv_A = A'

inv_err = inv_LU - inv_A + T

% Q4: inv_err is the zero vector inv_LU and inv_A are the same
b = [14; 0; -8]

Pb = P*b;

V = U' * ( L' * Pb)

% Q5: A's relation to b is the vector x=[-10; 54; 54] multipling x*b gets A

y = L\Pb
x = U\y

z = A\b

xz_err = x-z


end