Feature: Manage my study tasks
  As a student
  I want to record and review my assignments
  So that I never miss a deadline

  Background:
    Given the CampusTask API is running

  Scenario: Add a task with only the required fields
    Given I enter the title "Read chapter 4" and due date "2030-10-01"
    When I submit the task
    Then the task is created with status "todo", priority "medium" and course "General"

  Scenario: Mark a task as done
    Given an open task exists
    When I change its status to "done"
    Then it no longer appears in the open task list

  Scenario: Review what is due next
    Given tasks are due on "2030-12-01" and "2030-09-01"
    When I open the dashboard sorted by due date
    Then the task due on "2030-09-01" is listed first

  Scenario: Spot overdue work
    Given a late open task and a late finished task exist
    When I filter tasks by overdue
    Then only the late open task is shown

  Scenario: Reject invalid input
    Given I enter the title "ab"
    When I submit the task
    Then a validation error mentioning "title" is returned
