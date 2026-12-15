---
section: "Safespring Cloud Platform"
language: "En"
title: "Price List and Calculator"
date: "2023-12-01"
draft: false
tags: ""
showthedate: false
pageimage: ""
intro: "Together we create a safer, and more cost-effective digital infrastructure."
toc: "On this page"
nosidebar: ""
sidebarlinkname: "Watch demo"
sidebarlinkurl: "/demo/compute/"
sidebarlinkname2: "Contact us"
sidebarlinkurl2: "/en/contact"
---
## Download the price calculator
Set up your current environment to see how much you save by moving to Safespring. The price calculator is an Excel file with built-in logic to calculate a monthly cost based on your selections.

{{< price-list language="En" >}}

{{< distance >}}

{{< ingress >}}
See our prices further down on this page or download the price calculator to your computer. The price calculator is an Excel file with built-in logic to calculate a monthly cost based on your choices.
{{< /ingress >}}

The price includes high security—physical, logical, and legal. You also get 24/7 support and access to our self-service portal, where you can manage your instances as needed.

## No Traffic Cost

Safespring does not charge any traffic cost for data sent to or from our services. Traffic cost, or Egress cost as it is also called, is a common lock-in mechanism. Safespring is built on open standards and it is part of our philosophy.

{{< distance >}}

## Safespring Kubernetes Engine

{{< ingress >}}
Safespring Kubernetes Engine provides a managed Kubernetes control plane on Safespring infrastructure.
{{< /ingress >}}

The price below covers Safespring's management of the control plane. Compute instances for control-plane and worker nodes are additional and are billed according to the selected flavors.

| Product ID            | Description                                      |   Per month |
|-----------------------|--------------------------------------------------|------------:|
| PAAS-man-controlplane | Managed control plane                           |    434,63 € |
| PAAS-controlplane     | Unmanaged control plane                         |      0,00 € |

{{< distance >}}

## Safespring Compute

{{< ingress >}}
Flavor is a pre-configured instance of a virtual machine with a specific combination of CPU, RAM, and storage.
{{< /ingress >}}

### Flavors with local NVMe disk
Flavors with local NVMe storage combine 2–32 vCPUs and 4–64 GB RAM with 100–1,000 GB of local storage. Prices start at €0.06 per hour or €42.58 per 30 days.

| Product ID               | vCPU | RAM (GB) |           Local disc (GB) |                   Hourly |                 30 days |
|--------------------------|:----:|:--------:|--------------------------:|-------------------------:|------------------------:|
| FLAVOR-l2. c2 r4. 100    |   2  |     4    |                      100  |                  0,06 €  |                42,58 €  |
| FLAVOR-l2. c2 r4. 500    |   2  |     4    |                      500  |                  0,11 €  |                78,06 €  |
| FLAVOR-l2. c2 r4. 1000   |   2  |     4    |                    1 000  |                  0,17 €  |               122,41 €  |
| FLAVOR-l2. c4 r8. 100    |   4  |     8    |                      100  |                  0,11 €  |                76,28 €  |
| FLAVOR-l2. c4 r8. 500    |   4  |     8    |                      500  |                  0,16 €  |               111,76 €  |
| FLAVOR-l2. c4 r8. 1000   |   4  |     8    |                    1 000  |                  0,22 €  |               156,11 €  |
| FLAVOR-l2. c8 r16. 100   |   8  |    16    |                      100  |                  0,20 €  |               143,69 €  |
| FLAVOR-l2. c8 r16. 500   |   8  |    16    |                      500  |                  0,25 €  |               179,17 €  |
| FLAVOR-l2. c8 r16. 1000  |   8  |    16    |                    1 000  |                  0,31 €  |               223,52 €  |
| FLAVOR-l2. c16 r32. 100  |  16  |    32    |                      100  |                  0,39 €  |               278,52 €  |
| FLAVOR-l2. c16 r32. 500  |  16  |    32    |                      500  |                  0,44 €  |               314,00 €  |
| FLAVOR-l2. c16 r32. 1000 |  16  |    32    |                    1 000  |                  0,50 €  |               358,35 €  |
| FLAVOR-l2. c16 r64. 500  |  16  |    64    |                      500  |                  0,65 €  |               470,11 €  |
| FLAVOR-l2. c32 r64.1000  |  32  |    64    |                    1 000  |                  0,87 €  |               628,00 €  |

### Flavors without local disk
Safespring offers a range of cost-effective virtual machines with varying vCPUs and RAM. Central block storage can be purchased for the instances.

