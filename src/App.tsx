import { Admin, Resource } from "react-admin";
import { dataProvider } from "./dataProvider";

import { EmployeeList } from "./employees/employees";
import { EmployeeCreate } from "./employees/EmployeeCreate";
import { EmployeeEdit } from "./employees/EmployeeEdit";
import { EmployeeShow } from "./employees/EmployeeShow";

import { InternList } from "./interns/interns";
import { InternCreate } from "./interns/internCreated";
import { InternEdit } from "./interns/internsEdit";
import { InternShow } from "./interns/internsShow";
import Dashboard from "./Dashboard";

export const App = () => (
    <Admin dataProvider={dataProvider}
     dashboard={Dashboard}>
        <Resource
            name="employees"
            list={EmployeeList}
            create={EmployeeCreate}
            edit={EmployeeEdit}
            show={EmployeeShow}
        />

        <Resource
            name="interns"
            list={InternList}
            create={InternCreate}
            edit={InternEdit}
            show={InternShow}
        />
    </Admin>
);