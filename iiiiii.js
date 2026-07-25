const panier = [
  { id: 1, nom: "Product1", prix: 1000, quantite: 1 },
  { id: 2, nom: "Product2", prix: 1200.50, quantite: 2 },
  { id: 3, nom: "Product3", prix: 599.00, quantite: 3 },
  { id: 4, nom: "Product4", prix: 799.90, quantite: 3 },
];
// creer une fonction totalPanier  appliquer une reduction de 5% pour la somme par produit est superieur ou egal à 2000

function totalPanier ( panier , reduction) { 
    
    let totalPanier = 0 ; 
    let result = {} ;
    
for (let i = 0 ; i < panier.length  ; i++ ) {
    
    let pan = panier [i] ;
    
    let Sommeproduit = pan.prix * pan.quantite  ;  
    if (Sommeproduit >= 2000) { 
    Sommeproduit =    Sommeproduit * ( 1 - reduction / 100 ); 
    }
    
    totalPanier = totalPanier + Sommeproduit  ;  
    
}

return { totalPanier }  




}
console.log (totalPanier(panier , 5)) ;  
















