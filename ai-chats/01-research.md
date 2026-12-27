# Research Indian CIN and LLPIN formats

> ```text
> Act as a research engineer.
>
> I am building a bulk Indian CIN and LLPIN checker for
> professional users such as CAs, lawyers and business owners.
>
> Before writing any code, research the structure of CIN and
> LLPIN using authoritative Indian government and MCA sources.
>
> Investigate:
>
> 1. Every segment and its meaning.
> 2. State and union territory codes, including historical codes.
> 3. Company ownership and classification codes.
> 4. LLPIN format and its limitations.
> 5. Historical exceptions and uncommon valid identifiers.
> 6. Which information can be decoded locally and which
>    requires an external registry lookup.
>
> Provide source links for every important validation rule.
>
> Separate confirmed facts, assumptions and unresolved
> questions. Do not invent rules or write implementation code.
> ```

<details><summary>4 previous messages</summary>

> I’ll check MCA and other Indian government sources for the identifier rules, then compare those rules with published registry examples to see where a bulk checker could reject valid records.
>
> <details><summary>Searched the web</summary>
>
> Searched the web for `MCA CIN state code UR TG OR CT AN DD DN historical corporate identification number state list CIN NIC 2004 1970 India government`
>
> Searched the web for `MCA corporate identity number CIN listing status economic activity state code year ownership FLC GOI ULL 21 digits India government annexure`
>
> Searched the web for `site:gov.in corporate identity number CIN NPL OPC SGC GAT GAP ULC FTC FLC not for profit company registration code`
>
> Searched the web for `site:gov.in LLPIN seven alphanumeric digits AAA-0001 FLLPIN foreign LLP identification number MCA`
>
> Searched the web for `site:mca.gov.in Pondicherry PY PONDICHERRY PONDICHERRY CIN PN Maharashtra Pune CIN PTC historical`
>
> Searched the web for `'Ownership codes'`
>
> Searched the web for `site:mca.gov.in companies registered Pondicherry "Pondicherry" PN Pune Sikkim SK registration list`
>
> Searched the web for `site:gov.in CIN OPC NID PLG GAT GAP producer IFSC ownership codes`
>
> Searched the web for `site:gov.in CIN "UR" "OR" "CT" state code CIN state codes FIU`
>
> Searched the web for `site:gov.in CIN 1858 Bombay 000002 Bengal 1863 company CIN`
>
> Searched the web for `"Corporate Identity Number" "2000" circular 12/2000 Annexure mca nic state code site:gov.in OR site:icsi.edu`
>
> Searched the web for `site:gov.in Ladakh "CIN" Ladakh LA2023 OR LA2024 OR LA2022 Leh company`
>
> Searched the web for `site:indiacode.nic.in section 7 corporate identity number section 8 company charitable objects`
>
> Searched the web for `site:mca.gov.in "State Code" Uttarakhand Orissa Chhattisgarh Mizoram Lakshadweep "UR" instruction kit`
>
> Searched the web for `Ladakh CIN LH Ladakh LH2024 LA2024 producer company Leh CIN`
>
> Searched the web for `site:mca.gov.in list LLPs registered 2009 AAA-0001 AAA-0002`
>
> Searched the web for `site:mca.gov.in CIN OPC list one person company registered OPC CIN`
>
> Searched the web for `site:gov.in company identifiers CIN IFSC IFSC IFSC company PTC IFSC IFSC IFSC`
>
> Searched the web for `"Corporate Identity Number" "Uttaranchal" circular 2000 CIN annexure  state codes 12/2000 site:mca.gov.in OR site:taxmann.com OR site:icsi.edu OR site:taxguru.in`
>
> Searched the web for `site:mca.gov.in company master data bulk download corporate data management portal LLP master data`
>
> Searched the web for `"State Codes" "Uttaranchal" "Corporate Identity Number" circular 2000 annexure`
>
> Searched the web for `"Corporate Identity Number" "1st November, 2000" state codes circular number 12 official nic mca circular`
>
> Searched the web for `CIN section producer company PTC PTC company limited guarantee public not for profit CIN GLC GLC GAP licensed company FIU ownership codes`
>
> Searched the web for `site:gov.in "Coimbatore" CIN TZ Assam AS Meghalaya ML CIN code`
>
> Searched the web for `site:mca.gov.in OR site:gov.in "Andaman" "Daman" "Uttarakhand" "UR" "OR" "TG" MCA state codes Form DIR-3 annexure state codes`
>
> Searched the web for `site:gov.in merged union territory Dadra Nagar Haveli Daman Diu CIN DH2024 DD2024 DN2024 company CIN merged`
>
> Searched the web for `site:mca.gov.in Assam AS Assam companies CIN 1970 Assam AS Meghalaya ML Meghalaya ME code Assam`
>
> Searched the web for `site:gov.in CIN Sikkim SK company CIN Sikkim Gangtok Sikkim registration companies act CIN SK2023`
>
> Searched the web for `'Abbreviations'`
>
> Searched the web for `'NIC 2008'`
>
> Searched the web for `'NIC ’'`
>
> Searched the web for `'Ownership codes available'`
>
> Searched the web for `'ULL:'`
>
> Searched the web for `'“AP”'`
>
> </details>
>
> MCA’s records confirm two exceptions that matter for bulk checks. A Pune company can carry `PN` in the state field, and MCA changed affected Telangana companies’ CINs from `AP` to `TG` in 2014. I’ll distinguish codes found in identifiers from abbreviations used only in statistical tables.
>
> <details><summary>Searched the web</summary>
>
> Searched the web for `site:gov.in "CIN" "OPC" 2022OPC OR 2023OPC company list OPC identifiers government India`
>
> Searched the web for `site:mca.gov.in FLLPIN F000 foreign LLP AAA- MCA list FLLPIN F-`
>
> Searched the web for `MCA India CIN unusual identifiers U00000 U99999 SZ SG XBRL company master data X0 LLPIN FLLPIN F-00001`
>
> Searched the web for `CIN Coimbatore TZ Mumbai Bombay BM Rajasthan ajmer AJ Tamil Nadu Madras TC state codes Indian CIN ROC Gwalior Madhya Pradesh code`
>
> Searched the web for `site:mca.gov.in "CT" Chhattisgarh company list  CIN Raipur U Chhattisgarh CT2004PTC gov.in`
>
> Searched the web for `site:mca.gov.in "NIC 2008" "primary NIC code" SPICe+`
>
> Searched the web for `site:mca.gov.in "TZ" Coimbatore CIN U011 example TZ Coimbatore companies plantation`
>
> Searched the web for `site:mca.gov.in "00000" CIN  U00000 OR U00000DL OR U00000MH company registration`
>
> Searched the web for `site:mca.gov.in list of one person companies registered during July 2014 OPC CIN india first OPC`
>
> Searched the web for `site:mca.gov.in CIN state code "12/2000" No. 12/2000 October 25 Corporate Identity Number  circular 2000 no. 12`
>
> Searched the web for `site:gov.in "Coimbatore" "L29130TZ1962PLC000463" OR "L17111TZ1910PLC000221"`
>
> Searched the web for `site:gov.in MCA new companies registered October 2025 company master data data.gov.in LLP corporate data management portal bulk download`
>
> Searched the web for `site:mca.gov.in company "U00000" Delhi U00000DL2000PTC or U99999MH`
>
> Searched the web for `site:gov.in LLPIN "0000" LLP AAB-0000 AAA-0000 MCA`
>
> Searched the web for `'FLC:'`
>
> Searched the web for `'U99999'`
>
> Searched the web for `'TZ'`
>
> Searched the web for `'UR'`
>
> Searched the web for `'ENFINITUS RESOURCES PRIVATE LIMITED (OPC)'`
>
> Searched the web for `CIN General Circular No 12/2000 25 October 2000 site:incometaxindia.gov.in OR site:indiacode.nic.in OR site:ca2013.com OR site:ibclaw.in OR site:indiankanoon.org`
>
> Searched the web for `CIN "IFC" "IFS" company ownership India IFSC IFSC company CIN IFSC banking GIFT GJ IFS`
>
> Searched the web for `CIN unusual prefix LLPIN numeric first character  Indian LLP LLPIN format "0AA" FLLPIN MCA FLLPIN example F-000`
>
> Searched the web for `India CIN uncommon state code Daman Diu DNH merged DNHDD Daman 2024 CIN Daman and Diu DH DD registration private limited`
>
> Searched the web for `MCA company CIN section 8 alternate codes section 25 companies GAP PLC official list Section 25 companies GAP`
>
> Searched the web for `CIN company classification "OPC" "PTP" "LLC" "GAP" India producer company CIN PTP examples`
>
> Searched the web for `'UR20'`
>
> Searched the web for `'DD19'`
>
> Searched the web for `'OR19'`
>
> Searched the web for `'DN19'`
>
> Searched the web for `"FLLPIN" "F-" foreign LLP India actual FLL foreign limited liability partnership FLLPIN AAA`
>
> Searched the web for `India company CIN state code Meghalaya ML Assam AS Nagaland NL Nagaland ROC code historical code Assam Meghalaya new CIN ME companies Meghalaya CIN`
>
> Searched the web for `MCA MCA21 state abbreviation CIN "Daman" DNH DD registration CIN DNH 2025 Silvassa DH new company CIN`
>
> Searched the web for `"DN" dadra nagar haveli CIN DN manufacturing company India gov.in Silvassa DN annual report CIN`
>
> Searched the web for `FLLPIN "FLL-" India foreign LLP "FLL-000" site:gov.in`
>
> Searched the web for `'twenty'`
>
> </details>
</details>

