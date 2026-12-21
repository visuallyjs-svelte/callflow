import { ObjectData } from "@visuallyjs/browser-ui"

export type CallFlowVariable = {name:string, value:string, id:string}

export type CallFlowCondition = {id:string, value:string}

export type CallFlowNodeCategory = "call" | "audio" | "api" | "logic" | "recording" | "end"

export type CallFlowNodeTypeDef = {
    type:string,
    label:string,
    category:CallFlowNodeCategory,
    categoryLabel:string,
    badge?:string,
    subtitle?:string,
    payload?:ObjectData
}

