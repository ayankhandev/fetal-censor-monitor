# DashboardOverview: what the server sends

`DashboardOverview` shows 13 values that come from the app’s data. The server sends plain values, numbers and ISO dates, and the app formats them the way the Figma frame shows them. The copy props (`text`, `text2`, `text3`, `text4`, `text5`, `text6`) come from the design, not the server.

## Fields

| Field | Type | Example | The frame shows | Notes |
| --- | --- | --- | --- | --- |
| `rollingNumber[].text` | string | `"0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"` | 0 1 2 3 4 5 6 7 8 9 0 | The text to show, as is. |
| `rollingNumber2[].text` | string | `"0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"` | 0 1 2 3 4 5 6 7 8 9 0 | The text to show, as is. |
| `rollingNumber3[].phone` | string | `"0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"` | 0 1 2 3 4 5 6 7 8 9 0 | Shown as sent; format it on the server or in the app. |
| `rollingNumber4[].text` | string | `"0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"` | 0 1 2 3 4 5 6 7 8 9 0 | The text to show, as is. |
| `leftText[]` | number | `30000` | 30K | Send the whole number; the app shortens it, as 1.2K. |
| `bottomText[]` | string | `"Jan"` | Jan | Shown as the server sends it. |
| `leftText2[]` | number | `30000` | 30K | Send the whole number; the app shortens it, as 1.2K. |
| `bottomText2[]` | string | `"Linux"` | Linux | The text to show, as is. |
| `card[].tag` | string | `"United States"` | United States | The text to show, as is. |
| `card[].change` | number | `52.1` | 52.1% | Send the percentage as a number, 52.1 for 52.1%; the app adds the % sign. |
| `leftText3[]` | number | `30000` | 30K | Send the whole number; the app shortens it, as 1.2K. |
| `verticalBar[].value` | number | `2000` | 2,000 | Send the number; the app formats it. |
| `bottomText3[]` | string | `"Jan"` | Jan | Shown as the server sends it. |

Every field is required. A list can be empty, and the component then draws no rows.

## Example response

```json
{
  "items": [
    {},
    {},
    {},
    {}
  ],
  "rollingNumber": [
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": ","
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    }
  ],
  "rollingNumber2": [
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": ","
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    }
  ],
  "rollingNumber3": [
    {
      "phone": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "phone": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "phone": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    }
  ],
  "rollingNumber4": [
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": ","
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    },
    {
      "text": "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
    }
  ],
  "leftText": [
    30000,
    20000,
    10000,
    0
  ],
  "bottomText": [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul"
  ],
  "leftText2": [
    30000,
    20000,
    10000,
    0
  ],
  "bottomText2": [
    "Linux",
    "Mac",
    "iOS",
    "Windows",
    "Android",
    "Other"
  ],
  "card": [
    {
      "tag": "United States",
      "change": 52.1
    },
    {
      "tag": "Canada",
      "change": 22.8
    },
    {
      "tag": "Mexico",
      "change": 13.9
    },
    {
      "tag": "Other",
      "change": 11.2
    }
  ],
  "leftText3": [
    30000,
    20000,
    10000,
    0
  ],
  "verticalBar": [
    {
      "value": 2000
    },
    {
      "value": 5000
    },
    {
      "value": 3000
    },
    {
      "value": 6000
    },
    {
      "value": 1000
    },
    {
      "value": 4000
    },
    {
      "value": 2000
    },
    {
      "value": 5000
    },
    {
      "value": 3000
    },
    {
      "value": 6000
    },
    {
      "value": 1000
    },
    {
      "value": 4000
    }
  ],
  "bottomText3": [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ]
}
```

## From the response to the props

```ts
/** What the server sends for DashboardOverview. */
export interface DashboardOverviewData {
  items: {  }[]
  rollingNumber: { text: string }[]
  rollingNumber2: { text: string }[]
  rollingNumber3: { phone: string }[]
  rollingNumber4: { text: string }[]
  leftText: number[]
  bottomText: string[]
  leftText2: number[]
  bottomText2: string[]
  card: { tag: string; change: number }[]
  leftText3: number[]
  verticalBar: { value: number }[]
  bottomText3: string[]
}

const showLeftText = (value: number) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
const showLeftText2 = (value: number) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
const showCardChange = (value: number) => `${new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)}%`
const showLeftText3 = (value: number) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
const showVerticalBarValue = (value: number) => new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value)

/** DashboardOverview's data props, from the server's response. */
export function dashboardOverviewProps(data: DashboardOverviewData) {
  return {
    items: data.items.map((row) => ({  })),
    rollingNumber: data.rollingNumber.map((row) => ({ text: row.text })),
    rollingNumber2: data.rollingNumber2.map((row) => ({ text: row.text })),
    rollingNumber3: data.rollingNumber3.map((row) => ({ phone: row.phone })),
    rollingNumber4: data.rollingNumber4.map((row) => ({ text: row.text })),
    leftText: data.leftText.map((value) => showLeftText(value)),
    bottomText: data.bottomText,
    leftText2: data.leftText2.map((value) => showLeftText2(value)),
    bottomText2: data.bottomText2,
    card: data.card.map((row) => ({ tag: row.tag, change: showCardChange(row.change) })),
    leftText3: data.leftText3.map((value) => showLeftText3(value)),
    verticalBar: data.verticalBar.map((row) => ({ value: showVerticalBarValue(row.value) })),
    bottomText3: data.bottomText3,
  }
}
```

