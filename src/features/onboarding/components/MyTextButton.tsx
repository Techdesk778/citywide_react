import React from "react";
import { TouchableOpacity } from "react-native";
import { styles } from "@/styles";
import AppText from "@/components/app-text";
import { myTextButtonStyles } from "../styles/MyTextButton.styles";

interface MyTextButtonProps {
    tittle: string,
    onPress?: () => void
}

export default function MyTextButton({tittle, onPress}: MyTextButtonProps):React.JSX.Element{
    return(
        <TouchableOpacity onPress={onPress} style={myTextButtonStyles.button}>
            <AppText style={styles.textButtonNew}>{tittle}</AppText>
        </TouchableOpacity>
    )
}