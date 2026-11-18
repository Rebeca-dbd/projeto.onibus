import {Request, Response} from "express";
import { AuthService } from "../service/AuthService";

const authService = new AuthService();
export class AuthController {
    async login (req:Request, res:Response){
        try{
            const {email, senha} = req.body;
            const result = await authService.login(email, senha);
            return res.json(result);
        } catch (err:any){
            return res.status(err.status).json({message:err.message || "Erro interno"})
        }
    }
    
}
