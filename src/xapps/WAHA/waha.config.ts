// waha.config.ts
// -----------------------------------------------------------------------------
// AUTO-GENERATED CONFIGURATION FILE.
// DO NOT modify the sections labeled "AUTO-GENERATED".
//
// Copyright (c) 2025 Smackcoders. All rights reserved.
// This file is subject to the Smackcoders Proprietary License.
// Unauthorized copying or distribution is strictly prohibited.

import { wahaController } from "./waha.controller";

// --------------------------------------------------------
export const XappName = "Waha";
export const modules = [
  {
    "module": "session",
    "actions": [
      "getmany",
      "getinformation",
      "delete",
      "create",
      "update",
      "start",
      "stop",
      "logout"
      , "restart"
    ],
    "triggers": []
  },
  {
    "module": "autu",
    "actions": [
      "getqr",
      "resquestcode"
    ],
    "triggers": []
  },
  {
    "module": "profile",
    "actions": [
      "createname",
      "get",
      "status"
    ],
    "triggers": []
  },
  {
    "module": "screenshot",
    "actions": [
      "get"
    ],
    "triggers": []
  },
  {
    "module": "chatting",
    "actions": [
      "sendtext",
      "sendseen",
      "starttyping",
      "stoptyping",
      "updatereaction",
      "updatestar",
      "sendlocation"
    ],
    "triggers": []
  },
  {
    "module": "channels",
    "actions": [
      "getmany",
      "get",
      "statustext",
    ],
    "triggers": []
  },
  {
    "module": "chats",
    "actions": [
      "getmany",
      "getchatoverview",
      "getchatlimitoverview",
      "delete",
      "getchatpicture",
      "getmanychatmessage",
      "getchatmessage",
      "deletemessage",
      "editmessage",
      "pinmessage",
      "unpinmessage",
      "chatarchive",
      "chatunarchive",
      "chatunread",
      "clearallmessage",
      "readunreadmessage"
    ],
    "triggers": []
  },
  {
    "module": "contacts",
    "actions": [
      "getmany",
      "get",
      "getcontactscheckexit",
      "getcontactabout",
      "getcontactprofilepicture",
      "block",
      "unblock",
      "getmanycontactlids",
      "getcontactlids",
      "getlidbyphno",
      "getcontactnumbercount"
    ],
    "triggers": []
  },
  {
    "module": "groups",
    "actions": [
      "getmany",
      "get",
      "create",
      "delete",
      "update",
      "createguildfromguildtemplate",
      "syncguildtemplate"
    ],
    "triggers": []
  },
  {
    "module": "quild",
    "actions": [
      "create",
      "get",
      "leave",
      "delete",
      "getgrouppicture",
      "updategroupdescription",
      "updategroupsubject",
      "updategroupsetting",
      "getgroupsetting",
      "getgroupinvitecode",
      "generatenewgroupinvitecode",
      "getgroupparticipants",
      "addgroupparticipants",
      "removegroupparticipants",
      "promotegroupadminparticipants",
      "demotegroupadminparticipants",
      "getjoininfo",
      "join",
      "getgroupcount",
      "refreshgroup",
      ],
    "triggers": []
  },
  {
    "module": "presence",
    "actions": [
      "get",
      "subcrivepresence"
    ],
    "triggers": []
  },
  {
    "module": "observability",
    "actions": [
      "environment",
      "version",
      "status",
      "ping",
       ],
    "triggers": []
  }
];

export default {
  XappName,
  modules,
};


//  SESSION MODULES

export const getmanySessionFields = [
  {
    displayName: "All",
    name: "all",
    type: "boolean",
    required: false,
    description: "Return all sessions, including those that are in the STOPPED state.",
    default: false,
    options: [],
    item: []
  }
]

// Channels modules

export const getmanyChannelsFields = [
  {
    displayName: "Role",
    name: "role",
    type: "string",
    required: false,
    description: "Filter by user role.",
    default: "",
    options: [
      { name: "OWNER", value: "OWNER" },
      { name: "ADMIN", value: "ADMIN" },
      { name: "SUBSCRIBER", value: "SUBSCRIBER" }
    ],
    item: []
  }
]

// Chats Modules

