const dishes = {
 arroz:{name:"Arroz con Gandules",image:"assets/arroz-illustration.svg",description:"Puerto Rican rice with pigeon peas. At Papa’s Cache Sabroso, Victor Garcia prepares his arroz con gandules without meat, so customers who do not eat meat can enjoy the dish.",credit:"Illustration"},
 jibarito:{name:"Jibarito",image:"assets/jibarito-illustration.svg",description:"A Chicago-born sandwich that uses flattened, fried green plantains in place of bread. Garcia recommends the chicken jibarito.",credit:"Illustration"},
 pollo:{name:"Pollo Chon",image:"assets/pollo-illustration.svg",description:"Papa’s Cache Sabroso’s rotisserie-style chicken. Garcia says it is seasoned to taste like pork, without containing any.",credit:"Illustration"},
 tostones:{name:"Tostones",image:"assets/tostones-illustration.svg",description:"Green plantains that are fried, flattened and fried again until crisp. They are a familiar savory side.",credit:"Illustration"},
 chuletas:{name:"Chuletas Fritas",image:"assets/chuletas-illustration.svg",description:"Fried pork chops, a hearty dish connected to Puerto Rican home cooking.",credit:"Illustration"},
 yuca:{name:"Yuca",image:"assets/yuca-illustration.svg",description:"Cassava, a starchy root vegetable often boiled or fried and served as a side dish.",credit:"Illustration"}
};
const wheel=document.getElementById("food-wheel");
let rotation=0;
function selectDish(key){
 const d=dishes[key]; if(!d)return;
 document.getElementById("dish-name").textContent=d.name;
 document.getElementById("dish-image").src=d.image;
 document.getElementById("dish-image").alt="Illustration representing "+d.name;
 document.getElementById("dish-description").textContent=d.description;
 document.getElementById("dish-credit").textContent=d.credit;
 document.querySelectorAll(".button-list button").forEach(b=>b.classList.toggle("active",b.dataset.dish===key));
}
document.querySelectorAll(".button-list button").forEach(b=>b.addEventListener("click",()=>selectDish(b.dataset.dish)));
document.getElementById("spin-button").addEventListener("click",()=>{
 const keys=Object.keys(dishes), index=Math.floor(Math.random()*keys.length);
 rotation += 1440 + index*60 + Math.random()*30;
 wheel.style.transform=`rotate(${rotation}deg)`;
 selectDish(keys[index]);
});
document.querySelectorAll(".wheel-label").forEach((label,i)=>{
 const keys=["arroz","jibarito","pollo","tostones","chuletas","yuca"];
 label.style.cursor="pointer";
 label.addEventListener("click",()=>selectDish(keys[i]));
});
