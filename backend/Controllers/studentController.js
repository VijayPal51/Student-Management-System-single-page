const Student = require("../models/Student");


// CREATE STUDENT
const createStudent = async (req, res) => {

    try {

        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.status(201).json(savedStudent);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET ALL STUDENTS
const getStudents = async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET SINGLE STUDENT
const getStudentById = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        res.status(200).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// UPDATE STUDENT
const updateStudent = async (req, res) => {

    try {

        const updatedStudent =
            await Student.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.status(200).json(updatedStudent);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// DELETE STUDENT
const deleteStudent = async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};