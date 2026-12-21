import {
  TYPE_ANSWER_CALL,
  TYPE_CALL_FORWARD,
  TYPE_CONDITIONS,
  TYPE_HANDLE_CALL,
  TYPE_HANGUP_CALL,
  TYPE_KEYPAD_ENTRY,
  TYPE_PLAY_AUDIO,
  TYPE_REQUEST,
  TYPE_SET_VARIABLES,
  TYPE_START_RECORDING,
  TYPE_STOP_RECORDING,
  TYPE_VOICEMAIL_RECORDING
} from "./constants"
import {CallFlowNodeCategory, CallFlowNodeTypeDef} from "./definitions"

/**
 * Definitions of available node types, with category metadata and optional
 * default payload.
 */
export const NODE_TYPES:Array<CallFlowNodeTypeDef> = [
  {
    type:TYPE_HANDLE_CALL,
    label:"Handle Call",
    category:"call",
    categoryLabel:"Telephony · Trigger",
    subtitle:"Inbound call entry"
  },
  {
    type:TYPE_ANSWER_CALL,
    label:"Answer Call",
    category:"call",
    categoryLabel:"Telephony · Action",
    subtitle:"Connect line"
  },
  {
    type:TYPE_CALL_FORWARD,
    label:"Forward to Phone",
    category:"call",
    categoryLabel:"Telephony · Transfer",
    payload:{
      number:"222-2222"
    }
  },
  {
    type:TYPE_HANGUP_CALL,
    label:"Hangup Call",
    category:"end",
    categoryLabel:"Telephony · End",
    subtitle:"Disconnect call"
  },
  {
    type:TYPE_PLAY_AUDIO,
    label:"Play Audio",
    category:"audio",
    categoryLabel:"Audio · TTS",
    badge:"TTS",
    payload:{
      text:"Play this text to speech"
    }
  },
  {
    type:TYPE_KEYPAD_ENTRY,
    label:"Keypad Entry",
    category:"audio",
    categoryLabel:"Audio · DTMF",
    badge:"DTMF"
  },
  {
    type:TYPE_REQUEST,
    label:"Request",
    category:"api",
    categoryLabel:"Integration · HTTP",
    badge:"HTTP",
    payload:{
      url:"https://google.com"
    }
  },
  {
    type:TYPE_SET_VARIABLES,
    label:"Set Variables",
    category:"logic",
    categoryLabel:"Logic · Data",
    payload:{
      variables:[]
    }
  },
  {
    type:TYPE_CONDITIONS,
    label:"Conditions",
    category:"logic",
    categoryLabel:"Logic · Branching",
    payload:{
      conditions:[
        { value:"Else", id:"else", "order":10000}
      ]
    }
  },
  {
    type:TYPE_START_RECORDING,
    label:"Start Recording",
    category:"recording",
    categoryLabel:"Recording · Media",
    subtitle:"Begin capture"
  },
  {
    type:TYPE_STOP_RECORDING,
    label:"Stop Recording",
    category:"recording",
    categoryLabel:"Recording · Media",
    subtitle:"End capture"
  },
  {
    type:TYPE_VOICEMAIL_RECORDING,
    label:"Voicemail",
    category:"recording",
    categoryLabel:"Recording · Voicemail",
    subtitle:"Record message"
  }
]

export function getNodeTypeDef(type:string):CallFlowNodeTypeDef | undefined {
  return NODE_TYPES.find(t => t.type === type)
}

export function getNodeLabel(type:string):string {
  return getNodeTypeDef(type)?.label || "Unknown"
}

export function getNodeCategory(type:string):CallFlowNodeCategory {
  return getNodeTypeDef(type)?.category || "call"
}