export const getmanyChatsFields = [
  {
    displayName: "Sort By",
    name: "sortBy",
    type: "string",
    required: false,
    description: "Sort by field.",
    default: "",
    options: [
      { name: "Conversation Timestamp", value: "conversationTimestamp" },
      { name: "ID", value: "id" },
      { name: "Name", value: "name" }
    ],
    item: []
  },
  {
    displayName: "Sort Order",
    name: "sortOrder",
    type: "string",
    required: false,
    description: "Sort order - descending (Z => A, New first) or ascending (A => Z, Old first).",
    default: "",
    options: [
      { name: "Descending", value: "desc" },
      { name: "Ascending", value: "asc" }
    ],
    item: []
  },
  {
    displayName: "Limit",
    name: "limit",
    type: "number",
    required: false,
    description: "Maximum number of items to return.",
    default: null,
    options: [],
    item: []
  },
  {
    displayName: "Offset",
    name: "offset",
    type: "number",
    required: false,
    description: "Number of items to skip before starting to collect the result set.",
    default: null,
    options: [],
    item: []
  }
]

export const getchatoverviewFields = [
  {
    displayName: "Limit",
    name: "limit",
    type: "number",
    required: false,
    description: "Maximum number of items to return. Default is 20.",
    default: 20,
    options: [],
    item: []
  },
  {
    displayName: "Offset",
    name: "offset",
    type: "number",
    required: false,
    description: "Number of items to skip before starting to collect the result set.",
    default: 0,
    options: [],
    item: []
  },
  {
    displayName: "IDs",
    name: "ids",
    type: "string[]",
    required: false,
    description: "Filter by chat IDs (e.g., [\"111111111@c.us\"]).",
    default: [],
    options: [],
    item: []
  }
]

export const getchatpictureFields = [
  {
    displayName: "Refresh",
    name: "refresh",
    type: "boolean",
    required: false,
    description: "Refresh the picture from the server (24h cache by default). Do not refresh if not needed, you can get rate limit error.",
    default: false,
    options: [],
    item: []
  }
]

export const getmanychatmessage = [
  {
    displayName: "Download Media",
    name: "downloadMedia",
    type: "boolean",
    required: false,
    description: "Download media for messages.",
    default: true,
    options: [],
    item: []
  },
  {
    displayName: "Limit",
    name: "limit",
    type: "number",
    required: false,
    description: "Maximum number of messages to return.",
    default: 10,
    options: [],
    item: []
  },
  {
    displayName: "Offset",
    name: "offset",
    type: "number",
    required: false,
    description: "Offset of messages to return.",
    default: 0,
    options: [],
    item: []
  },
  {
    displayName: "Filter Timestamp LTE",
    name: "filter.timestamp.lte",
    type: "number",
    required: false,
    description: "Filter messages before this timestamp (inclusive).",
    default: null,
    options: [],
    item: []
  },
  {
    displayName: "Filter Timestamp GTE",
    name: "filter.timestamp.gte",
    type: "number",
    required: false,
    description: "Filter messages after this timestamp (inclusive).",
    default: null,
    options: [],
    item: []
  },
  {
    displayName: "Filter From Me",
    name: "filter.fromMe",
    type: "boolean",
    required: false,
    description: "Filter to show only messages sent by me. By default, shows all messages.",
    default: false,
    options: [],
    item: []
  },
  {
    displayName: "Filter Acknowledgement",
    name: "filter.ack",
    type: "string",
    required: false,
    description: "Filter messages by acknowledgment status.",
    default: "",
    options: [
      { name: "ERROR", value: "ERROR" },
      { name: "PENDING", value: "PENDING" },
      { name: "SERVER", value: "SERVER" },
      { name: "DEVICE", value: "DEVICE" },
      { name: "READ", value: "READ" },
      { name: "PLAYED", value: "PLAYED" }
    ],
    item: []
  }
]

export const readunreadmessageFields = [
  {
    displayName: "Days",
    name: "days",
    type: "number",
    required: false,
    description: "Number of days to include.",
    default: 0,
    options: [],
    item: []
  },
  {
    displayName: "Messages",
    name: "messages",
    type: "number",
    required: false,
    description: "Number of messages to include.",
    default: 1,
    options: [],
    item: []
  }
]

// Contacts Modules