## JSON Schema

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "DashboardOverviewData",
  "description": "What the server sends for DashboardOverview, as Caliper read it from the Figma frame.",
  "type": "object",
  "required": [
    "items",
    "rollingNumber",
    "rollingNumber2",
    "rollingNumber3",
    "rollingNumber4",
    "leftText",
    "bottomText",
    "leftText2",
    "bottomText2",
    "card",
    "leftText3",
    "verticalBar",
    "bottomText3"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [],
        "properties": {},
        "additionalProperties": false
      }
    },
    "rollingNumber": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "text"
        ],
        "properties": {
          "text": {
            "type": "string",
            "description": "Shown as \"0\\n1\\n2\\n3\\n4\\n5\\n6\\n7\\n8\\n9\\n0\" in the frame. The text to show, as is.",
            "examples": [
              "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
            ]
          }
        },
        "additionalProperties": false
      }
    },
    "rollingNumber2": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "text"
        ],
        "properties": {
          "text": {
            "type": "string",
            "description": "Shown as \"0\\n1\\n2\\n3\\n4\\n5\\n6\\n7\\n8\\n9\\n0\" in the frame. The text to show, as is.",
            "examples": [
              "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
            ]
          }
        },
        "additionalProperties": false
      }
    },
    "rollingNumber3": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "phone"
        ],
        "properties": {
          "phone": {
            "type": "string",
            "description": "Shown as \"0\\n1\\n2\\n3\\n4\\n5\\n6\\n7\\n8\\n9\\n0\" in the frame. Shown as sent; format it on the server or in the app.",
            "examples": [
              "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
            ]
          }
        },
        "additionalProperties": false
      }
    },
    "rollingNumber4": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "text"
        ],
        "properties": {
          "text": {
            "type": "string",
            "description": "Shown as \"0\\n1\\n2\\n3\\n4\\n5\\n6\\n7\\n8\\n9\\n0\" in the frame. The text to show, as is.",
            "examples": [
              "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
            ]
          }
        },
        "additionalProperties": false
      }
    },
    "leftText": {
      "type": "array",
      "items": {
        "type": "number",
        "description": "Shown as \"30K\" in the frame. Send the whole number; the app shortens it, as 1.2K.",
        "examples": [
          30000
        ]
      }
    },
    "bottomText": {
      "type": "array",
      "items": {
        "type": "string",
        "description": "Shown as \"Jan\" in the frame. Shown as the server sends it.",
        "examples": [
          "Jan"
        ]
      }
    },
    "leftText2": {
      "type": "array",
      "items": {
        "type": "number",
        "description": "Shown as \"30K\" in the frame. Send the whole number; the app shortens it, as 1.2K.",
        "examples": [
          30000
        ]
      }
    },
    "bottomText2": {
      "type": "array",
      "items": {
        "type": "string",
        "description": "Shown as \"Linux\" in the frame. The text to show, as is.",
        "examples": [
          "Linux"
        ]
      }
    },
    "card": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "tag",
          "change"
        ],
        "properties": {
          "tag": {
            "type": "string",
            "description": "Shown as \"United States\" in the frame. The text to show, as is.",
            "examples": [
              "United States"
            ]
          },
          "change": {
            "type": "number",
            "description": "Shown as \"52.1%\" in the frame. Send the percentage as a number, 52.1 for 52.1%; the app adds the % sign.",
            "examples": [
              52.1
            ]
          }
        },
        "additionalProperties": false
      }
    },
    "leftText3": {
      "type": "array",
      "items": {
        "type": "number",
        "description": "Shown as \"30K\" in the frame. Send the whole number; the app shortens it, as 1.2K.",
        "examples": [
          30000
        ]
      }
    },
    "verticalBar": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "value"
        ],
        "properties": {
          "value": {
            "type": "number",
            "description": "Shown as \"2,000\" in the frame. Send the number; the app formats it.",
            "examples": [
              2000
            ]
          }
        },
        "additionalProperties": false
      }
    },
    "bottomText3": {
      "type": "array",
      "items": {
        "type": "string",
        "description": "Shown as \"Jan\" in the frame. Shown as the server sends it.",
        "examples": [
          "Jan"
        ]
      }
    }
  },
  "additionalProperties": false
}
```

## Check before you build the endpoint

Caliper read these types from the frame’s text, so check them against the real API: an amount may be stored in cents, a date may need a time zone, and a figure that looks like a number may be an identifier. The formats use `en-US` unless the frame wrote the value another way; use the app’s own locale.
