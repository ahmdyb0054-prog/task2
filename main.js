var  age =24;
var   hassucrtiypass= true;
var isblacklisted = false ; 
var clearnacelevel = 3 ;
if(isblacklisted){
    document.write("تم رفض الدخول: المستخدم محظور.");

}
else if (age<18 || !hassucrtiypass ){
      document.write("تم رفض الدخول: الشروط الأساسية غير مكتملة.");
 
}
else if( clearnacelevel>=4){

  document.write("تم السماح بالدخول: صلاحية كاملة.");

}
else if (clearnacelevel<=3 && clearnacelevel>1){

 document.write( "تم السماح بالدخول: صلاحية محدودة.");
}
else {
    document.write(  "تم السماح بالدخول: صلاحية زائر فقط.");

}


// ---------------------------- task 2 ---------------------------------//

 var score= 78 ;
  var att= 82 ;
  var cheatingflag= false ; 
  
  if(cheatingflag){
    document .write("النتيجة: مستبعد بسبب الغش.");
  }
   else if(att<=60){
    document .write("النتيجة: راسب بسبب انخفاض الحضور.");
  }
 else if(att>=90 && att >= 100){
    document .write("A");
  }
  else if(att>=80 && att <= 89 ){
    document .write("B");
  }
  else if(att>=70 && att <= 79){
    document .write("D");
  }
  else if(att>=60 && att <=69){
    document .write("D");
  }
  
  else if(score>70 && att>90){

    document .write("الحالة: مؤهل للتميز الأكاديمي.");
  }
  else {
    document .write("F");
  }