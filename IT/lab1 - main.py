
# Python calculator

def sum(a, b):
    return (a + b)
def mul(a, b):
    return (a * b)
def dev(a, b):
    return (a / b)
def sub(a, b):
    return (a - b)
    
    
a = int(input('1st number'))
c = input('+ or - or * or / ')
b = int(input('2nd number'))



if c == '+':
    print({sum(a, b)})
if c == '-':
    print({sub(a, b)})
if c == '*':
    print({mul(a, b)})
if c == '/':
    print({dev(a, b)})
