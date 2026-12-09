---
title: "S3 storage in Sweden and Norway"
metatitle: "S3 storage in Sweden and Norway"
language: "en"
documentation: "Storage"
cardtitle: "Storage"
cardicon: "fak fa-safespring-s3"
cardcolor: "#f4670f"
cardorder: "4"
date: 2024-09-20T10:50:10+02:00
draft: false
intro: "S3-compatible object storage in Stockholm and Oslo. Store application files, lock an extra backup copy or archive large files in Stockholm."
cardintro: "S3-compatible object storage for applications, archives and extra backup copies."
background: "safespring-storage-background.svg"
form: "no"
sidebarlinkname: "Contact us about S3"
sidebarlinkurl: "#contact"
sidebarlinkname2: "Storage pricing"
sidebarlinkurl2: "/price/#safespring-storage-s3"
socialmedia: "safespring-storage.jpg"
section: "Public Cloud"
megamenu: "yes"
slug: "s3"
sidebarimage: "safespring-fredric.webp"
sidebartext: "I’m Fredric Wallsten. If you have questions about Storage, get in touch."
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
aliases:
  - /services/safespring-s3-scalable-and-high-performance-object-storage/
  - /en/services/storage/
---

{{< icon-block-horisontal icon="fa-solid fa-layer-group" color="#3C9BCD" text="S3 Standard for applications" description="For data you read or write frequently." link="#standard" >}}

{{< icon-block-horisontal icon="fa-solid fa-boxes-packing" color="#3C9BCD" text="S3 Archive for long-term storage" description="For large files you rarely retrieve." link="#archive" >}}

{{< icon-block-horisontal icon="fa-solid fa-cloud-arrow-up" color="#3C9BCD" text="An extra copy with your backup tool" description="Keep a backup copy in another location." link="#extra-copy" >}}

{{< distance >}}

## Protect a file version with S3 Object Lock {#object-lock}

S3 Object Lock is available on all Safespring Storage accounts. It protects a specific version of a file from deletion or overwriting for a period you choose. Enable Object Lock when you create the bucket. You can set a retention period when you upload a file or set a default for new object versions in the bucket. The [retention mode](#lock-modes) determines who can override the lock.

### An extra copy with your backup tool {#extra-copy}

You can use your existing backup tool to send an extra copy to Safespring. Choose a different location from the one you use for your usual backups. Check that your version of the tool supports our S3 endpoint. If you want to lock the copy, check that the tool supports the retention mode and period you need.

Safespring Storage does not automatically back up your buckets or objects. You manage the backups and restores. Make a test backup with your tool and restore a file from it. If you need a locked copy, check that the object version has the retention period you chose.

Read more about [the 3-2-1 backup rule]({{< relref "/solution-brief/immutable-storage.md" >}}). Looking for backup as a service? See [Safespring Backup]({{< relref "/services/backup.md" >}}).

{{< distance >}}

## Where do you want to store your data? {#data-location}

If your data must stay entirely in Sweden or entirely in Norway, specify the country when you order. [S3 endpoints by location](https://docs.safespring.com/storage/getting-started/#connection-details) · [Data processing agreement](/compliance/data_processing_agreement/)

Our information security management system is certified to ISO/IEC 27001. [See the certificate and what it covers]({{< relref "/compliance/iso-27001.md" >}}).

### Standard for applications {#standard}

Choose Standard for files such as images served by a web application or documents that users download frequently. Standard is available in Stockholm and Oslo. Connect your application to the S3 endpoint for your project’s location.

### Archive for larger objects {#archive}

Archive is available in Stockholm (STO2). Choose it for larger files you write once and rarely retrieve, such as video recordings. If you need to retrieve a file within a certain time, test with a file of the size you normally use.

### Object storage in practice

When you watch our [Swedish-language webinar on physical security]({{< relref "/webinar/ta-kontroll/fysisk-sakerhet.md" >}}), the player streams the video from Storage in Stockholm. SciLifeLab uses our object storage to [deliver research data to scientists]({{< relref "/services/case/scilifelab.md" >}}).

{{< distance >}}

## How much does S3 storage cost? {#pricing}

For 30 days of storage, our [prices in Swedish kronor]({{< ref path="/price.md#safespring-storage-s3" lang="sv" >}}) are **SEK 500 per TB** for Standard and **SEK 350 per TB** for Archive, excluding VAT. Data transfer to and from our infrastructure services is included.

[See Storage pricing in euros](/price/#safespring-storage-s3)

{{< distance >}}

## Frequently asked questions {#faq}

{{% accordion id="lock-modes" title="How do Compliance and Governance modes differ?" %}}
In Compliance mode, the retention period applies even to the account owner. No user can shorten it, delete the locked object version or overwrite that version before the period ends. In Governance mode, a user with permission to bypass retention can override the lock. <a href="https://docs.safespring.com/storage/object-locking/">Read the Object Lock guide</a>.
{{% /accordion %}}

{{% accordion title="Can I buy S3 storage without buying Compute?" %}}
Yes. You can run your application in your own environment and buy object storage on its own. <a href="https://docs.safespring.com/storage/getting-started/">Get started with S3</a>.
{{% /accordion %}}

{{% accordion title="Will my S3 tool work with Safespring Storage?" %}}
Check which S3 operations your tool uses against our <a href="https://docs.safespring.com/storage/s3-compatibility/">list of supported operations</a>. Then test writing and reading an object in your chosen location. See our <a href="https://docs.safespring.com/storage/getting-started/#client-configuration-examples">configuration examples for AWS CLI, Cyberduck and other tools</a>.
{{% /accordion %}}

{{< distance >}}

## Discuss your Storage requirements {#contact}

Tell us which tool and version you use, how much data you want to store and where. If you want to lock a copy, tell us the retention mode and how long it should stay locked, for example 30 or 90 days.

{{< contact-form >}}
