import { newStudent, Student } from "@/lib/types";

const baseURL = "https://callentstudentapi-a4a7gkgrf4dccqej.westus3-01.azurewebsites.net/api/student"; 

export const getStudents = async (): Promise<Student[]> => {
    const response = await fetch(baseURL); 
    if(!response.ok){
        throw new Error("Failed to get Students"); 
    }
    const data: Student[] = await response.json();
    
    return data; 

}

export const addStudent = async (newStudent: newStudent): Promise<Student> => {
    //When sending a POST we need a second argument. 
    //an Object with 3 things
    const response = await fetch(baseURL + "/create", {
        //1. method: What we want to do
        method: "POST", 
        //2. headers: Notes about the request
        headers: {
            "Content-Type": "application/json"
        },
        //3. body: The data we are sending
        //It has to be text so we do JSON.stringify
        body: JSON.stringify(newStudent) 
    });
    if(!response.ok){
        throw new Error("Student did not get added"); 
    }
    const data: Student = await response.json();
    return data; 
}