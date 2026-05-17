import React from 'react';
import FormInput from '../login-page/FormInput';

interface CommonRegistrationFieldsProps {
    formData: any;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isJoinView: boolean;
}

const CommonRegistrationFields: React.FC<CommonRegistrationFieldsProps> = ({
    formData,
    handleChange,
    isJoinView,
}) => {
    return (
        <>
            <FormInput
                label="Saját Csapatod Neve"
                name="teamName"
                type="text"
                value={formData.teamName}
                onChange={handleChange}
                required
            />
            <FormInput
                label={isJoinView ? 'Liga Meghívókód' : 'Új Liga Meghívókódja'}
                name="inviteCode"
                type="text"
                value={formData.inviteCode}
                onChange={handleChange}
                required
            />
        </>
    );
};

export default CommonRegistrationFields;
