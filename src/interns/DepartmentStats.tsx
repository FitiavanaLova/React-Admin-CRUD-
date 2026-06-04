import {
    useRecordContext,
    useGetList,
} from "react-admin";

import { Card, CardContent, Typography } from "@mui/material";

const DepartmentStats = () => {
    const record = useRecordContext();

    const department = record?.department;

    const {
        total,
        isPending,
        error,
    } = useGetList(
        "employees",
        {
            filter: {
                department: department,
                active: true,
            },
            pagination: { page: 1, perPage: 1 },
        },
        {
            enabled: !!department,
        }
    );

    if (!department) return null;

    if (isPending) {
        return (
            <Card>
                <CardContent>
                    <Typography>Chargement stats département...</Typography>
                </CardContent>
            </Card>
        );
    }

    if (error) {
        return (
            <Card>
                <CardContent>
                    <Typography color="error">
                        Erreur de chargement
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">
                    Statistiques département
                </Typography>

                <Typography>
                    Employés actifs dans "{department}" :{" "}
                    {total || 0}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default DepartmentStats;