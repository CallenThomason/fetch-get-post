"use client";
import { addStudent, getStudents } from "@/dataservices/dataservices";
import { newStudent, Student } from "@/lib/types";
import { SubmitEvent, useEffect, useState } from "react";


export default function Home() {

  //We have a variable and a setter function to alter that variable
  //<Students[]> tells TS what will go in eventually
  //aka our students
  const [students, setStudents] = useState<Student[]>([]);

  //Message for the user. Loading, error, or nothing
  const [message, setMessage] = useState<string>("Loading Students");
  const [name, setName] = useState<string>("");
  const [major, setMajor] = useState<string>("");
  const [graduationYear, setGraduationYear] = useState<string>("");

  const loadStudents = async (): Promise<void> => {
    try {
      // We're asking our services for our student list
      // Then we will save it to our state
      const data = await getStudents();
      setStudents(data);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Could not load the students, check the console")
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const student: newStudent = {
      name: name,
      major: major,
      graduationYear: Number(graduationYear)
    }
    try {
      //ask the student services to POST IT. We get back saved student, with its Id
      const savedStudent = await addStudent(student);
      console.log(savedStudent);

      //Get the list again, so the new student shows up
      await loadStudents();
    } catch (error) {
      console.error("Couldn't save the student. Check the console")
      setMessage("Could not save the student. He's with Jacoozi now <3")
    }
  }

  return (
    <main className="mx-auto w-full max-w-2xl p-8">

      <h1 className="text-2xl font-bold">Students</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex flex-wrap gap-2">
        {/* Name input that captures our name */}
        <input type="text"
          placeholder="Name"
          value={name }
          onChange={(event) => setName(event.target.value) }
          required
          className="rounded border border-gray-300 px-3 py-2"
        />
         {/* Major input that captures our major */}
        <input type="text"
          placeholder="Major"
          value={ major}
          onChange={(event) => setMajor(event.target.value) }
          required
          className="rounded border border-gray-300 px-3 py-2"
        />
         {/* graduationYear input that captures our grad year */}
        <input type="number"
          placeholder="Grad Year"
          value={ graduationYear}
          onChange={(event) => setGraduationYear(event.target.value) }
          required
          className="rounded border border-gray-300 px-3 py-2"
        />
        <button type="submit" className="rounded bg-blue-600 px-3 py-2 text-white">
          Save Student
        </button>
      </form>


      {/* We are going to need a form that will run our helped function handleSubmit */}

      {/* Show ONLY when their is a message */}
      {message !== "" && <p>{message}</p>}

      <p>Students in DataBase: {students.length}</p>

      {/* One <li> for each student. THe Id from the Database makes a good key*/}
      <ul>
        {
          students.map((student) => (
            <li key={student.id} className="flex justify-between border-t border-gray-200 p-y">
              <strong>{student.name}</strong>
              <span>{student.major}, class of {student.graduationYear}</span>
            </li>
          ))
        }
      </ul>
    </main>
  );
}
