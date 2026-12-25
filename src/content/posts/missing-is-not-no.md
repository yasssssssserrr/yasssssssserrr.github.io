---
title: "“Not documented” does not mean “no allergies”"
description: How a patient summary viewer can keep missing data from looking like good news.
date: 2026-12-23
category: Health data
tags: [FHIR, Patient safety, SMART on FHIR]
project: ch-ips-viewer
featured: true
---

An emergency patient summary has a section for allergies. Suppose the section is empty. Either someone asked and the patient has no known allergies, or nobody wrote anything down. If the screen shows a blank space, or worse, the word “none”, the reader can’t tell which.

I ran into this while building a [viewer for Swiss emergency patient summaries](https://github.com/yasssssssserrr/ch-ips-viewer). It reads FHIR R4 documents and displays them in German, French, Italian or English. Its main rule is that missing data is never shown as a negative finding.

## FHIR can already say why

A section in a FHIR document can carry an `emptyReason`. This one says that the author knows of no allergies:

```json
{
  "title": "Allergies",
  "emptyReason": {
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/list-empty-reason",
      "code": "nilknown"
    }]
  }
}
```

With `notasked`, `withheld` or `unavailable` in place of `nilknown`, the same empty list means something quite different. The statement can also be an entry of its own, such as a coded “no known problems”. And the section may simply not be there.

## One status for each case

The viewer gives every section exactly one status before anything is drawn:

| What the data contains | What the viewer reports |
|---|---|
| Entries | The entries |
| An explicit “none known” | None known, according to the source |
| An empty section with a reason | That reason: not asked, withheld, no information |
| An empty section without a reason | Empty, no reason given |
| References that lead nowhere, or a failed request | That the content could not be loaded |
| No such section | Not documented |

The last row has one exception. Core sections such as allergies and medication always appear, but the detailed list leaves out optional ones, such as pregnancy, when the document doesn’t contain them. That keeps the page readable, at the price that a reader has to know which sections are optional.

Only the second row of the table is a negative finding, because only there did someone say so.

A failed request belongs in this table too. If the app isn’t allowed to read allergies from the server, it gets no allergies back. Treating that as an empty list would turn a permission problem into a clinical statement.

## The difference has to be visible

Correct statuses don’t help if they all look alike on screen. In the viewer, an explicit “none known” gets a solid, tinted box. Everything unknown gets a dashed outline and a different icon, so the two can be told apart without relying on colour.

![Emergency overview in French for a synthetic patient. Allergies, problems and implants are solid boxes reading “the source states: none known”. Medication, resuscitation status and risks are dashed boxes reading “no information”, “not asked” and “withheld”.](./img/absent-fr.png)

This synthetic patient has no known allergies. Whether she takes any medication is unknown, and the screen says so.

## Testing the empty cases

Tests usually start from a complete record. Here the interesting inputs are the incomplete ones, so each status has its own test. The names state the rule, for example “emptyReason unavailable means unknown, never ‘no medication’”.

You can try the cases in the [live demo](https://yasssssssserrr.github.io/ch-ips-viewer/), which comes with synthetic examples. It is a demonstration, not a medical product, so please don’t load real patient data.
