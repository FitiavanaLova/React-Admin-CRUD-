import { useState } from "react";
import {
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
    TextField,
    MenuItem,
    Alert,
} from "@mui/material";

const QuickAddInternDialog = ({ open, onClose }: any) => {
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

    const handleSubmit = () => {
        setError(null);

        create(
            "interns",
            {
                data: form,
            },
            {
                onSuccess: () => {
                    notify("Stagiaire créé avec succès", { type: "success" });
                    refresh(); // 🔥 recharge la liste
                    onClose(); // ferme la modale
                },
                onError: (err: any) => {
                    setError("Erreur lors de la création");
                },
            }
        );
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth>
            <DialogTitle>Ajouter stagiaire rapide</DialogTitle>

            <DialogContent>

                {error && (
                    <Alert severity="error" style={{ marginBottom: 10 }}>
                        {error}
                    </Alert>
                )}

                <TextField
                    fullWidth
                    margin="dense"
                    label="Prénom"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                />

                <TextField
                    fullWidth
                    margin="dense"
                    label="Nom"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                />

                <TextField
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
                </TextField>

            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Annuler</Button>

                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={isPending}
                >
                    Créer
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default QuickAddInternDialog;