# Data Binding
--conection between a component and html--
 one-way binding (Property)
   the value we use in app.ts that will automatically apply in the html {{...}}with this 


# angular directives
   modifies the code
    ngClass , ngStyle
    
# two-way binding [()]
 change on one side reflects on the other

# Built in Directives
  attribute directives: ngClass,ngStyle
  structural directives: ngIf,ngFor,ngSwitch

# custom directives
  create own directives using @directive for our needs. like a superpower. 

# pipes in angular
pipe (|) apply a transformation to data
 ex: uppercasePipe: format into all capital letters
    DatePipe: format in to clean date
    DecimalPipe: formates decimal

# custom pipes
 make own pipe for the transformation of data whic we like to do

# event binding
  the function mention in the app.ts will apply in the html when we calling the same function name.($event)the info

# host binding 
 properties binding (class, id, color)

# host listner
  use for host element events(click, scroll)  

# host element 
  Html tag that angular creates to hold a components template