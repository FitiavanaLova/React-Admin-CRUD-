import {
    useRecordContext,
    useGetList,
    Labeled,
    Link,
} from "react-admin";

import { Card, CardContent, Typography } from "@mui/material";

const InternsByManager = () => {
    const record = useRecordContext();

    const managerId = record?.id;

    const {
        data,
        total,
        isPending,
        error,
    } = useGetList(
        "interns",
        {
            filter: { mentorId: managerId },
            pagination: { page: 1, perPage: 100 },
            sort: { field: "name", order: "ASC" },
        },
        {
            enabled: !!managerId,
        }
    );

    if (!managerId) return null;

    if (isPending) {
        return (
            <Card>
                <CardContent>
                    <Typography>Chargement des stagiaires...</Typography>
                </CardContent>
            </Card>
        );
    }

    if (error) {
        return (
            <Card>
                <CardContent>
                    <Typography color="error">
                        Erreur de chargement des stagiaires
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">
                    Stagiaires encadrés ({total || 0})
                </Typography>

                {!data || data.length === 0 ? (
                    <Typography>Aucun stagiaire</Typography>
                ) : (
                    data.map((intern: any) => (
                        <div key={intern.id} style={{ marginTop: 8 }}>
                            <Typography>
                                {intern.firstName} {intern.name}
                            </Typography>

                            <Link to={`/interns/${intern.id}/show`}>
                                Voir détail
                            </Link>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
};

export default InternsByManager;