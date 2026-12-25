function[s] = subim(A,m,n,rx,cy)
%SUBIM Extracts a subimage from a given image.
%  The function's syntax is subim(A,m,n,rx,cy).
%  The original image is represented by the matrix A.
%  The subimage is of size m-by-n, and the coordinates 
%  of its top, left corner are (rx,cy).

s=A(rx:rx+m-1,cy:cy+n-1);
imshow(s);

