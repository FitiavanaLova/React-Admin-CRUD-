import { useRecordContext, useGetOne, Labeled } from "react-admin";
import { Card, CardContent, Typography, Link } from "@mui/material";

const ManagerCard = () => {
    const record = useRecordContext();

    const mentorId = record?.mentorId;

    const {
        data,
        isPending,
        error,
    } = useGetOne(
        "employees",
        { id: mentorId },
        { enabled: !!mentorId }
    );

    if (!mentorId) return null;

    if (isPending) {
        return (
            <Card>
                <CardContent>
                    <Typography>Chargement du manager...</Typography>
                </CardContent>
            </Card>
        );
    }

    if (error || !data) {
        return (
            <Card>
                <CardContent>
                    <Typography color="error">
                        Erreur lors du chargement du manager
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent>
                <Labeled label="Manager">
                    <Typography variant="h6">
                        {data.firstName} {data.name}
                    </Typography>
                </Labeled>

                <Typography>Département: {data.department}</Typography>

                <Typography>
                    Email:{" "}
                    <Link href={`mailto:${data.email}`}>
                        {data.email}
                    </Link>
                </Typography>

                <Typography>
                    Statut: {data.active ? "Actif" : "Inactif"}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default ManagerCard;