// Recognition hints, never rejection lists. These include historical codes.
// Sources: MCA llpreg_1980.pdf, Plantation_Companies.pdf, List_of_Companies_2014.pdf.
// Retain older entries when adding newly observed codes. No year/state mapping is implied.
export const recognisedJurisdictions: ReadonlySet<string> = new Set(
  "AN AP AR AS BR CH CT DD DL DN GA GJ HP HR JH JK KA KL LD MH ML MN MP MZ NL OD OR PB PN PY RJ SK TG TN TR TS TZ UP UR UT WB".split(" ")
)

export const recognisedClassifications: ReadonlySet<string> = new Set(
  "FLC FTC GAP GAT GOI NPL OPC PLC PTC SGC ULL ULT".split(" ")
)
