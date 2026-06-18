//this is a comment

/*this is also a comment
*/

//re-assignment, redeclaration
//scope must be initialized

//let, const and var (declaring variables in JS)

var student= "Juma";
student="Calvin"; //re-assigned

//printing out the value of student on the console

console.log('var: ' , student);

//let course = "HTML";
course ="JavaScript"; //re-assigned(?)
console.log('let ' , course);

const university = "Strathmore University";
//university = "USIU"; // re-assigned
console.log ('const: ' , university);

//let course = "trust programming";
console.log('let: ', course);

//const university = "UON";
console.log('const: ' , university);

//block - in between curly braces
if(true) {
    var age= 19;
    let grade = "A";
    const subject = "Chemistry";

    console.log('----inside block----')
    console.log('var' , age);
    console.log('let' , grade);
    console.log('const' ,subject);
}

    console.log('----outside block----')
    console.log('var' , age);
    //console.log('let' , grade);
  //  console.log('const' , subject);

    /**functions*/
    //no types(loosely typed)
    //1.Defined 
    
    /**
     * A functon that calculates the area of a rectaangle
     * @param number width 
     * @param number height 
     * @returns number
     */
    function calculateArea(width , height){
        let area = 0;
        //someone has provided a width and height
        if (width = null && height !==null){
          console.error('You must provide a width and height!');
          //return;
        }else if(height == null){
            console.error('You must provide a width!');
            //return;
        }else if (height==null){
            console.error('You must provide the height!');
            //return;
        }else{
            area = width * height;
            return area;
        }
        area = width * height;
        return area;
        //printing out and returning are NOT the same.
        //console.log('function calculateArea')
    }

    //2.function expression
    const calculateAreaOfCircle = function(radius){
        return Math.PI * radius * radius;
    }
    console.log('The circle has an area of',
        calculateAreaOfCircle(7.6)
    );

    //3.Arrow 
    const calculateAreaOfTriangle = (base,height) => {
        return 0.5 * base * height
    }
    console.log('The triangle has an area of',
        calculateAreaOfTriangle(7,15)
    );
    //call it
    let area1 = calculateArea();
    console.log("The area is" , area1);

    let area2 = calculateArea(8);
    console.log("The area is" , area2);

    let area3 = calculateArea(8,3);
    console.log("The area is", area3);

    calculateArea();

    //Javascript Arrays

    //1.Array definition
    //ordered
    //zero-indexed
    //10 - index 0, 25 - index 1, ...

    const scores = [ 10, 25, 7, 42,18];
    //10
    scores[0];
    console.log(scores[0]);//10
    console.log(scores[3]);//42
    console.log(scores[4]);//18
    console.log(scores[1]);//25
    console.log(scores[2]);//7

    //they don't have to be numbers
    
    //an array of strings
    let governors = [
        "Johnson Sakaja",
        "Cecily Mbarire",
        "Ann Wiguru",
        "Anyang' Nyong'o"
    ];

    console.log(governors[0]);
    console.log(governors[3]);

    //n-d arrays
    //2d
    let senators = [
        [1, "Mohammed Faki" , "ODM"],
        [2, "Issa Juma","ODM"],
        [3, "Steward Madzayo", "ODM"]
    ];
    console.log(senators[1][1]);//Issa
    console.log(senators[1][2]);//ODM
    console.log(senators[2][1]);//steward
     
    //3d
    let sample_3d = [
        ["one",
            ["two"]
        ],
        ["three",
            ["four"]
        ],
    ];

// size or length of an array
// Kenya has b governors
console.log("Kenya has ",governors.length,
    " governors");

//Kenya has c senators
console.log("Kenya has ",senators.length,
    " senators");

// map
let double_scores = scores.map(score => score * 2);
console.log(double_scores);    
//filter (get scores above 30)
let score_above_30 
    = scores.filter(score => score > 30);
console.log(score_above_30);

//loop
governors.forEach(function(governor){
    console.log(governor);
});

senators.forEach(function(senator_array){
    console.log(senator_array[1]); //names
});


//@TODO;Objects;
let studentObject={
    name:"Emmanuel Muema",
    "admission number":1,
    coure:"BBIT",
    group:"2B",
    gender:"male",
    fees_paid:true,
    unit:"Web application development",
    attendance:20,//number of hours attended so far in the unit
    updateAttendance: function(){
        this.attendance=this.attendance+1;
    },
    clubs:[
        'drama','aisec','mental health'
    ]
}
//access
console.log(studentObject.name);
console.log(studentObject["admission number"]);
console.log(studentObject[unit]);
//ERROR->studentObject.admission number<-
console.log(studentObject);

//function call within an object
studentObject.updateAttendance();//adds 1 to the attendance property
console.log(studentObject.attendance);

//Loop

//Keys of an object
let studentObjectKeys = Object.keys(studentObject);

//values of an object
let studentObjectValues = Object.values(studentObject);

//keys and values of an object
let studentObjectKV = Object.entries(studentObject);

console.log(studentObjectKeys);//an array of keys
console.log(studentObjectValues);//an array of values
console.log(studentObjectKV);//an array of arrays, each array has a key and value

studentObjectKeys.forEach(function(key){
    console.log(key); // name 1st run
    // console.log(key); //admission number 2nd run
    // console.log(key) //course 3rd run
});