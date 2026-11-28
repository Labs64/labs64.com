---
layout: textonly
title: "Service Level Agreement"
description: "NetLicensing"
permalink: "/legal/terms-of-service/netlicensing/service-level-agreement-1-2/"
tags:
- legal
- SLA
# DRAFT for legal review, based on SLA 1.1 (effective January 1, 2027). Publish together with Terms of
# Service 2.6. Markers: [NEW] / [CHANGED] against 1.1, [DECIDE] business decision (value in brackets is a
# proposal), [CONFIRM] fact to confirm, [LAWYER] point for counsel. Remove all markers before publishing.
published: false
sitemap:
  exclude: true
---

This Labs64 NetLicensing Service Level Agreement (“SLA”) is a policy governing the use of NetLicensing cloud-based services (“NetLicensing Services”) under the terms of the [NetLicensing Terms of Service](/legal/terms-of-service/netlicensing/) (the “Terms of Service”) between Labs64 GmbH (“NetLicensing”, “us” or “we”) and users of NetLicensing Services (“you”). Unless otherwise provided herein, this SLA is subject to the terms of the Terms of Service. NetLicensing may change the terms of this SLA in accordance with the Terms of Service; a change does not reduce the Service Commitment or the Service Credits during a prepaid subscription period. [CHANGED]

### 1\. Scope [NEW]

This SLA applies to accounts on the **Select** plan and to **Enterprise** agreements that refer to it [CONFIRM, as published on the pricing and trust pages]. It applies separately to each account. It covers the NetLicensing shared cloud and dedicated managed environments operated by us. It does not cover installations operated by you, such as self-hosted NetLicensing or the NetLicensing Agent, or Preview Features within the meaning of the Terms of Service. An individual agreement may set a different Service Commitment; it prevails over this SLA.

### 2\. Service Commitment

We commit to make the NetLicensing Services available with a Monthly Uptime Percentage (defined below) of at least **99.50%** in each calendar month (the “Service Commitment”). [CHANGED: "will use commercially reasonable efforts" removed, so that the commitment is a commitment; LAWYER] In the event we do not meet the Service Commitment, you will be eligible to receive a Service Credit as described below.

### 3\. Definitions

The following capitalized terms shall be given the meaning set forth below:

