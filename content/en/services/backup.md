---
title: "Backup as a service in Sweden"
language: "En"
documentation: "Backup"
cardtitle: "Backup"
cardicon: "fa-solid fa-cloud-arrow-up"
cardcolor: "#29a929"
cardorder: "6"
date: 2022-12-22T13:58:58+01:00
draft: false
intro: "Back up your servers to Swedish data centers with Safespring Backup. You can restore individual files or entire servers. Regular restore tests are available as a separate service."
cardintro: "Server backups in Sweden with ransomware protection and a self-service portal."
background: "safespring-backup-background.svg"
form: "yes"
sidebarlinkname: "Watch demo (Swedish)"
sidebarlinkurl: "/demo/backup/"
sidebarlinkname2: "Backup pricing"
sidebarlinkurl2: "/en/price/#safespring-backup"
socialmedia: "safespring-backup.jpg"
section: "Public Cloud"
megamenu: "yes"
metatitle: "Backup as a service in Sweden | Safespring Backup"
sidebartext: "I’m Fredric Wallsten. Get in touch if you have any questions about Safespring Backup."
sidebarimage: "safespring-fredric.webp"
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
---

{{< icon-block-container >}}
    {{< icon-block icon="fa-solid fa-clock-rotate-left" text="Restore tests" link="#restore-tests" color="#32cd32" >}}
    {{< icon-block icon="fa-solid fa-server" text="Swedish data centers" link="#how-it-works" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-lock" text="Locked backups" link="#ransomware" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-code" text="Portal and API" link="#departments" color="#FA690F" >}}
    {{< icon-block icon="fa-solid fa-chart-pie" text="Costs by department" link="#departments" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-cloud-arrow-down" text="No egress fees" link="#pricing" color="#3C9BCD" >}}
{{< /icon-block-container >}}

## How Safespring Backup works {#how-it-works}

Safespring is a Swedish company that runs its backup service in Swedish data centers. You don’t need your own backup server. Install a client on each server you want to protect and choose a backup schedule.

The service uses IBM Spectrum Protect. After the first backup of a file system, the client copies only new and modified files. You can choose from several retention policies. Options include different retention periods and limits on the number of versions kept per file.

If you run your servers in your own data center, Safespring stores your backups separately from your production environment.

You can restore an entire server to different physical hardware or to a new virtual machine, for example in Safespring Compute.

### Encryption on your server and in the data center

We encrypt your data in transit and on disk in the data center. You can also configure the client to encrypt all files or selected folders before they leave your server. [Learn about encryption and key management](https://docs.safespring.com/backup/howto/encryption/).

### How locked backups protect against ransomware {#ransomware}

The client on your server can’t delete locked backups during the retention period, even if an attacker takes control of the server. If you still have a backup from before the attack, you can use it to restore your files.

## Check that you can restore your backups {#restore-tests}

A restore test lets you check that a backup is usable and measure how long it takes to restore your data.

Safespring offers automated restore tests as a separate service. You choose which servers to include, how often to run the tests and whether to test all files or a sample.

We check that the restored files are readable and send you a report. You can compare the time it took to restore the data with how long your organization can operate without the server.

## Track backups and costs by department {#departments}

Use the web portal to add servers and create user accounts. Roles determine what each user can do. For example, you can limit a department administrator’s access to that department’s servers.

You can see which backups succeeded and schedule reports for the people who monitor them.

![Safespring Backup portal](/img/safespring-backup-portal.webp)

Use the REST API to automate server registration. You can also retrieve usage data by department and use it to allocate costs in your accounting system.

## See how a restore test works

In this Swedish-language video, Gabriel and Christian discuss restore tests at 1:30 and cost allocation at 5:57.

{{< video "https://s3.sto1.safedc.net/a489f53964f14fe897308b4243d7138d:processedvideos/demo-backup-2/master.m3u8" "/img/webinar/thumbnails/demo-backup-2.webp" >}}

[Watch all three Safespring Backup videos in Swedish](/demo/backup/)

## How much does Safespring Backup cost? {#pricing}

With BAAS-on.demand, you pay per gigabyte of data protected on your server. BAAS-small and BAAS-large have a fixed monthly fee plus a charge per gigabyte stored. The BAAS-small monthly fee includes 1,000 GB of storage.

Safespring charges no data transfer fees when you restore data, regardless of how much you restore.

[Compare Safespring Backup prices](/en/price/#safespring-backup)

## Already using a backup tool?

You can use your existing backup tool to store an extra copy in another location with [Safespring Storage](/en/services/storage/#extra-copy). First, check that your version of the tool supports Safespring’s S3 endpoint. With Storage, you’re responsible for copying and restoring your data.