**A bulk checker can establish whether a CIN or LLPIN matches the published format. To establish that it was issued, which entity it identifies, and the entity’s current status, match it against MCA records.** Keep the format result, registry match, and registry status in separate fields. An identifier can be correctly formed, historically genuine, and associated with a company that is no longer active. MCA expressly makes this distinction in its historical registration lists. [MCA historical company register](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=1) · [MCA historical LLP register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) · [MCA master-data services](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html)

## 1. Confirmed CIN structure

Section 7(3) of the Companies Act, 2013 directs the Registrar to allot a distinct **Corporate Identity Number** and include it on the certificate of incorporation. The character-by-character layout comes from government operational guidance. MoSPI’s Annual Survey of Industries manual explains all six fields, and FIU-India independently specifies their letter and digit positions. [Companies Act, 2013, section 7](https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf#page=30) · [MoSPI ASI manual, §3.3.3](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [FIU-India FINGate manual, company ID field](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71)

The standard CIN is **21 characters, with no separators**. A real example from MCA is `U01120PN2008PTC132047`, belonging to Ethix Agritech Private Limited in the published register. Read it as follows. [MCA register, row 7296](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf#page=144)

| Positions | Form | Example | Meaning |
|---|---|---|---|
| 1 | 1 letter | `U` | Encoded listing status. `L` means listed and `U` means unlisted. This field answers a different question from whether the company is active. |
| 2–6 | 5 digits | `01120` | Economic activity or industry code. Preserve leading zeros. A description depends on the applicable classification edition. |
| 7–8 | 2 letters | `PN` | Registered-office geography. Government manuals call this the state field. Published records also use jurisdiction-specific values such as `PN` for Pune in Maharashtra. |
| 9–12 | 4 digits | `2008` | Incorporation year. The identifier supplies neither the day nor the month. |
| 13–15 | 3 letters | `PTC` | Company ownership or classification code. Here it denotes the private-company category. |
| 16–21 | 6 digits | `132047` | Registrar of Companies registration number. Preserve all six positions, including leading zeros. MCA’s search by registration number also asks for jurisdiction information. |

Sources for the layout and registration-number search are the [MoSPI segment table](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23), [FIU-India format specification](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71), and [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html).

**The five-digit industry field needs a versioned dictionary.** MoSPI’s ASI manual describes it using NIC-2004. MCA’s MGT-14 instructions use a five-digit **NIC-2008** subclass and explicitly identify the selected primary code as the CIN activity code. MCA’s incorporation FAQ also distinguishes the primary activity from other activities selected by the applicant. A code absent from one edition is insufficient grounds to reject a CIN. The code alone also cannot establish all of the company’s present business activities. [MoSPI ASI manual](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [MCA MGT-14 instructions, field 6](https://www.mca.gov.in/content/dam/mca/mca-forms-instruction-kit/Instruction%20Kit_MGT-14.pdf#page=9) · [MCA incorporation FAQ](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html)

## 2. State, union territory, and historical codes

There are two kinds of evidence here. **A code inside an MCA-published CIN demonstrates actual use.** A state abbreviation in an MCA statistical bulletin establishes the geography label used in that publication. The two can differ. For example, MCA’s June 2022 bulletin uses `TS` for Telangana, while MCA’s notice about changing actual CINs explicitly specifies `TG`. Using the bulletin as a CIN allowlist would reject genuine identifiers. [MCA statistical bulletin, table 14](https://www.mca.gov.in/bin/dms/getdocument?mds=bET%252F2TaeKGL%252BcFb%252FaHrrXg%253D%253D&type=open#page=21) · [MCA June 2014 newsletter, Telangana CIN change](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2)

The following base mappings agree between MCA’s statistical table and the historical CIN annexure attributed to Department of Company Affairs General Circular 12/2000. **Source limitation:** I located the annexure in a public reproduction, but could not verify an original government-hosted copy. These are reference mappings across the states and territories, with no claim that each code is currently being allocated. [MCA state-abbreviation table](https://www.mca.gov.in/bin/dms/getdocument?mds=bET%252F2TaeKGL%252BcFb%252FaHrrXg%253D%253D&type=open#page=21) · [Reproduction of General Circular 12/2000, Annexure II](https://groups.google.com/g/csmysore/c/IJXKiKugJII)

| Code | State or UT | Code | State or UT | Code | State or UT |
|---|---|---|---|---|---|
| `AN` | Andaman and Nicobar Islands | `AP` | Andhra Pradesh | `AR` | Arunachal Pradesh |
| `AS` | Assam | `BR` | Bihar | `CH` | Chandigarh |
| `DL` | Delhi | `GA` | Goa | `GJ` | Gujarat |
| `HP` | Himachal Pradesh | `HR` | Haryana | `JH` | Jharkhand |
| `JK` | Jammu and Kashmir | `KA` | Karnataka | `KL` | Kerala |
| `LD` | Lakshadweep | `MH` | Maharashtra | `ML` | Meghalaya |
| `MN` | Manipur | `MP` | Madhya Pradesh | `MZ` | Mizoram |
| `NL` | Nagaland | `PB` | Punjab | `PY` | Puducherry, formerly Pondicherry |
| `RJ` | Rajasthan | `SK` | Sikkim | `TN` | Tamil Nadu |
| `TR` | Tripura | `UP` | Uttar Pradesh | `WB` | West Bengal |

The following cases complete the geographic coverage and show why historical records need special handling.

| Geography | Evidence that matters for a checker |
|---|---|
| Maharashtra and Tamil Nadu | MCA publishes `U01120PN2008PTC132047` with a Pune address and `L01132TZ1922PLC000234` with a Coimbatore address. Recognize `PN` and `TZ` alongside `MH` and `TN`. Preserve the actual letters in the identifier. [MCA Pune record](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf#page=144) · [MCA Tamil Nadu records, including row 67](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf) |
| Andhra Pradesh and Telangana | In 2014 MCA changed `AP` to `TG` for affected companies, using the registered-office address in its database. `AP` also remains the Andhra Pradesh code. An old `AP` record alone cannot tell you which companies received replacement CINs. [MCA change notice](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) |
| Chhattisgarh | `CT` occurs in `U27109CT2004PTC016515`. MCA’s statistical table uses `CG`. [MCA record with `CT`](https://www.mca.gov.in/LLP/dca/Defaulters_List/DIRLIST5_00750000_01050000.pdf#page=11) · [MCA statistical abbreviations](https://www.mca.gov.in/bin/dms/getdocument?mds=bET%252F2TaeKGL%252BcFb%252FaHrrXg%253D%253D&type=open#page=21) |
| Odisha and Uttarakhand | `OR` occurs in `U01122OR1961SGC000429`, for Odisha Agro Industries Corporation. `UR` occurs in `U01122UR2000PTC025017`, with an Uttarakhand address. Older documents use the names Orissa and Uttaranchal. MCA’s statistical table uses `OD` and `UK`. [MCA register, rows 332 and 4087](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf) · [MCA statistical abbreviations](https://www.mca.gov.in/bin/dms/getdocument?mds=bET%252F2TaeKGL%252BcFb%252FaHrrXg%253D%253D&type=open#page=21) |
| Dadra and Nagar Haveli and Daman and Diu | The historical annexure gives `DN` for Dadra and Nagar Haveli and `DD` for Daman and Diu. MCA independently publishes an actual `DD` CIN, `U01122DD1989PTC003248`. The territories merged on 26 January 2020. The merger date does not establish a CIN rewrite rule. [Historical annexure reproduction](https://groups.google.com/g/csmysore/c/IJXKiKugJII) · [MCA register, row 1248](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf) · [UT administration’s merger history](https://ddd.gov.in/introduction/) |
| Ladakh | `LH` is directly evidenced. Sindhu Infrastructure Development Corporation gives its CIN as `U74999LH2021GOI011282` on a Ladakh government document. The MCA statistical table uses `LA`. [Ladakh government document](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf#page=1) · [MCA statistical abbreviations](https://www.mca.gov.in/bin/dms/getdocument?mds=bET%252F2TaeKGL%252BcFb%252FaHrrXg%253D%253D&type=open#page=21) |

## 3. Company ownership and classification codes

MoSPI calls positions 13–15 the *ownership code*. The values describe several different attributes, including public/private class, government ownership, liability, and licensed purpose. One triplet cannot establish the company’s shareholders, beneficial owners, or every aspect of its legal classification. The government’s company master-data catalogue publishes class and category as separate fields. [MoSPI ownership-code table](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [Government of India Company Master Data](https://data.gov.in/catalog/company-master-data)

| Code | Documented meaning | Evidence or qualification |
|---|---|---|
| `PLC`, `PTC` | Indian non-government company, public limited or private limited respectively | A public company can be unlisted. Read the first character separately. [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) |
| `GOI`, `SGC` | Union government company or state government company respectively | The code does not give the government’s percentage holding. [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) |
| `ULL`, `ULT` | Unlimited-liability company, public or private respectively | Both appear in government code tables. MCA also publishes a real `ULL` record. [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=24) · [MCA historical register, row 144](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) |
| `GAP`, `GAT` | Public or private guarantee/association category respectively | A historical example is the Calcutta Chamber of Commerce, `U51109WB1883GAP000462`. [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=24) · [MCA historical register, row 38](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) |
| `NPL` | Licensed nonprofit category | MoSPI uses the historical section 25 label. MCA publishes a section 25 list. Section 8 is the corresponding charitable-objects provision in the 2013 Act. Verify a current licence separately when that fact matters. [MCA section 25 register](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf#page=1) · [Companies Act, section 8](https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf#page=31) |
| `OPC` | One Person Company | MCA’s 2014 register contains `U12000MH2014OPC257325` for Enfinitus Resources Private Limited (OPC). This code is absent from the cited ASI table, demonstrating that the table is incomplete as an allowlist. [MCA 2014 register](https://www.mca.gov.in/Ministry/pdf/List_of_Companies_2014.pdf#page=177) · [MCA OPC guidance](https://www.mca.gov.in/content/dam/mca/pdf/mca-services/company-e-filing/incorporation-change-services/Incorporating%20a%20One%20Person%20Company%20OPC%20in%20India.pdf#page=2) |
| `FTC` | Foreign-linked private company incorporated in India under the MoSPI description | FIU describes the category more specifically as a private subsidiary of a foreign company. Current parentage requires registry or filing evidence. [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [FIU-India](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71) |
| `FLC` | Recognized code with conflicting government descriptions | MoSPI describes a foreign-linked public limited company incorporated in India. FIU’s reporting manual describes a public financial lease company. Recognize the triplet and leave its interpretation qualified until the entity record resolves it. [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [FIU-India](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71) |

## 4. LLPIN format and limits

A domestic **Limited Liability Partnership Identification Number** is displayed as **three uppercase letters, a hyphen, and four digits**. That gives eight displayed characters and seven alphanumeric characters. MCA’s Form 3 instructions illustrate `AAA-1111`. Its 2009 register records an actual allocation, `AAA-0001`, for Handoo & Handoo Legal Consultants LLP. The leading zeros therefore matter. MCA’s FiLLiP instructions identify LLPIN issuance as part of LLP registration. [MCA Form 3 instructions](https://mca.gov.in/content/dam/mca/pdf/Revised-Filing-Steps-and-FAQs-of-Form-3-LLP-20230607.pdf#page=4) · [MCA 2009 LLP register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) · [MCA FiLLiP instructions](https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_Form%20FiLLiP.pdf#page=3)

| Component | What can be established locally |
|---|---|
| Three letters | The displayed alphabetic group. I found no MCA decoding table assigning the letters a state, year, industry, or ownership meaning. |
| Hyphen | The separator used in MCA examples and published records. A spreadsheet value with the hyphen omitted may be a candidate for normalization, but the cited sources do not establish that every MCA service accepts it. |
| Four digits | The displayed numeric group, including leading zeros. The sources reviewed do not establish a reserved-value list, a checksum, or a way to derive the registration date from these digits. |

**Foreign entities need their own identifier type.** MCA distinguishes a domestic company’s CIN, a foreign company’s FCRN, a domestic LLP’s LLPIN, and a foreign LLP’s FLLPIN. Form 3 also distinguishes an overseas incorporation identifier from an Indian registration identifier. A bulk file exported with the combined heading `CIN/FCRN/LLPIN/FLLPIN` can therefore contain more than two kinds of record. [MCA Form 3 FAQ](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/e-filing2/revised-filing-steps-faqs-of-form-3-llp.html) · [MCA foreign LLP Form 28](https://www.mca.gov.in/bin/ebook/dms/getdocument?actionType=open&doc=NTUwMA%3D%3D&docCategory=Forms#page=1)

## 5. Historical exceptions with practical consequences

| Published evidence | Consequence for validation |
|---|---|
| MCA records `U22211PN1872PTC000006` for Sind Press Company Limited. | A 19th-century incorporation year, a `PN` jurisdiction, and a six-digit suffix with five leading zeros can coexist in one genuine historical record. A 1900, 1956, 2000, or 2013 minimum year would reject it. [MCA historical register, row 8](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=1) |
| MCA records `U99999RJ1881PTC001084` and `U00095BR1987NPL002789`. | `99999` and highly zero-padded activity codes occur in published CINs. Preserve the code even when its business description is unresolved. [MCA historical register, row 29](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) · [MCA charitable-company register, row 21](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Section25_Companies.pdf) |
| MCA’s historical list gives Harvey and Sabapathy Company Limited the CIN `U99999MH1983PTC000053` alongside a registration date of 13 August **1883**. | An official extract can contain an internal discrepancy. Retain both source values and flag the mismatch. The extract alone cannot establish which value should be corrected. [MCA historical register, row 40](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) |
| MCA documented replacement of `AP` with `TG` for affected companies. Its Find CIN service also offers a search using an inactive CIN. | A failed current exact match can warrant a historical search. Never manufacture a successor CIN by substituting two letters. [MCA change notice](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) · [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) |

## 6. What the checker can report

| Question | Evidence needed |
|---|---|
| Does the input match the standard CIN or domestic LLPIN format? | Local character and position checks. Record any normalization separately. [FIU-India CIN specification](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71) · [MCA LLPIN examples](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) |
| What does the CIN encode? | Local extraction of all six fields. Attach a description where the geography, ownership, or NIC mapping is supported. Preserve the literal value wherever the description is uncertain. [MoSPI segment definitions](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [MCA activity-code instructions](https://www.mca.gov.in/content/dam/mca/mca-forms-instruction-kit/Instruction%20Kit_MGT-14.pdf#page=9) |
| Was the identifier issued, and to whom? | An MCA record or official registration extract. A local copy of a government dataset can establish a match **as of that dataset’s date**. [Government company master-data catalogue](https://data.gov.in/catalog/company-master-data) · [MCA Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html) |
| What are the current legal name, status, address, RoC, exact incorporation date, class, capital, directors, or designated partners? | MCA master data and, where necessary, the relevant filings. For an LLP, even the state and incorporation year require external evidence. [MCA master-data guide](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf#page=24) · [Government company master-data field list](https://data.gov.in/catalog/company-master-data) |
| Does an old identifier resolve to a current entity? | MCA historical or inactive-identifier search, name history, or supporting filings. Keep the supplied identifier and the matched current identifier as separate values with their source. [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) |

## Assumptions and unresolved questions

**Product assumptions.** Trimming outer whitespace, uppercasing input, or offering to restore an omitted LLPIN hyphen are input-handling choices. Preserve the original value. For professional users, useful outcomes are *matches standard format*, *unrecognized code*, *matched in dated extract*, *matched in current registry*, *no match in the source searched*, and *lookup unavailable*. In particular, a lookup failure does not justify reporting that an entity is unregistered.

**Unresolved from the authoritative material reviewed:**

- **Exhaustive allocation history.** I did not find an MCA-issued, effective-dated dictionary covering every CIN jurisdiction and ownership triplet across all periods. The state table above covers the geographies, but cannot establish every alias, allocation date, or current allocation practice. The post-merger Dadra and Nagar Haveli and Daman and Diu rule remains open.
- **All historical activity meanings.** The reproduced 2000 circular describes NIC-1998 and assigns `00000` to diversified activity. Later government guidance refers to NIC-2004 and NIC-2008. I could not establish a universal migration schedule or an incorporation-year rule that selects the correct dictionary for every CIN. [Historical circular reproduction](https://groups.google.com/g/csmysore/c/IJXKiKugJII) · [MoSPI manual](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [MCA MGT-14 instructions](https://www.mca.gov.in/content/dam/mca/mca-forms-instruction-kit/Instruction%20Kit_MGT-14.pdf#page=9)
- **LLPIN allocation internals and checksums.** I found no authoritative allocation specification covering reserved prefixes, suffix `0000`, rollover order, or a checksum for either identifier. The evidence supports checking the published layout and resolving the complete value against the registry. [MCA Form 3 instructions](https://mca.gov.in/content/dam/mca/pdf/Revised-Filing-Steps-and-FAQs-of-Form-3-LLP-20230607.pdf#page=4) · [FIU-India identifier specification](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71)

> ```text
> Independently challenge the previous research.
>
> Identify any rules that could incorrectly reject genuine
> Indian company identifiers or accept malformed identifiers.
>
> Look for real counterexamples in official records.
>
> Pay particular attention to legacy state codes, uncommon
> ownership codes, incorporation years and LLPIN limitations.
>
> Explain what should be an error, what should be a warning
> and what cannot be determined from the identifier alone.
> ```

<details><summary>2 previous messages</summary>

> I’ll test the proposed rules against official records, focusing on cases where a format check, a code list, or a registry match could give the wrong verdict.
>
> <details><summary>Searched the web</summary>
>
> Searched the web for `site:gov.in MCA CIN company section 25 company GAP PTC PLC ownership non-NPL section 8 company example licence CIN`
>
> Searched the web for `site:mca.gov.in LLPIN "AAB-0000" OR "AAC-0000" OR "AAD-0000" OR "AAE-0000" LLP registered FLLPIN foreign`
>
> Searched the web for `India CIN unusual ownership code PTC NPL PLC PTC PTCX historical company CIN ownership PBC PTC FLC companies classification Indian CIN NBFC NID OPC example`
>
> Searched the web for `Indian CIN historical company CIN 000000 1800 1700 1600 MCA registered before 1857 corporate identity number year 0000 Indian company anomalous CIN atypical prefix government Y company CIN`
>
> Searched the web for `MCA CIN uncommon state codes Pondicherry PC Meghalaya ME Gujarat GJ Tamil Nadu TC Coimbatore TZ Andhra Pradesh Hyderabad Telangana state code TG Bombay Mumbai BM Indian CIN new registration Daman Diu DH DD DN`
>
> Searched the web for `Indian company CIN exception Z foreign LLP FLLPIN format FLL-0001 official MCA LLPIN AAA-0000 AAB-0000 MCA filings site:gov.in`
>
> Searched the web for `"FLLPIN" "FLL" FLL-0001 LLP India identify foreign LLP FLLPIN actual foreign limited liability partnership MCA register examples`
>
> Searched the web for `site:mca.gov.in "Foreign LLP" "F-" LLPs registered FLP LLPIN FLLP UK foreign LLP list India registered January Ernst Young FLLPIN`
>
> Searched the web for `site:mca.gov.in company "OPC" PTC private limited (OPC) registered CIN exception`
>
> Searched the web for `"FLLPIN" "F" Clifford Chance LLP India FLLPIN FLLP identifier F`
>
> Searched the web for `"foreign LLP" "FLLPIN" Indian LLP "F" LLPIN AAA India foreign LLP FLLPIN FAAA`
>
> Searched the web for `company CIN historical company limited section 8 U74999MH1971GAP India BCCI chamber of commerce CIN GAP Indian Merchants Chamber site:gov.in`
>
> Searched the web for `"AAB-0000" LLP India`
>
> Searched the web for `MCA Chhattisgarh electricity state power CIN 2003CT Chhattisgarh company old year before 2000 CT Gujarat Odisha OR 2025 U new CIN gov.in`
>
> Searched the web for `'2AAA'`
>
> Searched the web for `'PTC'`
>
> Searched the web for `'AAA-'`
>
> Searched the web for `'F000'`
>
> Searched the web for `'foreign'`
>
> Searched the web for `'DN20'`
>
> Searched the web for `'JH1883'`
>
> Searched the web for `'GAP'`
>
> Searched the web for `site:mca.gov.in "FLLPIN" "FLLP" foreign LLP list of foreign LLPs registered number FLL foreign LLP India number F`
>
> Searched the web for `"AAA-1111" LLP India MCA 2010 LLP registered site:mca.gov.in OR site:gov.in`
>
> Searched the web for `site:gov.in registrar of companies FLC company Kent RO Systems FLC public foreign subsidiary classification code CIN FLC India company`
>
> Searched the web for `site:gov.in Jharkhand formed 15 November 2000 government Jharkhand`
>
> Searched the web for `"AAA-1111" LLP india LLPIN firm name`
>
> Searched the web for `site:mca.gov.in "List of LLPs registered during the year 2010"`
>
> Searched the web for `'AAA-1111'`
>
> Searched the web for `'AAA-0002'`
>
> Searched the web for `'FLL-'`
>
> Searched the web for `'FLC'`
>
> Searched the web for `'ULT'`
>
> Searched the web for `'00000'`
>
> Searched the web for `'GAT'`
>
> Searched the web for `'F00'`
>
> Searched the web for `'000000 '`
>
> Searched the web for `'1947PTC000000'`
>
> Searched the web for `'U00000'`
>
> Searched the web for `'00-'`
>
> Searched the web for `'1111'`
>
> Searched the web for `'AAA-1110'`
>
> Searched the web for `'U00000'`
>
> Searched the web for `'00-'`
>
> </details>
</details>

**The most consequential false rejection would be requiring a CIN’s state code to have existed in its incorporation year.** MCA records `U65110JH1883PLC000002` for Chotanagpur Banking Association Limited. Its encoded year is 1883. Jharkhand came into existence in 2000. Both facts can be true because the incorporation year and the jurisdiction shown in a published CIN can refer to different points in the company’s history. [MCA historical register, row 39](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=2) · [Government of Jharkhand state history](https://jharkhand.gov.in/home/AboutState)

**The most consequential false acceptance would be treating an exact registry match as proof that a spreadsheet row identifies the intended entity.** MCA issued `AAA-0001` to Handoo & Handoo Legal Consultants LLP and `AAA-0002` to Companiesinn Consulting LLP. Changing one digit produces another correctly formed, genuinely issued identifier. If the row includes an entity name, check that too, allowing for registered name changes. [MCA 2009 LLP register, rows 1–2](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) · [MCA name and previous-name search](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html)

## Rules that fail against official records

| Proposed rule | Counterexample | Verdict |
|---|---|---|
| Accept only modern state abbreviations, or one code per state. | MCA records `U01111DN2007PTC000266` in Silvassa, `U01120PN2008PTC132047` in Pune, and `L01132TZ1922PLC000234` in Coimbatore. This independently confirms `DN` in an actual CIN, strengthening the earlier finding based on a reproduced circular. MCA also records `OR` for Odisha and `UR` for Uttarakhand. | **Accept these documented codes.** Their occurrence alone merits no warning. Preserve the letters exactly. [MCA register, rows 6935, 7296, 67, 332 and 4087](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf) |
| Replace an old state code with its modern equivalent before searching. | MCA changed `AP` to `TG` for affected companies using their registered-office addresses. An `AP` string alone cannot identify which companies were affected. MCA also provides an inactive-CIN search. | **Search the supplied value first.** Record a successor CIN only when a registry record establishes the link. [MCA Telangana change notice](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) · [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) |
| Accept only common ownership triplets, or require `PLC` for a listed company. | MCA records `U91900KL1896GAT001524` for Malabar Club, `U51109WB1900ULT002843` for Fresh Fruit Drinks, and `U93090TN1937FLC001429` for Barclays Investments & Loans (India). Chhattisgarh State Power Distribution Company publishes `L40108CT2003SGC015822`, combining `L` with `SGC`. MCA also records `OPC`, which the cited MoSPI table omits. | **Accept documented triplets and combinations.** An unfamiliar three-letter code calls for verification. For `FLC`, the code’s occurrence is confirmed, but the MoSPI and FIU descriptions conflict. [MCA historical register, rows 97, 118 and 5371](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) · [State power company annual report](https://cspdcl.co.in/cseb/pdfs/Investors/ANNUALREPORTS/CSPDCL_ANNUAL%20REPORT_2024-25.pdf#page=4) · [MCA OPC record](https://www.mca.gov.in/Ministry/pdf/List_of_Companies_2014.pdf#page=177) · [MoSPI code table](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [FIU code table](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71) |
| Reject an all-zero activity field or use one NIC edition as the master list. | MCA records `U00000WB1918PLC001406` for Uluberia Loan Office Co Ltd. This directly establishes actual use of `00000` without relying on the historical circular. `L99999MH1863PLC000002` has `99999` in the same field. MoSPI describes NIC-2004, while MCA’s MGT-14 instructions use NIC-2008. | **Accept both observed values structurally.** An unsupported industry description should remain unresolved. Evidence for `00000` in the activity field says nothing about an all-zero registration suffix. [MCA historical register, rows 1494 and 3](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) · [MoSPI segment table](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [MCA MGT-14 instructions](https://www.mca.gov.in/content/dam/mca/mca-forms-instruction-kit/Instruction%20Kit_MGT-14.pdf#page=9) |
| Impose a modern minimum year, or reject the CIN whenever a date column disagrees. | MCA records `U74999RJ1857PLC000649` with an 1857 registration date. For Harvey and Sabapathy Company Limited, the same list pairs `U99999MH1983PTC000053` with a registration date in **1883**. | **Accept documented early years. Warn on a date conflict.** Preserve both values and their provenance. The conflicting row cannot establish which field needs correction. [MCA historical register, rows 1 and 40](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) |
| Use the last six CIN digits as a unique company key. | Bombay Burmah Trading Corporation’s `L99999MH1863PLC000002` and Chotanagpur Banking Association’s `U65110JH1883PLC000002` both end in `000002`. MCA’s registration-number search asks for the RoC as well. | **Never merge or verify rows on the suffix alone.** Leading zeros are significant in the displayed CIN. [MCA historical register, rows 3 and 39](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) · [MCA search instructions](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=29) |
| Decode an LLP’s year from its prefix, or use a filing-guide example as proof of issuance. | `AAA-0001` appears in MCA’s **2009** register and `AAA-0561` in its **2010** register. The same prefix spans both years. MCA’s Form 3 guide uses `AAA-1111` beside the illustrative name “ABC LLP.” | **Treat the prefix as opaque.** The Form 3 example demonstrates presentation. It establishes neither an actual assignment to “ABC LLP” nor that the number is unissued. [MCA 2009 register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) · [MCA 2010 register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2010.pdf#page=1) · [MCA Form 3 example](https://mca.gov.in/content/dam/mca/pdf/Revised-Filing-Steps-and-FAQs-of-Form-3-LLP-20230607.pdf#page=4) |

## What should be an error

- **A structural mismatch for the declared identifier type.** For a standard CIN, require exactly 21 characters in the documented order: `L` or `U`, five digits, two letters, four digits, three letters, and six digits. For example, replacing the first zero in `U00000WB1918PLC001406` with the letter `O` preserves the length and still passes a generic “alphanumeric” check. It fails the CIN activity field. Check the whole cell, so a valid-looking substring followed by extra text also fails. [FIU-India CIN format specification](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71)
- **A malformed domestic LLPIN as supplied.** MCA displays three letters, one hyphen, and four digits. `AAA-0001` is documented. `AAA-001` is short, and `AAA-00O1` has a letter in the numeric field. Guessing the missing digit or silently changing `O` to `0` could assign the row to the wrong LLP. If the import accepts `AAA0001`, retain the raw value and label the hyphenated result as normalized. [MCA LLP register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) · [MCA Form 3 instructions](https://mca.gov.in/content/dam/mca/pdf/Revised-Filing-Steps-and-FAQs-of-Form-3-LLP-20230607.pdf#page=4)
- **A confirmed wrong-entity match or wrong identifier type for a required field.** If the identifier resolves to a different entity after checking name history, the *row association* is erroneous. Likewise, `F00016` is a real MCA-published identifier for Chicago Pneumatic Holdings Ltd. It fails a domestic-CIN-only field, but belongs in the foreign-company identification path in a mixed MCA export. [MCA historical register, row 1150](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) · [MCA identifier types and previous names](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html)

## What should be a warning or an unresolved result

| Situation | Appropriate result |
|---|---|
| Correct layout, unfamiliar geography or ownership code | **Unrecognized code.** Keep the record eligible for lookup. The reviewed official tables do not establish an exhaustive historical allocation list. [MoSPI table](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [MCA record demonstrating the omitted `OPC` code](https://www.mca.gov.in/Ministry/pdf/List_of_Companies_2014.pdf#page=177) |
| Year `0000`, a year later than the verification date, or a year conflicting with a supplied date | **Year inconsistent with the claimed incorporation.** This can block a claim that the row is verified as of that date. Keep the format result and investigate the source values separately. [MoSPI year definition](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) · [MCA historical date discrepancy, row 40](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) |
| LLPIN ends in `0000`, or the prefix is outside the range seen in a local extract | **Allocation unverified.** I found neither an authoritative reservation rule nor an issued `0000` example in the official records reviewed. Neither acceptance as issued nor rejection as impossible is supported. [MCA LLP register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf) · [MCA Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html) |
| A dated extract has no match, the live lookup fails, or the identifier is inactive | Report the specific outcome: **no match in the named extract**, **lookup unavailable**, or **historical/inactive match**. An inactive identifier can still be genuine. [MCA historical-register scope note](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=1) · [MCA inactive-CIN search](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) |

**What remains unknowable from the identifier alone:** issuance, current entity status, current legal name, whether the row names the intended entity, and whether an old identifier has a successor. A CIN supplies an encoded year and classification, but the full incorporation date, current address, shareholders, and current business activities require supporting records. For an LLPIN, I found no authoritative local decoding rule for state, year, industry, ownership, partners, or a checksum. The historical examples above establish what MCA published at the time. Current status requires a dated registry lookup. [Government company master-data catalogue](https://data.gov.in/catalog/company-master-data) · [MCA master-data guide](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf#page=24) · [MCA Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html)

> Summarize this chat

The chat investigated how to validate Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs) for a bulk checker. The initial research used MCA and other government sources. A second review tested the proposed rules against published records. No implementation code was written.

**Main conclusion:** Report three results separately: whether the input matches the standard format, whether a registry record matches the identifier and intended entity, and the entity’s status as of the lookup date. A one-digit typo can identify another real entity. MCA assigned `AAA-0001` and `AAA-0002` to different LLPs. [MCA LLP register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1)

- **CINs have 21 characters.** The six fields encode listing status (`L` or `U`), five activity digits, two jurisdiction letters, four incorporation-year digits, three classification letters, and six registration digits. Preserve leading zeros. Different companies can share the same six-digit suffix. [Government format specification](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71) · [MCA historical register](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf)
- **Historical records defeat several plausible rejection rules.** MCA records include `PN` for Pune, `TZ` for Coimbatore, `OR` for Odisha, `UR` for Uttarakhand, and `DN` for Dadra and Nagar Haveli. A genuine record pairs `JH` with incorporation year 1883, long before Jharkhand became a state. Published CINs also contain `00000` activity codes and uncommon classification codes such as `GAT`, `ULT`, `FLC`, and `OPC`. A modern state list, a single industry-code edition, or a short ownership list can therefore reject genuine records. [MCA jurisdiction examples](https://www.mca.gov.in/MCA21/dca/RegulatoryRep/pdf/Plantation_Companies.pdf) · [MCA historical register](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) · [MCA OPC example](https://www.mca.gov.in/Ministry/pdf/List_of_Companies_2014.pdf#page=177)
- **Domestic LLPINs are displayed as three letters, a hyphen, and four digits.** The same prefix appears across multiple years. The research found no authoritative rule for decoding state, incorporation year, industry, or ownership from an LLPIN, and no verified checksum or rule reserving suffix `0000`. Foreign-company and foreign-LLP identifiers need separate handling in mixed MCA exports. [MCA 2009 register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) · [MCA 2010 register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2010.pdf#page=1) · [MCA identifier types](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/e-filing2/revised-filing-steps-faqs-of-form-3-llp.html)

**Validation decision:** Treat a wrong length, a letter in a numeric position, or a confirmed wrong-entity match as an error. Flag unfamiliar codes and conflicting dates for review. Preserve the original input when normalizing it. Report a failed lookup, an absent record in a dated extract, and an inactive historical match as distinct outcomes. MCA provides an inactive-CIN search, and its documented `AP`-to-`TG` transition shows why an old identifier should be searched before attempting any substitution. [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) · [MCA Telangana change notice](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2)
