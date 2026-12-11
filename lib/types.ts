
//The student interface is one to one with our student model
//Even though our C# writes GraduationYear, ASPNET sends camel case so graduationYear works
export interface Student{
    id: number; 
    name: string; 
    major: string; 
    graduationYear: number; 
}
//There is no ID because our DB will create one for us
export interface newStudent{
    name: string; 
    major: string; 
    graduationYear: number; 
}