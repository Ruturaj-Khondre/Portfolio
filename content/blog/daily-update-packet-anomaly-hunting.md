---
title: "Daily Log: Hunting Packet Anomalies & Lateral Movement"
date: "2026-12-25"
excerpt: "Field notes from tonight's lab session: spotting stealthy east-west traffic, triaging half-open SYN bursts, and slicing PCAP captures with Scapy and Wireshark."
tags: ["Daily Update", "Packet Analysis", "Threat Hunting"]
coverImage: "/darknet/blog-packet-hunting.jpg"
author: "Ruturaj Khondre"
---

## Quiet Networks Hide Loud Footprints

Most breaches do not announce themselves at the perimeter firewall. Once an attacker lands on a single internal host, the real story unfolds quietly in **east-west traffic**—ARP sweeps, odd SMB beacons, and half-open TCP probes jumping across subnets.

Tonight's daily update captures the workflow I used in my home lab to baseline normal chatter and isolate anomalous packet bursts before they turn into full lateral movement.

## 1. Establish the Noise Floor

Before hunting anomalies, I filtered out expected broadcast traffic so genuine beacons stand out immediately in Wireshark:

*   Suppress routine DHCP renewals and mDNS noise during initial triage.
*   Sort conversations by **Bytes** and **Packets/sec** to surface quiet, repetitive intervals.
*   Flag asymmetric flows where a host sends thousands of `SYN` packets with near-zero `ACK` completions.

## 2. Quick Triage with Scapy

When a PCAP grows past a few hundred megabytes, GUI clicking slows everything down. A short Python triage pass lets me surface suspicious scanners in seconds:

```python
from collections import Counter
from scapy.all import rdpcap, IP, TCP

packets = rdpcap("east_west_capture.pcap")
syn_sources = Counter()

for pkt in packets:
    if pkt.haslayer(IP) and pkt.haslayer(TCP):
        flags = pkt[TCP].flags
        # Half-open SYN without ACK
        if flags == "S":
            syn_sources[pkt[IP].src] += 1

for src, count in syn_sources.most_common(5):
    print(f"[ALERT] {src} -> {count} unanswered SYN probes")
```

## 3. Correlating Timing & Ports

Raw volume alone creates false positives. What gave away the simulated intrusion tonight was **rhythm**:

> "A legitimate service retries with jitter and backs off. A lazy beacon knocks on the door like a metronome."

By grouping destination ports per source IP over 60-second windows, a single compromised workstation lighting up ports `22`, `445`, `3389`, and `8080` popped straight to the top of the report.

## Next Log

Tomorrow I am piping these anomaly counters directly into my [Automated Network Security Scanner](/projects/network-security-scanner) alerts so suspicious lateral probes trigger real-time notifications instead of waiting for manual PCAP review.
