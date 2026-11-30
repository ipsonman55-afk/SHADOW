require("dotenv").config();
const openAI=require("openai");
const client= new openAI({
    apikey:process.env.OPENAI_API_KEY
});
async function verifier() {
    try{
        const liste=await
        client.models.list();
        const ids=liste.data.map(modele => modele.id);
        console.log("Modèles accesibles:");
        console.log("\n gpt-6.2-astra est-il présent ?",ids.includes("gpt-(6.2-astra"));
    } catch(erreur){
        console.error("Erreur :" ,erreur.message);
        }
    }
    verifier();
