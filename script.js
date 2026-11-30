var blank;
var graph;
var buts=[];
var going;
var diffeq=2;
var showequation;
var expression;
var allpoints;
var state=0;
var selectors=[];
var images=[];
var image0;var image1; var image2; var image3; var image4;var image5;var image6;var image7;var image8;
var image9;var image10; var image11;var image12;var image13;var image14;



function preload(){
  graph=loadImage("graph.png");
  image0=loadImage("diffEq0.png")
  images.push(image0);
  image1=loadImage("diffEq1.png");
  images.push(image1);
  image2=loadImage("diffEq2.png");
  images.push(image2);
  image3=loadImage("diffEq3.png");
  images.push(image3);
  image4=loadImage("diffEq4.png");
  images.push(image4);
  image5=loadImage("diffEq5.png");
  images.push(image5);
  image6=loadImage("diffEq6.png");
  images.push(image6);
  image7=loadImage("diffEq7.png");
  images.push(image7);
  image8=loadImage("diffEq8.png");
  images.push(image8);
  image9=loadImage("diffEq9.png");
  images.push(image9);
  image10=loadImage("diffEq10.png");
  images.push(image10);
  image11=loadImage("diffEq11.png");
  images.push(image11);
  image12=loadImage("diffEq12.png");
  images.push(image12);
  image13=loadImage("diffEq13.png");
  images.push(image13);
  image14=loadImage("diffEq14.png");
  images.push(image14);
}

function setup(){
  createCanvas(1400,800);
  background(250);
  rightpanel();
  buts.push(new button(50,730,120,50,"SHOW ALL"));
  buts.push(new button(180,730,120,50,"STOP"));
  buts.push(new button(310,730,120,50,"CLEAR"));
  buts.push(new button(440,730,120,50,"FIELD"));
  buts.push(new button(1005,500,120,50,"ENTER"));
  for(var i=0;i<images.length;i++){
    selectors.push(new funselect(750+floor(i/5)*220,10+90*(i%5),i,images[i]));
  }
  
  image(graph,17,12,710,710);
  showfield();
  thrupoint(map(-4,-8,8,18,726),map(3,8,-8,13,721));
  showbuts();
  showselectors();
}


function rightpanel(){
  
  fill(0);
  showequation = createInput("");
  showequation.position(800,500);
  //showequation.style.fontSize = 33;
  textSize(27);
  showequation.size(200,50);
  text("Enter an Equation",790,470);
  text("y =",750,528);
}

function TI(){
  expression = showequation.value();

  allpoints=[];
  var tempexp=expression;
  stroke(25);
  strokeWeight(5);
  var y;
  var nextx;
  var nexty;
  for (var x=-8;x<8.01;x+=(1/44.25)){
    for(var parse=0;parse<expression.length;parse++){
      if(expression[parse]=="x"){tempexp[parse]=x;}
      
    }
    y=eval(tempexp);
    allpoints.push([x,y]);
    tempexp=expression;
    
  }
  for(d=0;d<allpoints.length-1;d++){
    line(map(allpoints[d][0],-8,8,18,726),map(allpoints[d][1],8,-8,13,721),map(allpoints[d+1][0],-8,8,18,726),map(allpoints[d+1][1],8,-8,13,721));
  }
  
}

function thrupoint(x,y){
  var tempy=y;
  var a;var b; var c;
  a=random(255);
  b=random(255);
  c=random(255);
  stroke(a,b,c);
  console.log(mouseX,mouseY);
  var nexty;
  for(var z=x;z<680;z++){
    nexty=y-getslope(z,y);
    line(z,y,z+1,nexty);
    y=nexty;
  }
  y=tempy;
  for(var w=x;w>50;w--){
    nexty=y+getslope(w,y);
    line(w,y,w-1,nexty);
    y=nexty;
  }
  showbuts();

}

function geta(m){
  return pow(100/(1+pow(m,2)),.5);
}

function touchStarted(){
  for(h=0;h<buts.length;h++){
    buts[h].pressit();
  }

  for(h=0;h<selectors.length;h++){
    selectors[h].tapit();
  }
  
  if(mouseX<727&&mouseY<740){
    thrupoint(mouseX,mouseY);
  }
  //return false;
}

// function mousePressed(){
//   console.log(mouseX,mouseY);
//   thrupoint(mouseX,mouseY);
// }
function showingall(){
  var xx=int(random(50,680));
  var yy=int(random(60,690));
  thrupoint(xx,yy);
}


// function showfield(){
//   var a;
//   var m;
//   fill(255);
//   for(var y=58;y<700;y+=44.25){  //y's go from 13 to 721 to correspond to [-8,8]
//     for(var x=63;x<700;x+=44.25){  //x's go from 18 to 726
//       m=getslope(x,y);
//       a=geta(m);
//       noStroke();
//       ellipse(x,y,3,3);
//       stroke(200,0,0);
//       strokeWeight(4);
//       if(m!==Infinity&&m!==-Infinity){
//         line(x,y,x+a,y-m*a);
//         line(x,y,x-a,y+m*a);
//       }
//       else{line(x,y-10,x,y+10)}
//     }
//   }
// }

