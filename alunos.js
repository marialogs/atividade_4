const alunos = ["Ana", "Bruno", "Carlos", "Daniela", "Eduardo"];
const notas = [9, 5, 7, 10, 4];


let destaque = 0;
let estaBom = 0;
let precisaMelhorar = 0;

for (let i = 0; i < alunos.length; i++) {
    let nome = alunos[i];
    let nota = notas[i];

   
    if (nota >= 8) {
        destaque++;
    } else if (nota >= 6 && nota <= 7) {
        estaBom++;
    } else {
        precisaMelhorar++;
    }

    let status = nota >= 8
        ? "Destaque"
        : (nota >= 6 ? "Está bom" : "Precisa melhorar");

    console.log(`Aluno: ${nome} | Nota: ${nota} | Status: ${status}`);
}


console.log("\n=== RESUMO GERAL DA TURMA ===");
console.log(`Destaque: ${destaque} aluno(s)`);
console.log(`Está bom: ${estaBom} aluno(s)`);
console.log(`Precisa melhorar: ${precisaMelhorar} aluno(s)`);