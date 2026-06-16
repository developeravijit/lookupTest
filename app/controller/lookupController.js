const Department = require("../model/department");
const Project = require("../model/project");
const Task = require("../model/task");
const User = require("../model/user");

class lookupController {
  async createUser(req, res) {
    try {
      const data = await User.insertMany(req.body);

      return res.status(201).json({
        success: true,
        message: "Users are created successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async createDepartment(req, res) {
    try {
      const data = await Department.insertMany(req.body);

      return res.status(201).json({
        success: true,
        message: "Departments are created successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async createProject(req, res) {
    try {
      const data = await Project.insertMany(req.body);

      return res.status(201).json({
        success: true,
        message: "Projects are created successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async createTask(req, res) {
    try {
      const data = await Task.insertMany(req.body);

      return res.status(201).json({
        success: true,
        message: "Tasks are created successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup1(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
        {
          $unwind: "$department",
        },
        {
          $project: {
            _id: 1,
            name: 1,
            email: 1,
            role: 1,
            salary: 1,
            departmentName: "$department.name",
            departmentLocation: "$department.location",
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "All users and department names",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup2(req, res) {
    try {
      const data = await User.aggregate([
        {
          $group: {
            _id: "$departmentID",
            totalUsers: { $sum: 1 },
          },
        },
        {
          $lookup: {
            from: "departments",
            localField: "_id",
            foreignField: "_id",
            as: "department",
          },
        },
        {
          $unwind: "$department",
        },
        {
          $project: {
            departmentName: "$department.name",
            totalUsers: 1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Count total users in each department",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup3(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
        {
          $unwind: "$department",
        },
        {
          $group: {
            _id: "$department._id",
            departmentName: { $first: "$department.name" },
            location: { $first: "$department.location" },
            totalEmployees: { $sum: 1 },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show department name with total employee count",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup4(req, res) {
    try {
      const data = await Project.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show each project with its department details",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup5(req, res) {
    try {
      const data = await Task.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "assignedTo",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $group: {
            _id: "$assignedTo",
            userName: { $first: "$user.name" },
            email: { $first: "$user.email" },
            role: { $first: "$user.role" },
            totalTasks: { $sum: 1 },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Count total tasks assigned to each user",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup6(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
        { $unwind: "$department" },
        {
          $group: {
            _id: "$department.name",
            totalSalaryExpense: {
              $sum: "$salary",
            },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show total salary expense per department",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup7(req, res) {
    try {
      const data = await Project.aggregate([
        {
          $match: { status: "active" },
        },
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
        { $unwind: "$department" },
        {
          $project: {
            departmentName: "$department.name",
            name: 1,
            budget: 1,
            status: 1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show department-wise total active projects count",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup8(req, res) {
    try {
      const data = await Task.aggregate([
        { $match: { status: "completed" } },
        {
          $lookup: {
            from: "users",
            localField: "assignedTo",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $group: {
            _id: "$user._id",
            userName: { $first: "$user.name" },
            email: { $first: "$user.email" },
            role: { $first: "$user.role" },
            totalCompletedTasks: { $sum: 1 },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show each user with total completed tasks count",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup9(req, res) {
    try {
      const data = await Task.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "assignedTo",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $group: {
            _id: "$user._id",
            userName: { $first: "$user.name" },
            email: { $first: "$user.email" },
            role: { $first: "$user.role" },
            totalCompletedTasks: { $sum: 1 },
          },
        },
        {
          $sort: {
            totalCompletedTasks: -1,
          },
        },
        {
          $limit: 3,
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Find top 3 users with highest completed task count",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup10(req, res) {
    try {
      const data = await Task.aggregate([
        {
          $lookup: {
            from: "projects",
            localField: "projectID",
            foreignField: "_id",
            as: "project",
          },
        },
        {
          $unwind: "$project",
        },
        {
          $group: {
            _id: "$project._id",
            projectName: { $first: "$project.name" },
            totalHoursWorked: {
              $sum: "$hoursWorked",
            },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show total hours worked per project",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup11(req, res) {
    try {
      const data = await Department.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "departmentID",
            as: "users",
          },
        },
        {
          $lookup: {
            from: "projects",
            localField: "_id",
            foreignField: "departmentID",
            as: "projects",
          },
        },
        {
          $project: {
            departmentName: "$name",
            totalUsers: {
              $size: "$users",
            },
            totalProjects: {
              $size: "$projects",
            },
            totalBudget: {
              $sum: "$projects.budget",
            },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        data,
      });

      return res.status(200).json({
        success: true,
        message:
          "Show each department with total users total projects and total budget",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup12(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "tasks",
            localField: "_id",
            foreignField: "assignedTo",
            as: "task",
          },
        },

        {
          $match: { $eq: [] },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show users who have NOT been assigned any task",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup13(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
        {
          $unwind: "$department",
        },
        {
          $group: {
            _id: "$department._id",
            departmentName: { $first: "$department.name" },
            totalSalaryExpense: {
              $sum: "$salary",
            },
          },
        },
        {
          $sort: {
            totalSalaryExpense: -1,
          },
        },
        {
          $limit: 1,
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show department with highest salary expense",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup14(req, res) {
    try {
      const data = await Task.aggregate([
        {
          $group: {
            _id: "$projectID",
            totalTasks: {
              $sum: 1,
            },
            totalCompletedTasks: {
              $sum: {
                $cond: [{ $eq: ["$status", "completed"] }, 1, 0],
              },
            },
            totalHoursWorked: {
              $sum: "$hoursWorked",
            },
          },
        },
        {
          $lookup: {
            from: "projects",
            localField: "_id",
            foreignField: "_id",
            as: "project",
          },
        },
        {
          $unwind: "$project",
        },
        {
          $project: {
            _id: 0,
            projectName: "$project.name",
            totalTasks: 1,
            totalCompletedTasks: 1,
            totalHoursWorked: 1,
          },
        },
        {
          $sort: {
            totalHoursWorked: -1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message:
          "For each project show: total task, total completed tasks, total hour worked",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup15(req, res) {
    try {
      const data = await User.aggregate([
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            totalUsers: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            "_id.year": 1,
            "_id.month": 1,
          },
        },
        {
          $project: {
            _id: 0,
            year: "$_id.year",
            month: "$_id.month",
            totalUsers: 1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show monthly user registration count (group by month)",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup16(req, res) {
    try {
      const data = await Task.aggregate([
        {
          $group: {
            _id: "$assignedTo",
            totalHoursWorked: {
              $sum: "$hoursWorked",
            },
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $project: {
            userName: "$user.name",
            email: "$user.email",
            role: "$user.role",
            totalHoursWorked: 1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Show users with total hours worked across all projects",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup17(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentID",
            foreignField: "_id",
            as: "department",
          },
        },
        {
          $unwind: "$department",
        },
        {
          $group: {
            _id: "$department._id",
            departmentName: { $first: "$department.name" },
            averageSalary: { $avg: "$salary" },
          },
        },
        {
          $match: {
            averageSalary: { $gt: 50000 },
          },
        },
        {
          $sort: {
            averageSalary: -1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Find departments where average salary > 50,000",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup18(req, res) {
    try {
      const data = await Project.aggregate([
        {
          $lookup: {
            from: "tasks",
            localField: "_id",
            foreignField: "projectID",
            as: "tasks",
          },
        },
        {
          $project: {
            _id: 0,
            projectName: "$name",
            budget: 1,

            totalHoursWorked: {
              $sum: "$tasks.hoursWorked",
            },

            totalEmployeesInvolved: {
              $size: {
                $setUnion: ["$tasks.assignedTo", []],
              },
            },
          },
        },
        {
          $sort: {
            totalHoursWorked: -1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message:
          "Show project efficiency report: project name, budget, total hours worked, total employees involved",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup19(req, res) {
    try {
      const data = await Task.aggregate([
        {
          $group: {
            _id: "$assignedTo",
            projects: {
              $addToSet: "$projectID",
            },
          },
        },
        {
          $project: {
            totalProjects: {
              $size: "$projects",
            },
          },
        },
        {
          $match: {
            totalProjects: {
              $gt: 2,
            },
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $project: {
            _id: 0,
            userName: "$user.name",
            email: "$user.email",
            role: "$user.role",
            totalProjects: 1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Find users who worked on more than 2 projects",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async lookup20(req, res) {
    try {
      const data = await Department.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "departmentID",
            as: "users",
          },
        },
        {
          $lookup: {
            from: "projects",
            localField: "_id",
            foreignField: "departmentID",
            as: "projects",
          },
        },
        {
          $unwind: {
            path: "$projects",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $lookup: {
            from: "tasks",
            localField: "projects._id",
            foreignField: "projectID",
            as: "tasks",
          },
        },
        {
          $group: {
            _id: null,

            totalDepartments: {
              $addToSet: "$_id",
            },

            totalUsers: {
              $sum: {
                $size: "$users",
              },
            },

            totalActiveProjects: {
              $sum: {
                $cond: [{ $eq: ["$projects.status", "active"] }, 1, 0],
              },
            },

            totalCompletedTasks: {
              $sum: {
                $size: {
                  $filter: {
                    input: "$tasks",
                    as: "task",
                    cond: {
                      $eq: ["$$task.status", "completed"],
                    },
                  },
                },
              },
            },

            totalSalaryExpense: {
              $sum: {
                $sum: "$users.salary",
              },
            },
          },
        },
        {
          $project: {
            totalUsers: 1,
            totalDepartments: {
              $size: "$totalDepartments",
            },
            totalActiveProjects: 1,
            totalCompletedTasks: 1,
            totalSalaryExpense: 1,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message:
          "Create Admin Dashboard Aggregation: total users, total department, total active projects, total completed tasks, total salary expenses",
        data: {
          totalCoutn: data.length,
          data,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new lookupController();
