import { model } from "mongoose"
import { Schema } from "mongoose"
const esquema1 =new Schema ({
    name=string,
    apepat=string,
    edad=Number,
    materia=string,
    calificacion=Number

})

export const tabla1 = new model("tabla alumnos reprobados",esquema1)
