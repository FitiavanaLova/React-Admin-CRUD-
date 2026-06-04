import {
    List,
    Datagrid,
    TextField,
    NumberField,
    BooleanField,
    EditButton,
    DeleteButton,
    SelectInput,
} from "react-admin";

import QuickStatusToggle from "./QuickStatusToggle";

const employeeFilters = [
    <SelectInput
        source="department"
        choices={[
            { id: "Informatique", name: "Informatique" },
            { id: "Marketing", name: "Marketing" },
            { id: "RH", name: "RH" },
            { id: "Finance", name: "Finance" },
        ]}
    />,
];

export const EmployeeList = () => (
    <List filters={employeeFilters}>
        <Datagrid rowClick="edit">

            <TextField source="id" />
            <TextField source="name" label="Nom" />
            <TextField source="firstName" label="Prénom" />
            <TextField source="email" />

            <TextField source="department" label="Département" />

            <NumberField
                source="salary"
                label="Salaire"
                options={{ style: "currency", currency: "EUR" }}
            />

            <BooleanField source="active" label="Actif" />

            {/* 🔥 bouton toggle demandé */}
            <QuickStatusToggle />

            <EditButton />
            <DeleteButton />

        </Datagrid>
    </List>
);