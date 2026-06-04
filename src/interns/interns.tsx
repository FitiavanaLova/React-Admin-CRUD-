import { useState } from "react";

import {
    List,
    Datagrid,
    TextField,
    NumberField,
    BooleanField,
    ReferenceField,
    EmailField,
    EditButton,
    DeleteButton,
    SelectInput,
    FunctionField,
    useCreate,
    useNotify,
    useRefresh,
    useGetList,
} from "react-admin";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField as MuiTextField,
    MenuItem,
    Alert,
} from "@mui/material";

const internFilters = [
    <SelectInput
        source="department"
        label="Département"
        choices={[
            { id: "Marketing", name: "Marketing" },
            { id: "RH", name: "RH" },
            { id: "Finance", name: "Finance" },
        ]}
    />,
    <SelectInput
        source="salary"
        label="Rémunéré"
        choices={[
            { id: true, name: "Oui" },
            { id: false, name: "Non" },
        ]}
    />,
];

export const InternList = () => {
    const [open, setOpen] = useState(false);

    const [create, { isPending }] = useCreate();
    const notify = useNotify();
    const refresh = useRefresh();

    const [error, setError] = useState<string | null>(null);

    const [form, setForm] = useState({
        firstName: "",
        name: "",
        mentorId: "",
    });

    const { data: employees } = useGetList("employees", {
        pagination: { page: 1, perPage: 100 },
        sort: { field: "name", order: "ASC" },
    });

    const handleChange = (e: any) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleCreate = () => {
        setError(null);

        create(
            "interns",
            { data: form },
            {
                onSuccess: () => {
                    notify("Stagiaire créé", { type: "success" });
                    refresh();
                    setOpen(false);
                    setForm({ firstName: "", name: "", mentorId: "" });
                },
                onError: () => {
                    setError("Erreur lors de la création");
                },
            }
        );
    };

    return (
        <>
            <Button
                variant="contained"
                onClick={() => setOpen(true)}
                style={{ marginBottom: 10 }}
            >
                Ajouter stagiaire rapide
            </Button>

            <List filters={internFilters}>
                <Datagrid rowClick="show">

                    <TextField source="firstName" label="Prénom" />
                    <TextField source="name" label="Nom" />

                    <EmailField source="email" />

                    <TextField source="description" label="Description" />
                    <TextField source="duration" label="Durée" />

                    <ReferenceField source="mentorId" reference="employees" label="Département">
                        <TextField source="department" />
                    </ReferenceField>

                    <ReferenceField source="mentorId" reference="employees" label="Manager">
                        <FunctionField
                            render={(record) =>
                                `${record.firstName} ${record.name}`
                            }
                        />
                    </ReferenceField>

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

                    <EditButton />
                    <DeleteButton />
                </Datagrid>
            </List>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
                <DialogTitle>Ajouter stagiaire rapide</DialogTitle>

                <DialogContent>

                    {error && <Alert severity="error">{error}</Alert>}

                    <MuiTextField
                        fullWidth
                        margin="dense"
                        label="Prénom"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                    />

                    <MuiTextField
                        fullWidth
                        margin="dense"
                        label="Nom"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <MuiTextField
                        select
                        fullWidth
                        margin="dense"
                        label="Manager"
                        name="mentorId"
                        value={form.mentorId}
                        onChange={handleChange}
                    >
                        {employees?.map((emp: any) => (
                            <MenuItem key={emp.id} value={emp.id}>
                                {emp.firstName} {emp.name}
                            </MenuItem>
                        ))}
                    </MuiTextField>

                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)}>
                        Annuler
                    </Button>

                    <Button
                        onClick={handleCreate}
                        variant="contained"
                        disabled={isPending}
                    >
                        Créer
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};