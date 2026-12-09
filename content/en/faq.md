---
language: "en"
title: "Frequently Asked Questions about Safespring, Datacenter, and Our Operations"
section: "About Safespring"
date: 2023-01-07T13:58:58+01:00
draft: false
intro: "Our data centers meet your high demands for operational reliability and availability. You also get a climate-smart solution since our data centers are powered 100 percent by electricity from renewable energy sources."
background: "/safespring-datacenter-map-background.svg"
sidebarlinkname: "Our Security (pdf)"
sidebarlinkurl: "/documents/safespring-datacenter-security.pdf"
socialmedia: "safespring-datacenter.jpg"
ai: true
slug: "frequently-asked-questions"
---

<div itemscope itemtype="https://schema.org/FAQPage">

## Questions about Compliance

<div>

{{% question question="How do you comply with GDPR?" %}}
Safespring follows European legislation and helps our customers avoid personal data transfers to third countries.
{{% /question %}}

{{% question question="Who is the contact person for information security issues?" %}}
Amelia Andersdotter is your contact person for all information security questions. You can reach her at amelia.andersdotter @safespring.com.
{{% /question %}}

{{% question question="Can I review your security work?" %}}
Yes, at Safespring we are proud of our information security work and offer the opportunity to review our procedures. We are in the process of certifying according to the ISO27001 standard. For more information, please send an email to info@safespring.com and ask for Safespring's Cloud Controls.
{{% /question %}}

{{% question question="Which subcontractors do you use and for what purpose?" %}}
For information about which subcontractors we use and for what purposes, please contact us and ask for our "Data Processing Agreement" Appendix 1 - Instructions and sub-processors. These choices of subcontractors are made carefully with regard to security, quality, and reliability.
{{% /question %}}

{{% question question="Do you offer DPA agreements?" %}}
Yes, we offer DPA agreements. To get a copy of the document, please contact us and ask for "General terms and conditions".
{{% /question %}}

</div>

## Questions about our Data Centers

<div>

{{% question question="What geographical options do you offer for data storage?" %}}
We have access to three secure data centers, two located in Stockholm (STO1 and STO2) and one in Oslo (OSL1), so our customers can choose the geographical location that best suits their needs.
{{% /question %}}

{{% question question="What availability do you guarantee?" %}}
Our SLA sets monthly uptime objectives for each service.

- Compute (IaaS), networking and block storage – **99.99%**
- Kubernetes control plane – **99.95%**
- Object storage (S3) – **99.95%**
- Backup – **99.9%**

The Compute objective applies to Kubernetes worker nodes. Application availability also depends on how you configure and operate your workloads. See our [Service Level Agreement](/compliance/service_level_agreement/) for scope, measurement, exclusions and service credits.
{{% /question %}}

{{% question question="Do you have an information security policy?" %}}
Yes, we have an information security policy that describes our measures and guidelines to protect sensitive information and personal data. To access our information security policy, please contact us and ask for "Safespring Information Security Guidelines".
{{% /question %}}

{{% question question="How is physical access to the data centers managed?" %}}
Physical access to our data centers is regulated by strict security procedures. All visits must be pre-registered with the data hall administration, and the visitor must present valid ID. Upon arrival at the data center, the visitor receives a temporary key card with a pin code that only works for the specific hall and the specific cage where our equipment is located.

To ensure the highest level of security, Safespring has the highest security classification according to MSB's Tier 3. The data center is built according to standards specifically designed for availability requirements according to Tier-3, MSB's highest physical classification for data centers. This includes security measures such as six different steps (barbed wire, physical guards, various security levels before reaching the servers), 24/7 CCTV surveillance, security guards, access barriers such as airlocks with fingerprint readers, and contactless key cards with biometric readers.

For more information about Safespring's data center security, please read our document "Safespring Datacenter Security" at the following link: [Safespring Datacenter Security](/documents/safespring-datacenter-security.pdf).
{{% /question %}}

{{% question question="Redundancy for power supply, cooling, and network?" %}}
Yes. The data halls have backup power systems that make the data center independent of the power grid. Fire detection with air analysis, server halls with IT-friendly extinguishing systems, and fire alarms directly connected to the alarm center. Powered by 100% green electricity.

