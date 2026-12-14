import Api from "./Api";

export const EmployeeService = {

    getEmployees: () => {
        return Api.get("/api/employees/all");
    },

    createEmployee: (employee: any) => {
        return Api.post("/api/employees/create", employee);
    },

    getEmployeeById: (id: number) => {
        return Api.get(`/api/employees/${id}`);
    },

    updateEmployee: (id: number, employee: any) => {
        return Api.put(`/api/employees/${id}`, employee);
    },

    deleteEmployee: (id: number) => {
        return Api.delete(`/api/employees/${id}`);
    }
};