export const getmanyContacts = [
  {
    displayName: "Sort By",
    name: "sortBy",
    type: "string",
    required: false,
    description: "Sort by field.",
    default: "",
    options: [
      { name: "id", value: "id" },
      { name: "name", value: "name" }
    ],
    item: []
  },
  {
    displayName: "Sort Order",
    name: "sortOrder",
    type: "dropdown",
    required: false,
    description: "Sort order - descending (Z => A, New first) or ascending (A => Z, Old first).",
    default: "",
    options: [
      { name: "Descending", value: "desc" },
      { name: "Ascending", value: "asc" }
    ],
    item: []
  },
  {
    displayName: "Limit",
    name: "limit",
    type: "number",
    required: false,
    description: "Maximum number of items to return.",
    default: 0,
    options: [],
    item: []
  },
  {
    displayName: "Offset",
    name: "offset",
    type: "number",
    required: false,
    description: "Number of items to skip before collecting the result set.",
    default: 0,
    options: [],
    item: []
  }
]

export const getmanycontactlidsFields = [
  {
    displayName: "Limit",
    name: "limit",
    type: "number",
    required: false,
    description: "Maximum number of results to return.",
    default: 100,
    options: [],
    item: []
  },
  {
    displayName: "Offset",
    name: "offset",
    type: "number",
    required: false,
    description: "Number of results to skip before starting to collect the result set.",
    default: 0,
    options: [],
    item: []
  }
]

// Groups Modules 

export const getmanyGroupsModulesFileds=[
  {
    displayName: "Sort By",
    name: "sortBy",
    type: "string",
    required: false,
    description: "Sort by field.",
    default: "",
    options: [
      { name: "id", value: "id" },
      { name: "subject", value: "subject" }
    ],
    item: []
  },
  {
    displayName: "Sort Order",
    name: "sortOrder",
    type: "string",
    required: false,
    description: "Sort order - descending (Z => A, New first) or ascending (A => Z, Old first).",
    default: "",
    options: [
      { name: "desc", value: "desc" },
      { name: "asc", value: "asc" }
    ],
    item: []
  },
  {
    displayName: "Limit",
    name: "limit",
    type: "number",
    required: false,
    description: "Maximum number of results to return.",
    default: null,
    options: [],
    item: []
  },
  {
    displayName: "Offset",
    name: "offset",
    type: "number",
    required: false,
    description: "Number of results to skip before starting to collect the result set.",
    default: null,
    options: [],
    item: []
  },
  {
    displayName: "Exclude",
    name: "exclude",
    type: "string[]",
    required: false,
    description: "Fields to exclude from the response.",
    default: [],
    options: [
      { name: "participants", value: "participants" }
    ],
    item: []
  }
]












