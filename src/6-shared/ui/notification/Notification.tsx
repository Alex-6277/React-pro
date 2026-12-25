import type { ComponentPropsWithoutRef } from "react";
import { InfoIcon } from "./InfoIcon";
import { SuccessIcon } from "./SuccessIcon";
import { WarningIcon } from "./WarningIcon";
import { ErrorIcon } from "./ErrorIcon";
import css from "./Notification.module.css";

type Props = {
    type: "info" | "success" | "warning" | "error";
} & ComponentPropsWithoutRef<"div">

export function Notification({ type, children }: Props) {

    return (
        <div className={css.notification} data-type={type}>
            <div className={css.notificationBkg} data-type={type}/>
            {type === "info" && <InfoIcon/>}
            {type === "success" && <SuccessIcon/>}
            {type === "warning" && <WarningIcon/>}
            {type === "error" && <ErrorIcon/>}
            {children}
        </div>
    )
}