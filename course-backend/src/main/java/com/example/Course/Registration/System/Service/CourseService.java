package com.example.Course.Registration.System.Service;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.Register;
import com.example.Course.Registration.System.repository.CourseRepository;
import com.example.Course.Registration.System.repository.Registerrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    @Autowired
    CourseRepository rep;

    public List<Course> availableCourses() {
        return rep.findAll();
    }

    public void enrollCourse(String courseId, String courseName, String trainer, int durationInWeek) {
        Course course = new Course(courseId,courseName,trainer,durationInWeek);
        rep.save(course);
    }
    // FILTER - Course by ID
    public Course getCourseById(String id) {
        return rep.findById(id).orElse(null);
    }

    // UPDATE - Course
    public Course updateCourse(String id, String name, String trainer, int week) {
        Course course = rep.findById(id).orElse(null);

        if (course != null) {
            course.setCourseName(name);
            course.setTrainer(trainer);
            course.setDurationInWeek(week);

            return rep.save(course);
        }
        return null;
    }

    // DELETE - Course
    public void deleteCourse(String id) {
        rep.deleteById(id);
    }





    @Autowired
    Registerrepo regrepo;

    public List<Register> registerCourses() {
        return regrepo.findAll();
    }
    // ADD - Registration
    public Register addRegister(String name, String emailId,String courseName) {
        Register register = new Register(name, emailId, courseName);
        return regrepo.save(register);
    }

    // FILTER - Registration by ID
    public Register getRegisterById(int id) {
        return regrepo.findById(id).orElse(null);
    }

    // UPDATE - Registration
    public Register updateRegister(int id, String name, String emailId, String courseName) {
        Register register = regrepo.findById(id).orElse(null);

        if (register != null) {
            register.setName(name);
            register.setEmailId(emailId);
            register.setCourseName(courseName);

            return regrepo.save(register);
        }
        return null;
    }

    // DELETE - Registration
    public void deleteRegister(int id) {
        regrepo.deleteById(id);
    }




}
