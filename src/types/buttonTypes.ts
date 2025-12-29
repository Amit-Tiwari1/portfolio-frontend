import type { ReactNode } from "react"

export default interface IButtonProps {
    label?:string
    size?:"sm" | "md" | "lg" | "xl"
    icon?:ReactNode
    iconSide?:"left" | "right"
    loading?:boolean
    onClick?:()=>void
    disabled?:boolean
    variant?: "primary" | "danger" | "success" | "secondary" | "ghost" | "submit" | "warning";
}