*   **“Measured Services”** means the NetLicensing REST API, including license validation, and the Management Console. [NEW] [CONFIRM: also NetLicensing Shop?]
*   **“Monthly Uptime Percentage”** is calculated by subtracting from 100% the percentage of continuous 5-minute periods during the calendar month in which the Measured Services were Unavailable. Monthly Uptime Percentage measurements exclude downtime resulting (directly or indirectly) from any NetLicensing SLA Exclusions defined below.
*   **“Unavailable”** and **“Unavailability”** mean that the Measured Services do not respond to correctly formed requests, or respond only with server errors, for an entire 5-minute period, as measured by our external monitoring, which also feeds the public status page at [status.netlicensing.io](https://status.netlicensing.io). [CHANGED: 1.1 referred to "a running NetLicensing instance has no external connectivity", which was not defined] [CONFIRM monitoring setup]
*   A **“Service Credit”** is a Euro credit, calculated as set forth below, that we credit back to an eligible account.

### 4\. Service Credits [CHANGED]

Service Credits are calculated as a percentage of the recurring fees paid by you for the affected account for the calendar month in which the Unavailability occurred (for annual billing, one twelfth of the annual fee), excluding one-time fees, in accordance with the schedule below.

**Monthly Uptime Percentage**  => **Service Credit Percentage**  
Less than 99.50% but equal to or greater than 99.00%  => 10%  
Less than 99.00% but equal to or greater than 95.00%  => 30% [CHANGED: lower bound added]  
Less than 95.00%  => **[DECIDE: 50%]** [NEW]

Service Credits for a calendar month do not exceed **[DECIDE: 50%]** of the fees for that month.

We will apply any Service Credits against future NetLicensing payments otherwise due from you. At our discretion, we may issue the Service Credit to the payment method you used for the billing cycle in which the Unavailability occurred. If the agreement ends before a Service Credit can be applied, we pay it out. [NEW] [DECIDE] A Service Credit will be applicable and issued only if the credit amount for the applicable month is greater than one Euro (1 EUR). Service Credits may not be transferred or applied to any other account.

### 5\. Repeated failure [NEW] [DECIDE]

If the Monthly Uptime Percentage is below the Service Commitment in **three consecutive** calendar months, or below **95.00%** in any calendar month, you may terminate the affected subscription by notice in text form within 30 days after the end of that month. We then refund fees paid in advance for the period after termination.

### 6\. Remedies [CHANGED] [LAWYER]

Service Credits and the termination right in section 5 are your remedies for Unavailability under this SLA. Other statutory or contractual rights, in particular claims for damages under section VII of the Terms of Service, remain unaffected; Service Credits paid are set off against them. [1.1 described Service Credits as the "sole and exclusive remedy". In German standard terms, a full exclusion of the statutory rent reduction and of damages claims is unlikely to be effective, so the clause is restated as an offsetting rule.]

### 7\. Credit Request and Payment Procedures

To receive a Service Credit, you must submit a claim by sending an email to info@netlicensing.io [CONFIRM: or a support ticket]. To be eligible, the credit request must be received by us by the end of the second calendar month after the month in which the incident occurred and must include:

*   the words “SLA Credit Request” in the subject line
*   the dates and times of each Unavailability incident that you are claiming
*   your account (vendor number) and, for dedicated environments, the affected instance URLs
*   if available, your request logs that document the errors (any confidential or sensitive information in these logs should be removed or replaced with asterisks). [CHANGED: logs are no longer a condition, because our own monitoring is the basis of measurement]

If the Monthly Uptime Percentage of such request is confirmed by us and is less than the Service Commitment, then we will issue the Service Credit to you within one billing cycle following the month in which your request is confirmed by us. We answer every credit request within 30 days, and tell you the measured Monthly Uptime Percentage. [NEW]

### 8\. Maintenance [NEW]

**Scheduled maintenance** is announced at least **[DECIDE: 5 business days]** in advance on the status page and by email to account owners who subscribe to it. We schedule it on business days between [DECIDE: 22:00 and 06:00 CET/CEST] or at weekends, and it does not exceed **[DECIDE: 4 hours]** per calendar month. Scheduled maintenance beyond that limit counts as Unavailability.

**Emergency maintenance** to fix a security vulnerability or to prevent imminent damage to the NetLicensing Services may be carried out without advance notice. We announce it on the status page as soon as possible. Emergency maintenance counts as Unavailability unless the vulnerability was caused by a third-party product and the fix is installed within [DECIDE: 24 hours] of its publication. [DECIDE]

During maintenance, license validation by software that caches validation results until their time-to-live expires, as recommended in the documentation, continues to work. [CONFIRM]

### 9\. NetLicensing SLA Exclusions

The Service Commitment does not apply to any unavailability, suspension or termination of NetLicensing Services, or any other NetLicensing or NetLicensing Services performance issues:

(i) caused by factors outside of our reasonable control, including, without limitation, any force majeure event or Internet access or related problems beyond the demarcation point of NetLicensing Services or its direct hosting subcontractors (i.e. beyond the point in the network where NetLicensing maintains access and control over the NetLicensing Services);

(ii) that result from any actions or inactions of you or any third party (other than NetLicensing’s direct hosting subcontractor);

(iii) that result from your equipment, software or other technology and/or third party equipment, software or other technology (other than third party equipment within our direct control);

(iv) that result from scheduled maintenance announced and carried out in accordance with section 8; [CHANGED]

(v) that result from requests that exceed the rate limits described in the documentation, or from Preview Features; [NEW]

(vi) or arising from our suspension and termination of your right to use NetLicensing Services in connection with any breach by you of the Terms of Service or otherwise in accordance with the Terms of Service (collectively, the “NetLicensing SLA Exclusions”). If availability is impacted by factors other than those used in our Monthly Uptime Percentage calculation, then we may issue a Service Credit considering such factors at our discretion.

### 10\. Support [NEW] [DECIDE: response times are proposals; the channels follow the published pricing table]

We handle support requests through the channels of your plan: Online and email for Select [CONFIRM: phone, 8/5, as listed for Select on the pricing page], during business hours, Monday to Friday, 09:00 to 17:00 CET/CEST, excluding public holidays in Bavaria. [CONFIRM]

| Severity | Description | First response (Select) |
|---|---|---|
| 1 – Critical | License validation or the Management Console unavailable for all users of the account | [4 business hours] |
| 2 – High | A core function is impaired and no reasonable workaround exists | [1 business day] |
| 3 – Normal | Other faults, or a workaround exists | [2 business days] |
| 4 – Low | Questions, documentation, feature requests | [5 business days] |

You set the severity when you open a request; we may change it on reasonable grounds and tell you why. Response times are targets for the first qualified response, not for the resolution. Missing a response time does not give rise to Service Credits. [DECIDE] An Enterprise agreement may set other channels, hours and response times.

### 11\. Status and incident reports [NEW]

We publish the current status of the Measured Services and incident updates at [status.netlicensing.io](https://status.netlicensing.io). For Unavailability of more than [DECIDE: 60 minutes], we publish a summary of the cause and the measures taken within [DECIDE: 10 business days].

Effective: [February 1, 2027]  
Version: v1.2
