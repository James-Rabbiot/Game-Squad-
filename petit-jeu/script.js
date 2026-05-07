const pierre =document.getElementById("pierre");
const papier =document.getElementById("papier");
const Ciseaux=document.getElementById("Ciseaux");
const votre_score=document.getElementById("votre_score");
const ordi=document.getElementById("ordi");
const egal= document.getElementById("egal");
const resultat=document.getElementById("resultat");
let Nombre_tour =10 ;
let limite_tour = 0;
let resultat_final =document.getElementById("resultat_final");
let score_initial =0;
let score_ordi=0 ;
let score_egal=0;
 
function afficherReste(){
      document.getElementById("Reste").textContent="Parties Restantes:"+(Nombre_tour-limite_tour);
       }

function ordinateurjeu(){
    Nombre_choisis= Math.floor(Math.random()*3);
    if(limite_tour>=Nombre_tour){
        SonMessageFin();
      return;
    }
       limite_tour++;
       afficherReste();
    
    if (Nombre_choisis===0){
        console.log( "l'ordinateur a choisi pierre")
        return "pierre"
    } 
    if (Nombre_choisis===1){
          console.log( "l'ordinateur a choisi papier")
        return "papier"
    } 
    if (Nombre_choisis===2){
          console.log("l'ordinateur a choisi Ciseaux")
        return "Ciseaux"
    } 
}

pierre.addEventListener("click",function(){
    let t =ordinateurjeu()
     if (Nombre_tour ===0 ){
        if (score_initial > score_ordi){
            resultat_final.innerHTML = "le joueur a gagné vu que le'ordinateur a choisis ciseaux"
        }

        if (score_ordi> score_initial){
            resultat_final.innerHTML = "l'ordinateur a gagné"
        }
}

    if (t==="pierre"){
  resultat.innerHTML='Jeu égale';
score_egal= score_egal+1;
  egal.innerHTML= score_egal
 

    }else if( t==="Ciseaux") {
       resultat.innerHTML='Le joueur  a gagné'
        score_initial = score_initial+1
        votre_score.innerHTML= score_initial

    }else{
         resultat.innerHTML="L'ordinateur a gagné"
        score_ordi= score_ordi+1
        ordi.innerHTML=score_ordi
    }

      
})
papier.addEventListener("click",function(){
    let t =ordinateurjeu()
     if (Nombre_tour ===0 ){
        if (score_initial > score_ordi){
            resultat_final.innerHTML = "le joueur a gagné"
        }

        if (score_ordi> score_initial){
            resultat_final.innerHTML = "l'ordinateur a gagné"
        } 

}


    if (t==="papier"){
 resultat.innerHTML('Jeu égale');
score_egal=score_egal+1;
  egal.innerHTML= score_egal

    }else if( t==="pierre") {
          resultat.innerHTML='Le joueur  a gagné'
        score_initial = score_initial+1
        votre_score.innerHTML= score_initial

    }else{
       resultat.innerHTML="L'ordinateur a gagné"
          score_ordi= score_ordi+1
        ordi.innerHTML=score_ordi
    }

      
})
Ciseaux.addEventListener("click",function(){
    let t =ordinateurjeu()
     if (Nombre_tour ===0 ){
        if (score_initial > score_ordi){
            resultat_final.innerHTML = "le joueur a gagné"
        }

        if (score_ordi> score_initial){
            resultat_final.innerHTML = "l'ordinateur a gagner"
        }
}
    if (t==="Ciseaux"){
  resultat.innerHTML='Jeu égale';
   score_egal= score_egal+1;
  egal.innerHTML=score_egal

    }else if( t==="pierre") {
         resultat.innerHTML="L'ordinateur a gagné";
           score_ordi= score_ordi+1
            ordi.innerHTML=score_ordi

    }else{
         resultat.innerHTML="Le joueur  a gagné";
                score_initial = score_initial+1
        votre_score.innerHTML= score_initial
       
    }

     

      
})