function showfield(){
  var a;
  var m;
  var yyy=7;
  var xxx=-7;
  fill(255);
  for(var y=58;y<700;y+=44.25){  //y's go from 13 to 721 to correspond to [-8,8]
    xxx=-7;
    for(var x=63;x<700;x+=44.25){  //x's go from 18 to 726
      m=getxyslope(xxx,yyy);
      a=geta(m);
      noStroke();
      ellipse(x,y,3,3);
      stroke(200,0,0);
      strokeWeight(4);
      if(m!==Infinity&&m!==-Infinity){
        line(x,y,x+a,y-m*a);
        line(x,y,x-a,y+m*a);
      }
      else{line(x,y-10,x,y+10)}
      xxx++;
    }
    yyy--;
  }
}

function getxyslope(x,y){
  var answ=getslope(map(x,-8,8,18,726), map(y,8,-8,13,721));
  return answ;
}

function getslope(xx,yy){
  var x=map(xx,18,726,-8,8);
  var y=map(yy,13,721,8,-8);
  if(state===0){var ans = .5*x+y-1;}
  else if(state===1){var ans = 2*x;}
  else if(state===2){var ans = exp(x-y);}
  else if(state===3){var ans=x+y-pow(x,2)-pow(y,2);}
  else if(state===4){var ans=x+y/2;}
  else if(state===5){var ans = x**2+y**2-1;}
  else if(state===6){var ans = (y+2)/x;}
  else if(state===7){var ans = exp(y-sin(x));}
  else if(state===8){var ans=(x**2*y+y**2)/(4*x+2*y);}
  else if(state===9){var ans = x*y/2;}
  else if(state===10){var ans = 2*x/(x**2+1);}
  else if(state===11){var ans = x*y/sin(x+6);}
  else if(state===12){var ans = x*(y-1)**2;}
  else if(state===13){var ans = (y-1)/x**2;}
  else if(state===14){var ans = y**2/(x-1);}
  return ans;
}

function showbuts(){
  for(var y=0;y<buts.length;y++){
    buts[y].showit();
  }
}

function showselectors(){
  for(var y=0;y<selectors.length;y++){
    selectors[y].showit();
  }
}

class button{
  constructor(x,y,w,h,text){
    this.x=x;
    this.y=y;
    this.w=w;
    this.h=h;
    this.text=text;
    this.pressed=false;
    if(this.text=="SHOW ALL"){this.buf=11}
    else if(this.text=="STOP"){this.buf=40}
    else if(this.text=="FIELD"||this.text=="CLEAR"){this.buf=35}
    else if(this.text=="ENTER"){this.buf=30}
  }
  
  showit(){
    strokeWeight(2);
    textSize(18);
    fill(190);
    if(this.text=="ENTER"){stroke(55,33,203)}
    else{stroke(203,55,33)}
    rect(this.x,this.y,this.w,this.h,8);
    
    if(this.text=="ENTER"){fill(55,33,203)}
    else{fill(203,55,33)}
    noStroke();
    text(this.text,this.x+this.buf,this.y+32)
  }
  
  pressit(){
    if(mouseX>=this.x&&mouseX<=this.x+this.w&&mouseY>=this.y&&mouseY<=this.y+this.h){
      if(this.text=="SHOW ALL"){
        going=setInterval(showingall,20);
      }
      else if(this.text=="STOP"){
        clearInterval(going);
      }
      else if(this.text=="FIELD"){
          image(graph,17,12,710,710);

        showfield();
      }
      else if(this.text=="CLEAR"){
        background(250);
        image(graph,17,12,710,710);
        showfield();
        showbuts();
        showselectors();
        rightpanel();

      }
      else if(this.text=="ENTER"){
        TI();
        
      }
      
    }
    
    
  }
  
}

class funselect{
  constructor(x,y,expression,image){
    this.x=x;this.y=y;this.expression=expression;
    this.image=image;
    if(this.expression===0){this.press=true;}
    else{this.press=false;}
  }
  
  showit(){
    if(this.press){
      fill(220,20,60);
      rect(this.x-2,this.y-2,189,69);   
    }
    else{
      fill(130);
      rect(this.x,this.y,185,65);
    }

    image(this.image,this.x+2,this.y+2,180,60);
  }
  
  tapit(){
    if(mouseX>=this.x && mouseX<=this.x+185 && mouseY>=this.y && mouseY<=this.y+65){
      state=this.expression;
      for(h=0;h<selectors.length;h++){
        selectors[h].press=false;
      }
      this.press=true;
      background(250);
      image(graph,17,12,710,710);
      showfield();  
      thrupoint(map(-4,-8,8,18,726),map(3,8,-8,13,721));
      showbuts();
      showselectors();
      rightpanel();
    }
    
  }
  
}
