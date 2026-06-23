import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Components/ui/dialog";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card"

const Employees = () => {
  const [empData, setEmpData] = useState({});

let handleChange = (event) => {
    let { name, value } = event.target;

    setEmpData((empData) => ({
      ...empData,
      [name]: value,
    }));
  };

let handleClick = ()=>{
   console.log(empData);
}

 

  return (
    <div>
      <Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
    <CardAction>  <Dialog>
        <div className="text-end">
        <DialogTrigger className="h-10 px-4 text-white bg-blue-600 rounded-2xl">
          Add Employee
        </DialogTrigger>
        </div>

        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Employee Form</DialogTitle>

            <DialogDescription>
              <div>
                <label className="font-bold text-black">Emp Id</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empId"
                  value={empData.empId}
                  onChange={handleChange}
                  placeholder="Enter Employee ID"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Name</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empName"
                  value={empData.empName}
                  onChange={handleChange}
                  placeholder="Enter Employee Name"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Email</label>
              </div>

              <div className="mb-5">
                <input
                  type="email"
                  name="empEmail"
                  value={empData.empEmail}
                  onChange={handleChange}
                  placeholder="Enter Employee Email"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp DOB</label>
              </div>

              <div className="mb-5">
                <input
                  type="date"
                  name="empDob"
                  value={empData.empDob}
                  onChange={handleChange}
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Phone</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empPhone"
                  value={empData.empPhone}
                  onChange={handleChange}
                  placeholder="Enter Employee Phone"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Address</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empAddress"
                  value={empData.empAddress}
                  onChange={handleChange}
                  placeholder="Enter Employee Address"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Joining Date</label>
              </div>

              <div className="mb-5">
                <input
                  type="date"
                  name="empJoiningDate"
                  value={empData.empJoiningDate}
                  onChange={handleChange}
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Department</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empDepartment"
                  value={empData.empDepartment}
                  onChange={handleChange}
                  placeholder="Enter Employee Department"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Designation</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empDesignation"
                  value={empData.empDesignation}
                  onChange={handleChange}
                  placeholder="Enter Employee Designation"
                  className="w-full h-8 border-2 p-2 rounded"
                />
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="px-4 py-2 bg-red-700 rounded-md text-white hover:bg-red-500"
                >
                  Close
                </button>

                <button
                  type="button"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={handleClick}
                >
                  Submit
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog></CardAction>
  </CardHeader>


  <CardContent>
    <p>Card Content</p>
    
  <table class="w-full table-fixed">
  <thead>
   <tr className="bg-gray-100">
      <th className="border border-gray-300 p-2">Emp ID</th>
      <th className="border border-gray-300 p-2">Emp Name</th>
      <th className="border border-gray-300 p-2">Email</th>
      <th className="border border-gray-300 p-2">DOB</th>
      <th className="border border-gray-300 p-2">Phone</th>
      <th className="border border-gray-300 p-2">Address</th>
      <th className="border border-gray-300 p-2">Joining Date</th>
      <th className="border border-gray-300 p-2">Department</th>
      <th className="border border-gray-300 p-2">Designation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="border border-gray-300 p-2">
        {empData.empId}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empName}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empEmail}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empDob}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empPhone}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empAddress}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empJoiningDate}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empDepartment}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empDesignation}
      </td>
    </tr>
  </tbody>
</table>
    
  </CardContent>
  
</Card>
 
    </div>
  );
};

export default Employees;