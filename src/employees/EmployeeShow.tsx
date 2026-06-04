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

const EmployeeShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
  </TopToolbar>
);

export const EmployeeShow = () => (
  <Show actions={<EmployeeShowActions />}>
    <SimpleShowLayout>
      <TextField source="name" label="Nom" />
      <TextField source="firstName" label="Prénom" />
      <TextField source="email" label="Email" />
      <TextField source="department" label="Département" />
      <NumberField source="salary" label="Salaire" />
      <BooleanField source="active" label="Actif" />
    </SimpleShowLayout>
  </Show>
);