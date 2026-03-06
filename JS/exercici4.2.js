function comprovar(){

  let nota = document.getElementById("nota").value;
  let resultat = document.getElementById("resultat");


if (nota < 0) {
  document.getElementById("resultat").innerHTML = "NO S’ACCEPTEN NÚMEROS NEGATIUS";
} else if (nota <= 10) {
  document.getElementById("resultat").innerHTML = "CORRECTE";
} else {
  document.getElementById("resultat").innerHTML = "T’HAS PASSAT";
}

}

