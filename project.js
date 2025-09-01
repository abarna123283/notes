let box=document.querySelector("#box");
let v_x = 1;
let v_y = 1;
let pos_x =0;
let pos_y =0;
function gRC (){
    let r = Math.round(Math.random()*255);
    let g = Math.round(Math.random()*255);
    let b = Math.round(Math.random()*255);
    let color = "rgb("+r+","+g+","+b+")";
    return color;
}
function updatePosition(){
    if(pos_x < 0) {
        box.style.backgroundColor = gRC();
        v_x = -v_x;
    }
    if(pos_y < 0){
        box.style.backgroundColor = gRC();
        v_y = -v_y;
    }
    if(pos_x > window.innerWidth - 40){
        box.style.backgroundColor = gRC();
        v_x= - v_x;
    }
    if(pos_y > window.innerHeight - 40){
        box.style.backgroundColor = gRC();
        v_y= - v_y;
    }
    let new_pos_x=pos_x+v_x;
    pos_x=new_pos_x;
    let new_pos_y=pos_y+v_y;
    pos_y=new_pos_y;
    box.style.transform="translate("+(pos_x)+"px,"+(pos_y)+"px)";

} 
setInterval(updatePosition,"10x");
