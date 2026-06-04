import {
    Edit,
    SimpleForm,
    TextInput,
    NumberInput,
    BooleanInput,
    ReferenceInput,
    SelectInput,
    required,
    minValue,
    email,
    useRecordContext,
} from "react-admin";
import { useWatch } from "react-hook-form";

const InternTitle = () => {
    const record = useRecordContext();

    return record
        ? `Modifier : ${record.firstName} ${record.name}`
        : "";
};

const RemunerationInput = () => {
    const isRemunerate = useWatch({
        name: "salary",
        defaultValue: false,
    });

    if (!isRemunerate) return null;

    return (
        <NumberInput
            source="value"
            label="Rémunération"
            validate={[
                required(),
                minValue(1500),
            ]}
        />
    );
};

export const InternEdit = () => (
    <Edit title={<InternTitle />}>
        <SimpleForm>
            <TextInput
                source="firstName"
                validate={required()}
            />

            <TextInput
                source="name"
                validate={required()}
            />

            <TextInput
                source="email"
                validate={[
                    required(),
                    email(),
                ]}
            />

            <TextInput
                source="description"
                validate={required()}
            />

            <TextInput
                source="duration"
                validate={required()}
            />

            <ReferenceInput
                source="mentorId"
                reference="employees"
            >
                <SelectInput optionText="name" />
            </ReferenceInput>

            <BooleanInput source="salary" />

            <RemunerationInput />

            <BooleanInput source="active" />
        </SimpleForm>
    </Edit>
);