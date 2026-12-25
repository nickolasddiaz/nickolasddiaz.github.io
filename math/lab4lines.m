% lines.m gives the graphs of the lines
% 2y+x=2 and y+x=3 for x between -2 and 5 on the same window.
% This is what you did in TASK III of Lab 2, line by line.

x=-2:0.1:5;
y1=1-0.5*x;
y2=3-x;
plot(x,y1,x,y2)
grid on;