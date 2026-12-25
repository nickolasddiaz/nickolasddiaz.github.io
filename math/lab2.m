%"LAB 2, your Nickolas Diaz
function [] = DiazNickolasII(varargin)
%input can accept either a single matrix or a set of vectors
%this function determines the dimension of the basis

%matrix calculation
if(ismatrix(varargin{1}))
    determine_basis_dimension(varargin{1})
    return
end

%set of vectors calculation
vector_row_length = length(varargin);
vector_column_length = length(varargin{1});

matrix = zeros(vector_row_length,vector_column_length);

if ~isempty(varargin)
    for i = 1:vector_row_length
        vector = varargin{i};
        if ~(isvector(vector))
            error('MATLAB:vector', 'Input needs to be a vector')
        elseif (vector_column_length ~= length(vector))
            error('MATLAB:vector', 'All inputs needs to be the same length')
        else
            matrix(i,:) = vector;
        end
    end
else
    error('MATLAB:vector', 'Input is empty')
end

determine_basis_dimension(matrix)


end

function [] = determine_basis_dimension(matrix)
    [reduced, pivot] = rref(matrix);
   
    basis_dimension = sum(any(reduced,2));
    disp("Dimension:")
    disp(convertCharsToStrings(char(9)) + basis_dimension + newline)
    disp("Basis:")
    disp(matrix(:,pivot))

end