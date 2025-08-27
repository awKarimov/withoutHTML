document.body.style.backgroundColor = "#EFF1F7";

const elTitle = document.createElement("h2");

elTitle.textContent = "Advanced Statistics";

elTitle.style.cssText = `
  font-size: 40px;
  font-family: "Roboto";
  line-height: 48px;
  letter-spacing: -1px;
  font-weight: bold;
  width: 540px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 18px;
`;

document.body.append(elTitle);

const text = document.createElement("p");

text.textContent =
  "Track how your links are performing across the web with our advanced statistics dashboard.";

text.style.cssText = `
  font-family: "Roboto";
  font-size: 18px;
  font-weight: medium;
  line-height: 32px;
  letter-spacing: 0.12px;
  width: 540px;
  color: #9E9AA8;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  margin-top: 18px;    
`;

document.body.append(text);

const container = document.createElement("div");

container.style.cssText = `
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 100px;
  margin-left: 165px;
 margin-right: 165px;
`;

const firstImg = document.createElement("img");

firstImg.src = "./images/chart.svg";

firstImg.style.cssText = `
  position: relative;
  top: -264px;
  display: inline-block;
  justify-content: center;
  align-items: center;
  background-color: #3a3054;
  border-radius: 50%;
  padding: 24px;
  margin-left: 32px;
`;

const firstCard = document.createElement("div");

firstCard.style.cssText = `
  width: 350px;
  height: 267px;
  background-color: white;
`;

const firstTitle = document.createElement("h3");

firstTitle.textContent = "Brand Recognition";

firstTitle.style.cssText = `
font-family: "Roboto";
  font-size: 22px;
  font-weight: 700;
  margin-left: 32px;
  margin-top: 60px;
  margin-bottom: 12px;
`;

const firstText = document.createElement("p");

firstText.textContent =
  "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.";

firstText.style.cssText = `
  font-family: "Roboto";
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
  width: 286px;
  color: #9e9aa8;
  margin-left: 32px;
`;

firstCard.append(firstTitle, firstText, firstImg);

const secondImg = document.createElement("img");

secondImg.src = "./images/combined-shape.svg";

secondImg.style.cssText = `
  position: relative;
  top: -264px;
  display: inline-block;
  justify-content: center;
  align-items: center;
  background-color: #3a3054;
  border-radius: 50%;
  padding: 24px;
  margin-left: 32px;
`;

const secondCard = document.createElement("div");

secondCard.style.cssText = `
  width: 350px;
  height: 267px;
  background-color: white;
margin-top: 40px;
  `;

const secondTitle = document.createElement("h3");

secondTitle.textContent = "Detailed Records";

secondTitle.style.cssText = `
font-family: "Roboto";
  font-size: 22px;
  font-weight: 700;
  margin-left: 32px;
  margin-top: 60px;
  margin-bottom: 12px;
`;

const secondText = document.createElement("p");

secondText.textContent =
  "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.";

secondText.style.cssText = `
  font-family: "Roboto";
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
  width: 286px;
  color: #9e9aa8;
  margin-left: 32px;
`;

secondCard.append(secondTitle, secondText, secondImg);

const thirdImg = document.createElement("img");

thirdImg.src = "./images/pens.svg";

thirdImg.style.cssText = `
  position: relative;
  top: -244px;
  display: inline-block;
  justify-content: center;
  align-items: center;
  background-color: #3a3054;
  border-radius: 50%;
  padding: 24px;
  margin-left: 32px;
`;

const thirdCard = document.createElement("div");

thirdCard.style.cssText = `
  width: 350px;
  height: 267px;
  background-color: white;
  margin-top: 80px;
`;

const thirdTitle = document.createElement("h3");

thirdTitle.textContent = "Fully Customizable";

thirdTitle.style.cssText = `
font-family: "Roboto";
  font-size: 22px;
  font-weight: 700;
  margin-left: 32px;
  margin-top: 60px;
  margin-bottom: 12px;
`;

const thirdText = document.createElement("p");

thirdText.textContent =
  "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.";

thirdText.style.cssText = `
  font-family: "Roboto";
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
  width: 286px;
  color: #9e9aa8;
  margin-left: 32px;
`;

thirdCard.append(thirdTitle, thirdText, thirdImg);

const bgImg = document.createElement("div");

bgImg.style.cssText = `
  text-align: center;
  background-image: url(/images/cta-img.svg);
  height: 250px;
  width: 1440px;
  display: inline-block;
  flex-direction: column;
`;

container.append(firstCard, secondCard, thirdCard);

document.body.append(container);