The room temperature must not be allowed to vary outside the temperature limits of +18 °C to +23 °C. The room must be equipped with ventilation and cooling devices (of the precision cooling type). Underfloor cooling should be used. The ventilation and/or climate system should produce positive pressure. Temperature alarms, connected to the company's regular alarm monitoring, must be present.

A device for regulating the room's humidity should be used. Risks of liquid leakage from the cooling system must be considered. Supply air and air passing through climate equipment must be filtered. These filters must be changed regularly. Supply air ducts must be equipped with smoke detectors connected to fire dampers or automatic fan stops. Air exchange should be dimensioned according to the work environment requirements for the number of people intended to be continuously present in the room. Emergency cooling (additional cooling medium) must be available to ensure continuous operation. The cooling capacity of the room's cooling system should be investigated but should be dimensioned with at least 2 kilowatts per square meter of area.

Read more about [Safespring Datacenter Security](/documents/safespring-datacenter-security.pdf).
{{% /question %}}

{{% question question="Do you offer a DR site?" %}}
Yes, we offer the possibility to use multiple locations as part of your Disaster Recovery strategy. The customer chooses which location will serve as their DR site.
{{% /question %}}

{{% question question="Are there routines for testing redundancy?" %}}
Yes, we have regular tests for redundancy by our data center providers.
{{% /question %}}

</div>

## Questions about Information Security

<div>
	
{{% question question="Are you certified according to ISO 27001?" %}}
Yes. Safespring is certified according to ISO 27001 and works systematically with information security through an information security management system. Read more on the <a href="/compliance/iso-27001/">ISO 27001 certification page</a>.
{{% /question %}}

{{% question question="Do you have a routine for handling changes in access rights?" %}}
Yes, we have a routine for handling changes in access rights when an employee changes position or leaves the company. We use hardware keys as a secure method to revoke access rights.
{{% /question %}}

{{% question question="Do you have a continuity plan?" %}}
Yes, we have a continuity plan in place.
{{% /question %}}

{{% question question="Is there external review of your information security work?" %}}
Yes, Safespring has an external DPO (Data Protection Officer) who reviews the company's information security work to ensure that it complies with applicable data protection legislation and information security standards.
{{% /question %}}

</div>

## Questions about our Services and Operations

<div>
	
{{% question question="Is protection for data at rest offered?" %}}
Yes, we provide disk encryption to protect data at rest.
{{% /question %}}

{{% question question="Access to the contents of the customer's production systems or databases?" %}}
Yes.
{{% /question %}}

{{% question question="Do you have a backup and restore routine?" %}}
Yes. We have backup and restore routines for our own systems. For customer data, this can be purchased as a service, but the customer is responsible for the restore routine.
{{% /question %}}

{{% question question="Are there established routines for incident management?" %}}
Yes, we have established routines for incident management that include a structured process for handling and addressing various types of security incidents, including incident analysis, communication, recovery, and reporting. These routines ensure that we can quickly and effectively handle and resolve security incidents and minimize their impact on our customers' services and data.
{{% /question %}}

{{% question question="Is the production environment protected against external environmental threats?" %}}
Yes.
{{% /question %}}

{{% question question="Are vulnerability scans performed to ensure that technical vulnerabilities are managed?" %}}
Yes, we regularly perform vulnerability scans to ensure that technical vulnerabilities are managed and addressed.
{{% /question %}}

{{% question question="Is there IPS/IDS/IDPS?" %}}
Available as an option via partners to Safespring.
{{% /question %}}

{{% question question="Do you have separate networks for the administration of virtual hosts?" %}}
Yes, we have a separate network for the administration of virtual hosts to ensure a high security standard and minimize the risk of security incidents.
{{% /question %}}

{{% question question="What is included in your SLA (Service Level Agreement)?" %}}
Our [Service Level Agreement](/compliance/service_level_agreement/) lists the covered services, monthly uptime objectives, how downtime is measured and the service credits you can request if an objective is missed. Exclusions include scheduled maintenance and hardware failures affecting a single compute host. You are responsible for monitoring your instances and checking that services work after an outage. Our [support process](/compliance/support_process/) explains how to contact us, how we prioritize incidents and when you can expect a response.
{{% /question %}}

</div></div>
