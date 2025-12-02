let x=(19,32,173);

function setup() {
  let canvas= createCanvas(400, 500);
  canvas.parent("Mychristmaspartysketch");
  
  //initial color(red)
  circleColor= color(x);
  
  
}

function draw() {
  background(220);
  
  //snow on the ground
  fill(230,230,235);
  circle(200,590,450);
  
  //right arm of snowman
  line(160,270,210,199);
  
  //left arm of snowman
  line(100,245, 70,199);
  
  //body of snowman
  fill(232,232,235)
  circle(144,340,100);
  
  //torso of snowman
  circle(140,260,86);
  
  //head of snowman
  circle(140,200,69);
  
  //eyes of snowman
  fill(51,51,49)
  circle(125,200,10);
  circle(150,200,10);
  
  //buttons of snowman
  circle(145,280,9);
  circle(145,260,9);
  circle(145,240,9);
  
  //smile/mouth of snowman
  circle(147,219,7);
  circle(133,220,7);
  circle(116,215,7);
  circle(167,212,7);
  
  
  //trunk of christmas tree
  fill(92,54,6);
  rect(288,310,30,90);
  
  //christmas tree
  fill(61,117,65);
  triangle(300,150, 258,310, 350,310);
  
  //ornaments of christmas tree
  fill(166);
  fill(166,18,18);
  circle(300,200,15);
  circle(300,300,15);
  circle(300,230,15);
  circle(300,265,15);
  
  //star of tree
  fill(228,237,7)
  circle(300,150,15)
  
  
}