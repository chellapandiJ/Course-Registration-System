
package com.example.Course.Registration.System.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Course {

    @Id
    private String courseId;

    private String courseName;
    private String trainer;
    private int durationInWeek;

    public Course() {
    }

    public Course(String courseId, String courseName,
                  String trainer, int durationInWeek) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.trainer = trainer;
        this.durationInWeek = durationInWeek;
    }

    // Setters
    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public void setTrainer(String trainer) {
        this.trainer = trainer;
    }

    public void setDurationInWeek(int durationInWeek) {
        this.durationInWeek = durationInWeek;
    }

    // Getters
    public String getCourseId() {
        return courseId;
    }

    public String getCourseName() {
        return courseName;
    }

    public String getTrainer() {
        return trainer;
    }

    public int getDurationInWeek() {
        return durationInWeek;
    }
}
