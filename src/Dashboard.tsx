import { useGetList } from "react-admin";
import {
    Card,
    CardContent,
    Typography,
    Grid,
} from "@mui/material";

type StatCardProps = {
    title: string;
    value: number;
};

const StatCard = ({ title, value }: StatCardProps) => (
    <Card>
        <CardContent>
            <Typography variant="h6" gutterBottom>
                {title}
            </Typography>

            <Typography variant="h3">
                {value}
            </Typography>
        </CardContent>
    </Card>
);

const Dashboard = () => {
    const { total: totalEmployees = 0 } = useGetList("employees", {
        pagination: { page: 1, perPage: 1 },
    });

    const { total: activeEmployees = 0 } = useGetList("employees", {
        filter: { active: true },
        pagination: { page: 1, perPage: 1 },
    });

    const { total: totalInterns = 0 } = useGetList("interns", {
        pagination: { page: 1, perPage: 1 },
    });

    const { total: paidInterns = 0 } = useGetList("interns", {
        filter: { isRemunerate: true },
        pagination: { page: 1, perPage: 1 },
    });

    return (
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard
                    title="Total employés"
                    value={totalEmployees}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard
                    title="Employés actifs"
                    value={activeEmployees}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard
                    title="Total stagiaires"
                    value={totalInterns}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard
                    title="Stagiaires rémunérés"
                    value={paidInterns}
                />
            </Grid>
        </Grid>
    );
};

export default Dashboard;