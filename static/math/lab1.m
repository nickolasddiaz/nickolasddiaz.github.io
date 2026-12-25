%"LAB 1, your Nickolas Diaz
function [] = DiazNickolasI(varargin)
%input can accept either a single matrix or a set of vectors
%this funtion determines linear dependence


%matrix calculation
if(ismatrix(varargin{1}))
    determine_linearly_dependent(varargin{1})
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

determine_linearly_dependent(matrix)


end

function [] = determine_linearly_dependent(matrix)
    m_rank = rank(matrix);
    matrix_row_length = size(matrix,1);
    matrix_column_length = size(matrix,2);
    if(m_rank < matrix_column_length || m_rank < matrix_row_length)
        disp("Linearly Dependent")
    else
        disp("Linearly Independent")
    end
end