export const fields = [
  {
    displayName: "Session Name",
    name: "name",
    type: "string",
    required: true,
    description: "Name of the WAHA session.",
    default: "default",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },

  {
    displayName: "Start Session",
    name: "start",
    type: "boolean",
    required: true,
    description: "Start the WAHA session immediately.",
    default: true,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },

  {
    displayName: "User ID",
    name: "config__metadata__user.id",
    type: "string",
    required: true,
    description: "Unique identifier for the user associated with this session.",
    default: "123",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "User Email",
    name: "config__metadata__user.email",
    type: "string",
    required: true,
    description: "Email address for the user associated with this session.",
    default: "selva@example.com",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Proxy",
    name: "config__proxy",
    type: "string",
    required: false,
    description: "Proxy URL to route requests through (if any). Leave null if not used.",
    default: null,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Debug Mode",
    name: "config__debug",
    type: "boolean",
    required: false,
    description: "Enable or disable debug logging for the session.",
    default: false,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Store Enabled",
    name: "config__noweb__store__enabled",
    type: "boolean",
    required: true,
    description: "Enable or disable the message store for the session.",
    default: true,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Full Sync",
    name: "config__noweb__store__fullSync",
    type: "boolean",
    required: true,
    description: "Perform a full sync of messages when the session starts.",
    default: false,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Webhook URL",
    name: "config__webhooks||url",
    type: "string",
    required: true,
    description: "The Webhook endpoint URL to which events will be delivered.",
    default: "https://webhook.site/11111111-1111-1111-1111-11111111",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Webhook Events",
    name: "config__webhooks||events",
    type: "dropdown",
    required: true,
    description: "List of events to subscribe to, such as 'message' or 'session.status'.",
    default: "message,session.status",
    typeOptions: {
      multipleValues: true
    },
    options: [
      { name: "message", value: "message" },
      { name: "session.status", value: "session.status" },
      { name: "message.ack", value: "message.ack" },
      { name: "media.upload", value: "media.upload" },
      { name: "presence.update", value: "presence.update" },
      { name: "group.update", value: "group.update" },
      { name: "contact.update", value: "contact.update" }
    ],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },

  {
    displayName: "HMAC Secret",
    name: "config__webhooks||hmac",
    type: "string",
    required: false,
    description: "Optional HMAC secret used to sign webhook requests.",
    default: "",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Retries",
    name: "config__webhooks||retries",
    type: "number",
    required: false,
    description: "Number of retry attempts for failed webhook deliveries.",
    default: null,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },
  {
    displayName: "Custom Headers",
    name: "config__webhooks||customHeaders",
    type: "json",
    required: false,
    description: "Custom headers to include in webhook requests as a JSON object.",
    default: "{}",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["create", "update"]
      }
    }
  },

  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["session"],
        name: ["delete", "update", "getinformation", "start", "stop", "logout", "restart", "getauthaccount"]
      }
    }
  },
  {
    displayName: "Return All",
    name: "returnALl",
    type: "boolean",
    palceholder: "Return All",
    default: {},
    items: [],
    required: false,
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    displayOptions: {
      show: {
        category: ["session"],
        name: ["getmany"]
      }
    },
    fields: getmanySessionFields
  },

  // Auth Module


  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["auth"],
        name: ["getqr", "resquestcode"]
      }
    }
  },

  {
    displayName: "Format",
    name: "format",
    type: "dropdown",
    required: true,
    description: "Specify the output format. Available values: image, raw.",
    default: "image",
    options: [
      {
        name: "image",
        value: "image"
      },
      {
        name: "raw",
        value: "raw"
      }
    ],
    item: [],
    displayOptions: {
      show: {
        category: ["auth"],
        name: ["getqr"]
      }
    }
  },
  {
    displayName: "Phone Number",
    name: "phoneNumber",
    type: "string",
    required: true,
    description: "The phone number to use.",
    default: "",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["auth"],
        name: ["resquestcode"]
      }
    }
  },
  {
    displayName: "Method",
    name: "method",
    type: "string",
    required: false,
    description: "The method to use (optional). Pass null to use default behavior.",
    default: "null",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["auth"],
        name: ["resquestcode"]
      }
    }
  },

  // PROFILE MODULE

  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["profile"],
        name: ["createname", "get", "status"]
      }
    }
  },
  {
    displayName: "Name",
    name: "name",
    type: "string",
    required: true,
    description: "The name to assign. Example: 'selva'.",
    default: "selva",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["profile"],
        name: ["createname"]
      }
    }
  },
  {
    displayName: "Status",
    name: "status",
    type: "string",
    required: false,
    description: "The WhatsApp status message for the user.",
    default: "🎉 Hey there! I am using WhatsApp 🎉",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["profile"],
        name: ["status"]
      }
    }
  },

  // screenshot modules
  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["screenshot"],
        name: ["get"]
      }
    }
  },

  // chatting module
  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendtext", "sendseen", "starttyping", "stoptyping", "updatereaction", "updatestar", "sendlocation"]
      }
    }
  },
  {
    displayName: "Reply To",
    name: "reply_to",
    type: "string",
    required: true,
    description: "Optional message ID to reply to.",
    default: null,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendtext", "sendlocation"]
      }
    }
  },
  {
    displayName: "Text",
    name: "text",
    type: "string",
    required: true,
    description: "Text message to send.",
    default: "Hi there!",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendtext"]
      }
    }
  },
  {
    displayName: "Link Preview",
    name: "linkPreview",
    type: "boolean",
    required: true,
    description: "Enable link preview if the message contains a URL.",
    default: true,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendtext"]
      }
    }
  },
  {
    displayName: "High Quality Link Preview",
    name: "linkPreviewHighQuality",
    type: "boolean",
    required: true,
    description: "Enable high-quality preview rendering for links.",
    default: false,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendtext"]
      }
    }
  },
  {
    displayName: "Chat ID",
    name: "chatId",
    type: "string",
    required: true,
    description: "The unique chat ID (e.g., 91XXXXXXXXXX@c.us).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchats(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendtext", "sendseen", "starttyping", "stoptyping", "updatestar", "sendlocation"]
      }
    }
  },
  {
    displayName: "Message ID",
    name: "messageId",
    type: "string",
    required: true,
    description: "Array of message IDs to act upon.",
    typeOptions: {
      multipleValues: true
    },
    default: [],
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendseen", "updatereaction", "updatestar"]
      }
    }
  },
  {
    displayName: "Participant",
    name: "participant",
    type: "string",
    required: false,
    description: "Optional participant ID if this is a group message.",
    default: null,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendseen"]
      }
    }
  },
  {
    displayName: "Reaction",
    name: "reaction",
    type: "string",
    required: true,
    description: "Emoji reaction to be sent (e.g., 👍, ❤️, 😂).",
    default: "",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["updatereaction"]
      }
    }
  },
  {
    displayName: "Star Message",
    name: "star",
    type: "boolean",
    required: true,
    description: "Set to true to star the message.",
    default: false,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["updatestar"]
      }
    }
  },
  {
    displayName: "Latitude",
    name: "latitude",
    type: "number",
    required: true,
    description: "Latitude of the location.",
    default: 0,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendlocation"]
      }
    }
  },
  {
    displayName: "Longitude",
    name: "longitude",
    type: "number",
    required: true,
    description: "Longitude of the location.",
    default: 0,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendlocation"]
      }
    }
  },
  {
    displayName: "Title",
    name: "title",
    type: "string",
    required: true,
    description: "Title of the location (e.g., Office, Restaurant, etc.).",
    default: "",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chatting"],
        name: ["sendlocation"]
      }
    }
  },

  //  Chennels Modules

  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["channel"],
        name: ["getmany", "get"]
      }
    }
  },

  {
    displayName: "Channerl ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 120363217768376485@newsletter).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllChannel(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["channel"],
        name: ["get"]
      }
    }
  },
  {
    displayName: "Return All",
    name: "returnALl",
    type: "boolean",
    palceholder: "Return All",
    default: {},
    items: [],
    required: false,
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllChannel(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    displayOptions: {
      show: {
        category: ["channel"],
        name: ["getmany"]
      }
    },
    fields: getmanySessionFields
  },

  // status modules
  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["status"],
        name: ["statustext"]
      }
    }
  },

  {
    displayName: "Text",
    name: "text",
    type: "string",
    required: true,
    description: "Text content of the message.",
    default: "",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["status"],
        name: ["statustext"]
      }
    }
  },
  {
    displayName: "Background Color",
    name: "backgroundColor",
    type: "string",
    required: true,
    description: "Hex code of the message background color (e.g., #38b42f).",
    default: "#38b42f",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["status"],
        name: ["statustext"]
      }
    }
  },
  {
    displayName: "Font",
    name: "font",
    type: "number",
    required: true,
    description: "Font type index (e.g., 0).",
    default: 0,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["status"],
        name: ["statustext"]
      }
    }
  },
  {
    displayName: "Link Preview",
    name: "linkPreview",
    type: "boolean",
    required: false,
    description: "Enable or disable link preview in the message.",
    default: true,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["status"],
        name: ["statustext"]
      }
    }
  },
  {
    displayName: "Link Preview High Quality",
    name: "linkPreviewHighQuality",
    type: "boolean",
    required: true,
    description: "Whether to show high-quality link preview.",
    default: false,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["status"],
        name: ["statustext"]
      }
    }
  },

  // Chats Modules
  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["getmany", "getchatoverview", "getchatlimitoverview", "delete", "getmanychatmessage", "getchatmessage", "deletemessage", "editmessage", "pinmessage", "unpinmessage"
          , "chatarchive", "chatunarchive", "chatunread", "clearallmessage", "readunreadmessage"
        ]
      }
    }
  },

  {
    displayName: "Chats ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 918925845926@c.us).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchats(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["get", "getmanychatmessage", "getchatmessage", "deletemessage", "editmessage", "pinmessage", "unpinmessage", "chatarchive", "chatunarchive", "chatunread", "clearallmessage", "readunreadmessage"]
      }
    }
  },

  {
    displayName: "Message ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 918925845926@c.us).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchatmessage(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["getchatmessage", "deletemessage", "editmessage"]
      }
    }
  },
  {
    displayName: "Text",
    name: "text",
    type: "string",
    required: true,
    description: "Text content of the message.",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["editmessage"]
      }
    }
  },
  {
    displayName: "Link Preview",
    name: "linkPreview",
    type: "boolean",
    required: true,
    description: "Enable or disable link preview in the message.",
    default: true,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["editmessage"]
      }
    }
  },
  {
    displayName: "Link Preview High Quality",
    name: "linkPreviewHighQuality",
    type: "boolean",
    required: true,
    description: "Whether to show high-quality link preview.",
    default: true,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["editmessage"]
      }
    }
  },
  {
    displayName: "Duration",
    name: "duration",
    type: "number",
    required: true,
    description: "Duration value in seconds. Example: 86400 for 24 hours.",
    default: 86400,
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["pinmessage"]
      }
    }
  },
  {
    displayName: "Message ID",
    name: "messageId",
    type: "string",
    required: true,
    description: "The unique identifier of the message. Example: true_916374718606@c.us_65D6DD02B6E77D5F740950F5FDADAB76",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchatmessage(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["pinmessage", "unpinmessage"]
      }
    }
  },

  {
    displayName: "Additional Fields",
    name: "additionalFields",
    type: "collection",
    palceholder: "Add Fields",
    default: {},
    items: [],
    required: false,
    options: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["getchatoverview"]
      }
    },
    fields: getchatoverviewFields
  },
  {
    displayName: "Additional Fields",
    name: "additionalFields",
    type: "collection",
    palceholder: "Add Fields",
    default: {},
    items: [],
    required: false,
    options: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["getchatpicture"]
      }
    },
    fields: getchatpictureFields
  },
  {
    displayName: "Additional Fields",
    name: "additionalFields",
    type: "collection",
    palceholder: "Add Fields",
    default: {},
    items: [],
    required: false,
    options: [],
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["readunreadmessage"]
      }
    },
    fields: readunreadmessageFields
  },

  {
    displayName: "Return All",
    name: "returnALl",
    type: "boolean",
    palceholder: "Return All",
    default: {},
    items: [],
    required: false,
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchats(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    displayOptions: {
      show: {
        category: ["chats"],
        name: ["getmany"]
      }
    },
    fields: getmanyChatsFields
  },
  {
    displayName: "Return All",
    name: "returnALl",
    type: "boolean",
    palceholder: "Return All",
    default: {},
    items: [],
    required: false,
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchatmessage(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    displayOptions: {
      show: {
        category: ["channel"],
        name: ["getmanychatmessage"]
      }
    },
    fields: getmanychatmessage
  },

  // Contact Modules

  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["getmany", "get", "getcontactscheckexit", "getcontactabout", "getcontactprofilepicture", "block", "unblock", "getmanycontactlids", "getcontactlids", "getlidbyphno", "getcontactnumbercount"
        ]
      }
    }
  },

  {
    displayName: "Contacts ID",
    name: "contactId",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 120363217768376485@newsletter).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllcontacts(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["get", "getcontactabout", "getcontactprofilepicture", "block", "unblock"]
      }
    }
  },

  {
    displayName: "Phone Number",
    name: "phone",
    type: "string",
    required: true,
    description: "Phone number in international format without '+' sign. Example: 9025815302",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllcontacts(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["getcontactscheckexit"]
      }
    }
  },

  {
    displayName: "Contacts Lids ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 120363217768376485@newsletter).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllcontactlids(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["getcontactlids"]
      }
    }
  },

  {
    displayName: "Contacts phone ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 120363217768376485@newsletter).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getcontactbyphone(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["getlidbyphno"]
      }
    }
  },

  {
    displayName: "Return All",
    name: "returnALl",
    type: "boolean",
    palceholder: "Return All",
    default: {},
    items: [],
    required: false,
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllcontacts(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["getmany"]
      }
    },
    fields: getmanyContacts
  },

  {
    displayName: "Return All",
    name: "returnALl",
    type: "boolean",
    palceholder: "Return All",
    default: {},
    items: [],
    required: false,
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchatmessage(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    displayOptions: {
      show: {
        category: ["contacts"],
        name: ["getmanycontactlids"]
      }
    },
    fields: getmanycontactlidsFields
  },

  // Groups Modules

  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["groups"],
        name: ["create","getmany","get","delete","leave","getgrouppicture","updategroupdescription","updategroupsetting","updategroupsubject","getgroupsetting","getgroupinvitecode",
          "generatenewgroupinvitecode","getgroupparticipants","addgroupparticipants","removegroupparticipants","promotegroupadminparticipants","demotegroupadminparticipants","getjoininfo","join","getgroupcount","refreshgroup"
        ]
      }
    }
  },

  {
    displayName: "Group Name",
    name: "name",
    type: "string",
    required: true,
    description: "Set the name. Example: MOTO VALKUDATHU",
    default: "MOTO VALKUDATHU",
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["groups"],
        name: ["create"]
      }
    }
  },

  {
    displayName: "ID",
    name: "Participants||__id",
    type: "string",
    required: true,
    description: "The unique ID of the participant. Example: 917448749858@c.us",
    default: {},
    options: [],
    item: [],
    displayOptions: {
      show: {
        category: ["groups"],
        name: ["create"]
      }
    }
  },

    {
    displayName: "Group ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 120363217768376485@newsletter).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getcontactbyphone(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["groups"],
        name: ["get","delete"]
      }
    }
  },

    {
    displayName: "Group ID",
    name: "groupId",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 120363217768376485@newsletter).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getcontactbyphone(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["groups"],
        name: ["leave","getgrouppicture","updategroupdescription","updategroupsetting","updategroupsubject","getgroupsetting","getgroupinvitecode","generatenewgroupinvitecode",
          "getgroupparticipants","addgroupparticipants","removegroupparticipants","promotegroupadminparticipants","demotegroupadminparticipants",
        ]
      }
    }
  },
  {
  displayName: "Description",
  name: "description",
  type: "string",
  required: true,
  description: "Set the description. Example: hello moto",
  default: "hello moto",
  options: [],
  item: [],
  displayOptions: {
    show: {
      category: ["groups"],
      name: ["updategroupdescription"]
    }
  }
},
{
  displayName: "Subject",
  name: "subject",
  type: "string",
  required: true,
  description: "Set the subject. Example: hello moto",
  default: "hello moto",
  options: [],
  item: [],
  displayOptions: {
    show: {
      category: ["groups"],
      name: ["updategroupsubject"]
    }
  }
},
{
  displayName: "Admins Only",
  name: "adminsOnly",
  type: "boolean",
  required: true,
  description: "Restrict access to admins only.",
  default: true,
  options: [],
  item: [],
  displayOptions: {
    show: {
      category: ["groups"],
      name: ["updategroupsetting"]
    }
  }
},
{
  displayName: "Participants",
  name: "participants",
  type: "json",
  required: true,
  description: "List of participants to add, each with an 'id' field.",
  default: '[{ "id": "917092115124@c.us" }]',
  options: [],
  item: [],
  displayOptions: {
    show: {
      category: ["groups"],
      name: ["addgroupparticipants","removegroupparticipants","promotegroupadminparticipants","demotegroupadminparticipants"]
    }
  }
},
{
  displayName: "Invite Code URL",
  name: "code",
  type: "string",
  required: true,
  description: "WhatsApp group invite link. Example: https://chat.whatsapp.com/JDx78qOBGAP003ZfVJbNdv",
  default: "https://chat.whatsapp.com/JDx78qOBGAP003ZfVJbNdv",
  options: [],
  item: [],
  displayOptions: {
    show: {
      category: ["groups"],
      name: ["getjoininfo","join"]
    }
  }
},

// Presence Module

  {
    displayName: "Name of Session",
    name: "session",
    type: "string",
    required: true,
    description: "Session identifier (e.g., 'default').",
    default: "default",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllSession(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["presence"],
        name: ["get","subcrivepresence"]
      }
    }
  },

  {
    displayName: "Chats ID",
    name: "Id",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 918925845926@c.us).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchats(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["presence"],
        name: ["get"]
      }
    }
  },

    {
    displayName: "Chats ID",
    name: "chatId",
    type: "string",
    required: true,
    description: "Unique identifier for the newsletter (e.g., 918925845926@c.us).",
    default: "",
    options: [],
    async init(data: any) {
      try {

        const list = await wahaController.getAllchats(data);
        this.options = list;
      } catch (error) {
        return ({ 'Error occurred': error });
      }
    },
    item: [],
    displayOptions: {
      show: {
        category: ["presence"],
        name: ["subcrivepresence"]
      }
    }
  },











]