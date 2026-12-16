    // console.log(2>1);
    // console.log(2<1);
    // console.log(2==1);
    // console.log(2!=1);
    // console.log(2>=1);
    // console.log(2<=1);
    // console.log("2">1); yahan par string ko number me convert karega fir compare karega, double equal to operator me type conversion hota hai
    // console.log("02">1); 

    console.log(null==undefined);

    console.log(null==0);
    console.log(null>0);//false show karega
     console.log(null>=0); //true show karega
     //the reason is that null is considered equal to undefined, but not equal to any other value. When comparing null with a number, it is treated as 0 in the case of >= and <= comparisons, but not in the case of > or < comparisons.
    // to is tarah k conversion ko avoid karna hi behtar hai

     //== operator me type conversion hota hai, but === operator me type conversion nahi hota hai
     console.log("2"===2); //false show karega, because === operator me type conversion nahi hota hai