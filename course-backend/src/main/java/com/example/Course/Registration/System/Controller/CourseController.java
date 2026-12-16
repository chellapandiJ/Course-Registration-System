package com.example.Course.Registration.System.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.example.Course.Registration.System.Service.CourseService;
import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.Register;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class CourseController {
    @Autowired
    CourseService cservice;
    @GetMapping("Courses")
    public List<Course> availableCourses(){
        return  cservice.availableCourses();
    }

  @PostMapping("Courses")
  public String enrollCourse(@RequestParam("cId")String courseId,@RequestParam("name")String courseName,@RequestParam("trainer")String trainer,@RequestParam("week")int duration_in_week){
        cservice.enrollCourse(courseId,courseName,trainer,duration_in_week);
        return "congratulations ! sucessfully enrolled";
  }
    // FILTER course by ID
    @GetMapping("/Courses/{id}")
    public Course getCourse(@PathVariable String id) {
        return cservice.getCourseById(id);
    }

    // UPDATE course
    @PutMapping("/Courses/{id}")
    public Course updateCourse(
            @PathVariable String id,
            @RequestParam String name,
            @RequestParam String trainer,
            @RequestParam int week) {

        return cservice.updateCourse(id, name, trainer, week);
    }

    // DELETE course
    @DeleteMapping("/Courses/{id}")
    public String deleteCourse(@PathVariable String id) {
        cservice.deleteCourse(id);
        return "Course deleted successfully";
    }


    @GetMapping("Register")
    public List<Register> registerCourses(){
        return  cservice.registerCourses();
    }

    // ADD registration
    @PostMapping("/Register")
    public Register addRegister(
            @RequestParam String name,
            @RequestParam String emailId,
            @RequestParam String courseName) {

        return cservice.addRegister(name, emailId, courseName);
    }

    // FILTER registration by ID
    @GetMapping("/Register/{id}")
    public Register getRegister(@PathVariable int id) {
        return cservice.getRegisterById(id);
    }

    // UPDATE registration
    @PutMapping("/Register/{id}")
    public Register updateRegister(
            @PathVariable int id,
            @RequestParam String name,
            @RequestParam String emailId,
            @RequestParam String courseName) {

        return cservice.updateRegister(id, name, emailId, courseName);
    }

    // DELETE registration
    @DeleteMapping("/Register/{id}")
    public String deleteRegister(@PathVariable int id) {
        cservice.deleteRegister(id);
        return "Registration deleted successfully";
    }

}
