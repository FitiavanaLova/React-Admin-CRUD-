import {
    Show,
    SimpleShowLayout,
    TextField,
    NumberField,
    BooleanField,
    TopToolbar,
    EditButton,
    ListButton,
} from "react-admin";

import ManagerCard from "./ManagerCard";
import InternsByManager from "./InternsByManager";
import DepartmentStats from "./DepartmentStats";

const InternShowActions = () => (
    <TopToolbar>
        <ListButton />
        <EditButton />
    </TopToolbar>
);

export const InternShow = () => (
    <Show actions={<InternShowActions />}>
        <SimpleShowLayout>

            <TextField source="id" label="ID" />
            <TextField source="name" label="Nom" />
            <TextField source="firstName" label="Prénom" />
            <TextField source="email" label="Email" />
            <TextField source="description" label="Description" />

            <TextField source="department" label="Département" />

            <BooleanField source="salary" label="Rémunéré" />

            <NumberField
                source="value"
                label="Montant"
                options={{
                    style: "currency",
                    currency: "EUR",
                }}
            />

            <BooleanField source="active" label="Actif" />

            {/* composants custom demandés */}
            <ManagerCard />
            <InternsByManager />
            <DepartmentStats />

        </SimpleShowLayout>
    </Show>
);