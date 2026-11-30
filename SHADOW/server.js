require("dotenv").config();
const express=
require("express");
const OpenAI=
require("openai");
const app= express();
app.use(express.json ());
app.use(express.static(__dirname));
const apikey=process.env.OpenAI_API_KEY;
const openai= apikey? new OpenAI({apikey:apikey}):null;
app.post("/api/question",async(req, res)=>{
    try{
        const question=req.body.question;
        if(! question||typeof question!=="string"){
            return
            res.status(400).json({erreur:"ECRIS UNE QUESTION."});
       }
       if (!openai){
        return res.status(503).json({
         erreur:"La clé API n'est pas configurée sur le server."
        });
        }
        const  reponse= await
        openai.reponses.create({
            model:
            "gpt-6.2-astra",
            instructions:"tu es EDUSCHOOL AI, un assistant scolaire qui explique les cours simplemen.",
            input:question
        });
    res.json({
        reponse:
        reponse.output_text});
        } catch (error){
     console.error(error.message);
        res.status(500).json({
            erreur:"impossible de repondre pour le moment."
        });
    }
     });
     app.get("/api/test",(req,res)=>{
        res.json({
            success:true,
            message:"EDUSHOOL fonctionne correctemnt ! "
        });
     });
     app.listen(3000,()=>{
     console.log("EDUSCHOOL AI est prêt !");
     });
    


