
function loadPage(){
let bmi;

document.querySelector('.js-calc-button')
  .addEventListener('click',() => {

  const weight = Number(document.querySelector('.js-input-kg').value);
  const heightCm = Number(document.querySelector('.js-input-cm').value);
  const heightM = heightCm / 100;

   bmi = weight / (heightM * heightM);

  document.querySelector('.js-bmi-result')
    .innerText=`BMI: ${bmi.toFixed(2)}`;

  getBmiStatus();
  showResult();

  });

  function getBmiStatus(){

    if(bmi < 18.5){
  return document.querySelector('.js-span-result')
    .innerText = `Under Weight`;
}
 if(bmi <25){
 return document.querySelector('.js-span-result')
    .innerText = `Normal Weight`;
}
 if(bmi < 30){
return document.querySelector('.js-span-result')
    .innerText = `Over Weight`;
}
if(bmi <35){
  return document.querySelector('.js-span-result')
    .innerText = `Obesity Class 1`;
}
if(bmi < 40){
  return document.querySelector('.js-span-result')
    .innerText = `Obesity Class 2`;
}

return document.querySelector('.js-span-result')
    .innerText = `Morbid Obesity`;
}


function showResult(){

 let blueTape = document.querySelector('.js-blue');
 let greenTape = document.querySelector('.js-green');
 let yellowTape = document.querySelector('.js-yellow');
 let redTape = document.querySelector('.js-red');



  
    document.querySelector('.js-status-text')
      .style.cssText = "opacity: 1;";
 

  if(bmi < 18.5){
    document.querySelector('.js-span-result')
      .style.color = "blue";
      blueTape.style.opacity = "1";
      greenTape.style.opacity = "0.3";
      yellowTape.style.opacity = "0.3";
      redTape.style.opacity = "0.3";

      return
  }
  if(bmi<25){
    document.querySelector('.js-span-result')
      .style.color = "rgb(7, 155, 7)";

      blueTape.style.opacity = "0.3";
      yellowTape.style.opacity = "0.3";
      greenTape.style.opacity = "1";
      redTape.style.opacity = "0.3";
      
      return
  }
  if(bmi < 30){
    document.querySelector('.js-span-result')
      .style.color = "yellow";

      yellowTape.style.opacity = "1";
      greenTape.style.opacity = "0.3";
      blueTape.style.opacity = "0.3";
      redTape.style.opacity = "0.3";
      
      return
  }
  if(bmi < 35){
    document.querySelector('.js-span-result')
      .style.color = "rgb(251, 143, 143)";
      redTape.style.opacity = "1";
      greenTape.style.opacity = "0.3";
      yellowTape.style.opacity = "0.3";
      blueTape.style.opacity = "0.3";
      return
      
  }
  if(bmi < 40){
    document.querySelector('.js-span-result')
      .style.color = "rgb(247, 92, 92)";
      redTape.style.opacity = "1";
      greenTape.style.opacity = "0.3";
      yellowTape.style.opacity = "0.3";
      blueTape.style.opacity = "0.3";
      
      return
  }

    document.querySelector('.js-span-result')
      .style.color = "rgb(230, 0, 0)";
      redTape.style.opacity="1";
      greenTape.style.opacity = "0.3";
      yellowTape.style.opacity = "0.3";
      blueTape.style.opacity = "0.3";
      
      
  return

}


}
loadPage();

