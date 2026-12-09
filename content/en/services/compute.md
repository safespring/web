---

title: "Swedish OpenStack IaaS for Regulated Organizations"
language: "en"
documentation: "Compute"
cardtitle: "Compute"
cardicon: "fa-solid fa-server"
cardcolor: "#417DA5"
cardorder: "3"
date: 2022-12-07T13:58:58+01:00
draft: false
intro: "Safespring Compute is a Swedish and European IaaS platform for virtual servers, automation, and scalable infrastructure with data placement in the Nordics and clear control."
cardintro: "Swedish IaaS with robust server capacity, control, and high flexibility."
background: "safespring-compute-background.svg"
form: "no"
sidebarlinkname: "Watch demo"
sidebarlinkurl: "/demo/compute/"
sidebarlinkname2: "Compute Pricing"
sidebarlinkurl2: "/price/#safespring-compute"
socialmedia: "safespring-compute.jpg"
aliases:
  - /services/safespring-cloud-compute/
  - /compute/
  - /safespring-compute/
  - /en/services/compute/
  - /services/compute/
devops: ""
section: "Public Cloud"
megamenu: "yes"
slug: "compute"
---

{{< icon-block-container >}}
    {{< icon-block icon="fa-solid fa-server" text="Central Block Storage" link="#central-block-storage" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-user-lock" text="Data Sovereignty" link="" color="#32cd32" >}}
    {{< icon-block icon="fa-solid fa-lock-open" text="No vendor lock-in" link="" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-chart-line" text="Scalable Infrastructure" link="" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-code" text="Open source" link="" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-cloud-upload-alt" text="99.99% SLA objective" link="#compute-sla" color="#32cd32" >}}
{{< /icon-block-container >}}


## OpenStack-based IaaS in Sweden

{{< ingress >}}
Safespring Compute gives organizations a flexible infrastructure platform for virtual servers, automation, and scalable operations without hyperscaler lock-in.
{{< /ingress >}}

With Safespring, you can create, start, and stop virtual machines in just a few simple steps. It is easy to adapt to your needs thanks to our self-service and complete automation.

### Availability and SLA {#compute-sla}

Compute (IaaS), networking and block storage have a **99.99% monthly uptime objective** under Safespring’s [Service Level Agreement](/compliance/service_level_agreement/). The agreement describes measurement, exclusions and service credits. Exclusions include hardware failures affecting a single compute host. You are responsible for application redundancy and monitoring your own instances.

### Your data is GDPR-secure

We offer the highest level of security and availability with our data centers located within Sweden's borders. Safespring Compute is flexible, automated, and simplifies compliance with data storage laws and regulations. All data is stored on encrypted hard drives.

With Safespring Compute, you gain access to market-leading cloud technology directly from our secure and reliable data centers in Sweden. Your data stays within the country's borders, providing extra data security.

{{< distance >}}

{{% custom-card image="/img/card/safespring-move-from-vmware.svg" cardtitle="Get a free assessment for migrating your VMware workloads to Safespring" %}}
Safespring helps you migrate from VMware to Safespring, free of charge and tailored to your needs. The assessment includes identifying your current VMware products, evaluating automation levels, and creating a proof of concept for migration.

{{< localbutton icon="fa fa-external-link" text="Start the assessment" link="https://next.safespring.com/apps/forms/s/miJx5AFAb988X5EjwCLF5LGd" >}}

{{% /custom-card %}}

{{< distance >}}

### Collaborate effectively with Safespring Compute
Our service makes collaboration between departments or groups easier, simplifies IT management, and adds efficiency to your organization.


### Built on open source
Safespring Compute is built on Open Source, allowing companies and organizations to share product development and innovation. This benefits all parties - companies, organizations, and end users.

{{% accordion title="VPN services" %}}

With Safespring Compute, you can strengthen your organization with robust and flexible VPN options like WireGuard and ZeroTier. Our automated solution for WireGuard VPN servers provides a secure and efficient starting point for accessing private networks from any location, perfect for companies that require remote access and high data privacy. WireGuard offers a streamlined and easy-to-configure VPN architecture that ensures your company data is secure and accessible regardless of where your employees are.

For organizations seeking an even more scalable VPN solution, ZeroTier is an excellent alternative. With ZeroTier, you can easily create virtual networks with encrypted tunnels that enable secure and immediate communication between nodes globally. This platform is ideal for quick configuration and easy scalability without the need for traditional VPN hardware or complex installation processes.

At Safespring, we are proud to offer these advanced VPN capabilities integrated directly into our Compute platform. With just a few clicks, you can configure and deploy a complete VPN solution that supports both WireGuard and ZeroTier, ensuring that your organization always has access to secure and flexible network options.

[Read more in our documentation](https://docs.safespring.com/compute/vpn/).

{{% /accordion %}}


## Central block storage

{{< ingress >}}
Our centralized block storage offers secure and flexible storage capacity that is separate from the nodes where your instances run.
{{< /ingress >}}

This enables high availability and reliability. Through a distributed Ceph cluster, we can guarantee optimal performance and scalability for your specific needs. Our block storage options come in two variants, adapted for different use cases: FAST and LARGE.

{{< icon-block-horisontal color="#195F8C" icon="fas fa-rocket" text="FAST" description="Our FAST storage is optimized for performance and designed for applications that require low latency and high IOPS (Input/Output Operations Per Second). It is ideal for databases, virtual machines, and other performance-critical applications that require fast response times and reliable availability." >}}
{{< icon-block-horisontal color="#195F8C" icon="fas fa-hdd" text="LARGE" description="LARGE storage is designed to offer cost-effective block storage with high capacity. It is the perfect choice for applications where storage capacity is prioritized over performance, such as archiving, backups, and handling large datasets where cost per gigabyte is a decisive factor." >}}
{{< distance >}}

{{< video "https://s3.sto1.safedc.net/a489f53964f14fe897308b4243d7138d:processedvideos/safespring-demo-instans-svenska/master.m3u8" "/img/card/safespring-demo-instans-svenska.webp" >}}
{{< distance >}}

{{< horisontal-card image="/img/card/safespring-image.svg" cardtitle="The NIS 2 Directive" link="/gdpr" linktext="Safespring security" text="The NIS 2 Directive expands the requirements for companies in critical sectors to implement risk management strategies, ensure incident management and continuity, and guarantee supply chain security." >}}


## OpenStack and Kubernetes

If you need infrastructure in your own data center, explore [Safespring On-Premise Cloud]({{< relref "/services/managed-infrastructure.md" >}}).

OpenStack and Kubernetes make it easy to automate and scale your application setup. No matter where you choose to run your applications, Safespring can offer a unified and smooth solution.

Although our platform is based on open source and Linux, we also support Windows on our virtual machines. Safespring works with CloudBase to offer ready-to-use Windows images, so you can get started quickly.

{{< readfile "What is IaaS?" "/content/en/read-more/iaas-vs-colocation.md" >}}


{{< distance >}}

{{< horisontal-card image="/img/card/safespring-scaleut_use-case-ebba.webp" cardtitle="Ebba from Scaleout explains the importance of handling sensitive data" linkref="/services/case/scaleout.md" linktext="Read Use Case" text="“Because machine learning and AI initiatives of this kind require handling large amounts of sensitive data, it is important for companies to have control and be able to rely on a trusted provider with high data security and integrity.”" >}}
