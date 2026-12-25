---
title: Two hospitals, one lab table
description: What it takes to bring lab results from two hospitals into one research database, and the unit error I found on the way.
date: 2026-12-23
category: Health data
tags: [HL7 v2, FHIR, OMOP, Data quality]
project: hl7v2-fhir-omop-pipeline
featured: true
---

Here is the same kind of blood test, HbA1c, as two hospitals would send it:

```text
Nord  OBX|2|NM|HBA1C^HbA1c^L||2.3|%|||||F|||20220206034804+0100
Süd   OBX|1|NM|GLYCO^Glykohämoglobin A1c^L||6.4|%|||||F|||20220218040235
```

The codes differ. One timestamp has a UTC offset and the other doesn’t. And an HbA1c of 2.3 % is hardly plausible.

These lines come from a [pipeline I built](https://github.com/yasssssssserrr/hl7v2-fhir-omop-pipeline) that takes lab data from HL7 v2 messages to FHIR R4 and on to OMOP CDM, the data model many research networks use. Both hospitals are invented and their patients are synthetic, generated with Synthea. The differences between them are deliberate.

## A code only means something at its hospital

`GLYCO` at Süd and `HBA1C` at Nord are the same test. The reverse can happen too: two hospitals can use one code for different tests. So the mapping table is keyed by hospital, source system and local code, and it points to a LOINC code and a unit.

Each row also has a status. Only approved rows are applied, and approving one is a reviewed pull request, so the file’s history shows who changed what. I left one row pending on purpose. Its 11 results still arrive, with their local code and no standard concept, and the dashboard lists the code as waiting for review.

The local code always stays next to the LOINC code. If a mapping turns out to be wrong, the original is still there.

## A time without an offset is local time

The first version of the pipeline read times without an offset as UTC. For a hospital in Germany that is one hour off in winter and two in summer. Each hospital now has a configured time zone: 09:20 at Süd becomes 08:20 UTC in January and 07:20 UTC in July.

## The unit error

Kidney function (eGFR) is normally reported per 1.73 m² of body surface. Some results in the synthetic feed came in plain `mL/min`. My first version stored those values under the code for `mL/min/{1.73_m2}`. Nothing crashed, and the numbers looked reasonable. They were wrong.

Now a unit has to be a known spelling of the one in the mapping. `mg/dl` for `mg/dL` is fine. A different unit is rejected, not converted. That rule stops 34 messages in the current feed.

## Reject what is broken, flag what is odd

The pipeline treats two kinds of problem differently:

- **The record breaks the contract**, for example with a wrong unit, an unreadable time or an unknown patient. It is rejected as a whole and the reason is stored.
- **The value is odd**, like that HbA1c of 2.3 %. It is loaded unchanged and flagged. The pipeline can’t know whether the value is a mistake, so it doesn’t correct it.

Of 1,329 records in the feed, 1,223 are valid, 72 carry a warning and 34 are rejected.

![Pipeline dashboard with source records by outcome, coverage per hospital, the most frequent findings and codes awaiting review](./img/pipeline-dashboard.png)

After I added these checks, the research database had fewer measurements than before: 2,759 instead of 3,146. The smaller number is the better one, because the rejected messages no longer get in.

## What it doesn’t do

It reads files and has no live connection to a hospital system. It covers lab data only, and it doesn’t link a patient who was treated at both hospitals. The [architecture notes](https://github.com/yasssssssserrr/hl7v2-fhir-omop-pipeline/blob/main/docs/ARCHITECTURE.md) list what would have to change before it could touch real patient data.
