%"LAB 4, your Nickolas Diaz
function [] = DiazNickolasIV(points)

if ~isequal(size(points), [4 2])
    error('Input points must be a 4x2 matrix.');
end

x = points(:, 1);  % x-coordinates
y = points(:, 2);  % y-coordinates

V = [x.^3 x.^2 x ones(4,1)];

rank_V = rank(V);

if rank_V < 4
  disp('Infinitely many cubic curves pass through these points.'); % Also infinite if rank is 3
else 
    disp('Exactly one cubic curve passes through these points.');


    coeffs = V \ y; 

    a = coeffs(1);
    b = coeffs(2);
    c = coeffs(3);
    d = coeffs(4);

    x_min = min(x);
    x_max = max(x);
    x_plot = linspace(x_min - abs(x_min*0.1), x_max + abs(x_max*0.1), 100);

   
    y_plot = a*x_plot.^3 + b*x_plot.^2 + c*x_plot + d;

    
    plot(x_plot, y_plot, 'b-', 'LineWidth', 2);
    hold on;
    plot(x, y, 'ro', 'MarkerSize', 8);
    hold off;
    grid on;

end

end