| Product ID         | vCPU | RAM (GB) | Local disc (GB) |                  Hourly |                 30 days |
|--------------------|:----:|:--------:|----------------:|------------------------:|------------------------:|
| FLAVOR-b2. c1 r2   |   1  |     2    |        0        |                 0,02 €  |                16,85 €  |
| FLAVOR-b2. c1 r4   |   1  |     4    |        0        |                 0,04 €  |                26,61 €  |
| FLAVOR-b2. c2 r4   |   2  |     4    |        0        |                 0,05 €  |                33,71 €  |
| FLAVOR-b2. c2 r8   |   2  |     8    |        0        |                 0,07 €  |                53,22 €  |
| FLAVOR-b2 .c4 r8   |   4  |     8    |        0        |                 0,09 €  |                67,41 €  |
| FLAVOR-b2. c4 r16  |   4  |    16    |        0        |                 0,15 €  |               106,44 €  |
| FLAVOR-b2. c8 r16  |   8  |    16    |        0        |                 0,19 €  |               134,82 €  |
| FLAVOR-b2. c8 r32  |   8  |    32    |        0        |                 0,30 €  |               212,88 €  |
| FLAVOR-b2. c16 r32 |  16  |    32    |        0        |                 0,37 €  |               269,65 €  |
| FLAVOR-b2. c16 r64 |  16  |    64    |        0        |                 0,59 €  |               425,76 €  |


### GPU Flavors
GPU instances are designed for workloads that need compute acceleration, such as AI, machine learning, and data analysis. The range includes flavors with A2 and H100 NVL, with or without local NVMe storage. Learn more about [GPU resources for AI and machine learning](/en/services/machine-learning-ai-gpu-resources/).

| Product ID               | vCPU | RAM (GB) | Local Disk (GB) | GPU  | Per Hour | Per 30 Days |
|--------------------------|:----:|:--------:|----------------:|:----:|---------:|------------:|
| FLAVOR-l2.c4r16.125.gA2  | 4    | 16       | 125             | A2   | 0,41 €   | 296,70 €    |
| FLAVOR-l2.c8r32.250.gA2  | 8    | 32       | 250             | A2   | 0,58 €   | 414,23 €    |
| FLAVOR-b2.c4r8.gA2       | 4    | 8        | 0               | A2   | 0,34 €   | 246,59 €    |
| FLAVOR-b2.c8r16.gA2      | 8    | 16       | 0               | A2   | 0,44 €   | 314,00 €    |
| FLAVOR-b2.c28.r176.1xh.100 | 28 | 176      | 0               | H100 | 2,77 €   | 1 995,11 €  |
| FLAVOR-b2.c32.r192.gH100 | 32   | 192      | 0               | H100 NVL | 2,92 €   | 2 130,93 €  |



### Central Block Storage
Central block storage provides three copies of data spread out in a robust CEPH cluster. Get fast and reliable storage with Safespring from only €0.1064 per GB per 30 days.

| Product ID      | Description               |        Hourly        |              30 days |
|-----------------|---------------------------|:--------------------:|---------------------:|
| VOLUME-large    | HDD-backed 3-replica Ceph |            0,0001 €  |            0,1064 €  |
| VOLUME-fast     | SSD-backed 3-replica Ceph |            0,0004 €  |            0,3193 €  |
| VOLUME-snapshot | Snapshot of image         |            0,0001 €  |            0,1064 €  |

{{< distance >}}


## Safespring Storage (S3)

{{< ingress >}}
Safespring offers two tailored S3 products for different storage needs: S3-archive for larger volumes over longer periods and S3-storage for applications that actively use the S3 protocol.
{{< /ingress >}}

| Product ID | Description                                                  |      Per TB for 30 days |
|------------|--------------------------------------------------------------|------------------------:|
| S3-archive | Tailored for larger storage volumes over longer periods.     |                31,05 €  |
| S3-storage | Tailored for applications that actively use the S3 protocol. |               44,35 €   |


{{< distance >}}



## Safespring Backup

{{< ingress >}}
Safespring offers three different backup solutions. Prices per GB start as low as €0.082, providing you with high-quality backup at an affordable price.
{{< /ingress >}}

Safespring Backup offers data reduction technology <sup>1</sup> in the service which typically reduces the data volume between 45%-90%. The price is set per protected GB on the client and per stored GB in the service after deduplication and compression. Additionally, 1TB is included in the fixed monthly price for BAAS-small.

{{% accordion title="Which plan is best?" %}}

<table class="width100" style="margin-bottom:40px;">
    <thead>
        <tr>
            <th>Data Usage (GB)</th>
            <th>Most Cost-effective Service</th>
        </tr>
    </thead>
    <tbody>
    <tr>
        <td>0 - 5 000</td>
        <td>Backup on Demand</td>
    </tr>
    <tr>
        <td>5 001 - 7 000</td>
        <td>Backup Small</td>
    </tr>
    <tr>
        <td>7 001</td>
        <td>Backup Large</td>
    </tr>
</tbody>
</table>

{{% /accordion %}}
{{< accordion-script >}}

