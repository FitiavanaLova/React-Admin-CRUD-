import {
    Create,
    SimpleForm,
    TextInput,
    NumberInput,
    BooleanInput,
    ReferenceInput,
    SelectInput,
    required,
    minValue,
    email,
} from "react-admin";
import { useWatch } from "react-hook-form";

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

export const InternCreate = () => (
    <Create redirect="list">
        <SimpleForm>
            <TextInput
                source="firstName"
                label="Prénom"
                validate={required()}
            />

            <TextInput
                source="name"
                label="Nom"
                validate={required()}
            />

            <TextInput
                source="email"
                label="Email"
                validate={[
                    required(),
                    email(),
                ]}
            />

            <TextInput
                source="description"
                label="Description"
                validate={required()}
            />

            <TextInput
                source="duration"
                label="Durée"
                validate={required()}
            />

            <ReferenceInput
                source="mentorId"
                reference="employees"
                label="Manager"
            >
                <SelectInput optionText="name" />
            </ReferenceInput>

            <BooleanInput
                source="salary"
                label="Rémunéré"
                defaultValue={false}
            />

            <RemunerationInput />

            <BooleanInput
                source="active"
                label="Actif"
                defaultValue={true}
            />
        </SimpleForm>
    </Create>
);