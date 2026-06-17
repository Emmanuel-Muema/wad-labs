//this is a comment
/**
 * This is also a comment
 */

//re-assignment, redeclaration,
//  scope, must be initialized 

//let, const and var (declaring variables in 35)

var student = "Emmanuel ";
student = "Muema";//reassigned(Yes)

// printing out the value of student on the console.
console.log('var: ', student);

let course = "HTML";
course = "JavaScript"; //re-assigned(Yes)
console.log('let: ', course);

//permanent 
//const university = "Strathmore University";
university = "USIU"; //re-assigned(No)
console.log('const: ', university); 

//Re-declaration
var student = "Onyango";
console.log('var: ', student);

//let course = "rust programming";
console.log('let: ', course);

//const university = "UoN";
console.log('const: ', university); 

//block - in between curly braces {}
if(true){
    var age = 20;
    let grade = "A";
    const subject = "Chemistry";

    console.log('----Inside block----');
    console.log('var ', age);
    console.log('let ', grade);
    console.log('const ', subject);
}

console.log('----Outside the block----');
console.log('var ', age);
//console.log('let ', grade);
// console.log('const ', subject);



/**functions */
//no types (loosely typed)
///single responsibility 
//1. Defined/normal function

/**
 * A function that calculates the area of a rectangle
 * @param number width 
 * @param number height 
 * @returns number
 */
function calculateArea(width, height){
    let area = 0;
    //someone has provided a width and height
    if(width == null && height == null){
        console.error('You must provide a width and height!');
        //return;
    }else if(width == null){
        console.error('You must provide a width!');
        //return;
    }else if(height == null){
        console.error('You must provide a height!');
        //return;
    } else {
        area = width * height;
        
    }
    return area;
    //printing out and returning are not the same
    //console.log('Function calculateArea');
}

//2. Function expression
const calculateAreaOfCircle = function(radius){
    return Math.PI * radius * radius;
}    
console.log('The circle with radius 7.6 has an area of: ', calculateAreaOfCircle(7.6));

//3. Arrow function
const  calculateAreaOfTriangle = (base, height) => {
    return 0.5 * base * height;   
}
console.log ('The triangle with base 5 and height 10 has an area of: ', calculateAreaOfTriangle(7, 15));
//call it
calculateArea();
let area1 = calculateArea();
console.log("The area is: ", area1);

let area2 = calculateArea(8);
console.log("The area is: ", area2);

let area3 = calculateArea(8, 3);    
console.log("The area is: ", area3);