| Product ID       |    Fixed monthly price |        Per GB / 30 days |
|------------------|-----------------------:|------------------------:|
| BAAS-on.demand <sup>2</sup> |                    N/A |                 0,22 €  |
| BAAS-small <sup>3</sup>     |                 488 €  |                 0,16 €  |
| BAAS-large <sup>4</sup>     |                 843 €  |                0,08 €   |



## Network and Software

{{< ingress >}}
Safespring offers various software and licenses that can run on top of Safespring's cloud platform.
{{< /ingress >}}

### Network
Safespring offers IPv4 and IPv6 public IP addresses, data traffic (ingress and egress) at no extra cost, Reverse DNS names, and Bring Your Own IP prefixes. In addition, customers can request a quote for their managed load balancers which require their own servers.

| Product ID   |  Type                      | Description                                   | Billing per |         Monthly |
|--------------|----------------------------|-----------------------------------------------|-------------|----------------:|
| NET-publicv4 | IPv4                       | Public                                        | IP-address  |          2,22 € |
| NET-publicv6 | IPv6                       | Public                                        | N/A         |          0,00 € |
| NET-ingress  | Data transfer              |                                               | GB          |          0,00 € |
| NET-egress   | Data transfer              |                                               | GB          |          0,00 € |
| NET-mgn.slb  | Managed SLB                | Load balancers that require their own servers | Instance    | Request a quote |
| NET-rdns     | Reverse DNS names          |                                               | N/A         |          0,00 € |
| NET-byoip    | Bring your own IP prefixes |                                               | N/A         |          0,00 € |

### Software and Licenses
Maximize your infrastructure with software optimized to run on Safespring's platform.

| Product ID        | Description                     | Billing per |         Monthly |
|-------------------|---------------------------------|-------------|----------------:|
| SW-win.ser.2022   | Microsoft Windows Server        | vCPU        |         15,52 € |
| SW-ms.sql.ser     | Microsoft SQL Server standard   | vCPU        |        109,01 € |
| SW-ms.sql.ser.ent | Microsoft SQL Server Enterprise | vCPU        |        422,74 € |

### Platform services

#### Database as a service from Severalnines

With [CCX Cloud](/en/services/database-as-a-service/), you get managed PostgreSQL, MySQL, MariaDB and Valkey databases on Safespring infrastructure. Severalnines provides and manages the service. Your agreement is with Severalnines.

{{< ccx-pricing >}}

#### Other platform services

The prices below are for Elasticsearch, Redis and NATS, separately from CCX Cloud.

| Product ID               | Description           | From per hour |
|--------------------------|-----------------------|--------------:|
| PAAS-man.elasticsearch   | Managed Elasticsearch |       0,18 €  |
| PAAS-man.redis           | Managed Redis         |       0,18 €  |
| PAAS-man.nats            | Managed NATS          |       0,18 €  |

## Support and Consulting Services

{{< ingress >}}
We offer various levels of support for cloud infrastructure. In addition, we offer experienced consultants and project managers at competitive prices.
{{< /ingress >}}

| Product ID       | Description                                                  | Billing per  |                          Monthly |
|------------------|--------------------------------------------------------------|--------------|---------------------------------:|
| SUPPORT-base     | Support for Safespring's services                            | N/A          |                           0,00 € |
| SUPPORT-standard | Access to chat room with support and engineering             | Total volume | 3 % of total volume <sup>5</sup> |
| SUPPORT-premium  | Dedicated Service Manager with quarterly operations meetings | Hour         |                  Request a quote |

### Consulting Services
Access our experienced consultants and project managers to optimize your cloud infrastructure at competitive prices, with junior experts starting at €99.96 per hour and senior experts reaching up to €121.87 per hour.

| Product ID       | Description                                                       | Billing per |    Price |
|------------------|-------------------------------------------------------------------|-------------|---------:|
| PS-consult.jun   | Cloud Infrastructure Consultant, junior expertise level           | Hour        |  99,96 € |
| PS-consult.sen   | Cloud infrastructure Consultant, senior expertise level           | Hour        | 121,87 € |
| PS-cloudarch.jun | Cloud Infrastructure Architect Consultant, junior expertise level | Hour        | 113,27 € |
| PS-cloudarch.sen | Cloud Infrastructure Architect Consultant, senior expertise level | Hour        | 121,87 € |
| PS-pm.jun        | Project Manager, junior expertise level                           | Hour        | 101,03 € |
| PS-pm.sen        | Project Manager, senior expertise level                           | Hour        | 121,87 € |

___

Notes

1. Deduplication is a data reduction done in the service. Depending on the data, it usually varies between 45% -90%
2. The price is per protected GB on the client.
3. The price is per GB stored in the service after deduplication and compression. The fixed monthly price includes 1,000 GB.
4. The price is per GB stored in the service after deduplication and compression.
5. The support fee is charged at 3 % of the total volume with a minimum fee of 133.05 EUR per month.
