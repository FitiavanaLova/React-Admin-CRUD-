import { useRecordContext, useUpdate } from "react-admin";
import { Button } from "@mui/material";

const QuickStatusToggle = () => {
    const record = useRecordContext();

    const [update, { isPending }] = useUpdate();

    if (!record) return null;

    const handleToggle = () => {
        update(
            "employees",
            {
                id: record.id,
                data: {
                    active: !record.active,
                },
                previousData: record,
            }
        );
    };

    return (
        <Button
            variant="contained"
            size="small"
            onClick={handleToggle}
            disabled={isPending}
            color={record.active ? "error" : "success"}
        >
            {record.active ? "Désactiver" : "Activer"}
        </Button>
    );
};

export default QuickStatusToggle;