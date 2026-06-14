import React, { useState, useMemo } from 'react';
import {
  Shield, AlertTriangle, AlertCircle, CheckCircle, XCircle,
  TrendingUp, TrendingDown, Globe, Server, Database, Package,
  Skull, Key, Eye, Lock, Search, ChevronUp, ChevronDown,
  Clock, Calendar, Activity, Layers, Users, ShieldAlert, Bug,
  Zap, Network, Monitor, ExternalLink, Filter, RefreshCw, Info,
  BarChart2
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

// ============================================================
// REFERENCE DATA
// ============================================================

const TODAY = new Date('2026-06-14');
const TODAY_STR = '2026-06-14';

const slaBreached = (deadline) => deadline && new Date(deadline) < TODAY;

const daysSince = (dateStr) =>
  Math.floor((TODAY - new Date(dateStr)) / 86400000);

// ============================================================
// SEED DATA — VULNERABILITY INTELLIGENCE
// ============================================================

const VULN_DATA = [
  { id:'V001', cve:'CVE-2023-26360', cvss:9.8, epss:0.974, product:'Adobe ColdFusion 2021', version:'2021.0.0', team:'IOps',    priority:'P1', status:'Open',          kev:true,  seol:true,  discovered:'2026-04-01', slaDeadline:'2026-04-15' },
  { id:'V002', cve:'CVE-2024-20767', cvss:7.4, epss:0.851, product:'Adobe ColdFusion 2021', version:'2021.0.0', team:'IOps',    priority:'P1', status:'Open',          kev:false, seol:true,  discovered:'2026-05-01', slaDeadline:'2026-05-31' },
  { id:'V003', cve:'CVE-2024-7347',  cvss:8.1, epss:0.721, product:'Nginx',                 version:'1.18.0',   team:'IOps',    priority:'P1', status:'In Remediation', kev:false, seol:false, discovered:'2026-05-10', slaDeadline:'2026-06-09' },
  { id:'V004', cve:'CVE-2024-38475', cvss:9.1, epss:0.883, product:'Apache HTTP Server',    version:'2.4.51',   team:'IOps',    priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-04-20', slaDeadline:'2026-05-04' },
  { id:'V005', cve:'CVE-2024-31228', cvss:7.5, epss:0.652, product:'Redis',                 version:'6.2.6',    team:'IOps',    priority:'P2', status:'Open',          kev:false, seol:false, discovered:'2026-05-15', slaDeadline:'2026-06-14' },
  { id:'V006', cve:'CVE-2024-38875', cvss:7.5, epss:0.714, product:'Django',                version:'4.1.13',   team:'AppDev', priority:'P1', status:'In Remediation', kev:false, seol:false, discovered:'2026-05-20', slaDeadline:'2026-06-19' },
  { id:'V007', cve:'CVE-2024-27316', cvss:7.5, epss:0.681, product:'Apache HTTP Server',    version:'2.4.51',   team:'IOps',    priority:'P1', status:'Open',          kev:false, seol:false, discovered:'2026-05-05', slaDeadline:'2026-06-04' },
  { id:'V008', cve:'CVE-2024-4577',  cvss:9.8, epss:0.943, product:'PHP',                   version:'8.1.22',   team:'IOps',    priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-04-15', slaDeadline:'2026-04-29' },
  { id:'V009', cve:'CVE-2024-6387',  cvss:8.1, epss:0.891, product:'OpenSSH',               version:'8.9p1',    team:'IOps',    priority:'P1', status:'Resolved',      kev:true,  seol:false, discovered:'2026-04-10', slaDeadline:'2026-04-24' },
  { id:'V010', cve:'CVE-2024-3094',  cvss:10.0,epss:0.991, product:'XZ Utils',              version:'5.6.0',    team:'IOps',    priority:'P1', status:'Resolved',      kev:true,  seol:false, discovered:'2026-03-29', slaDeadline:'2026-04-12' },
  { id:'V011', cve:'CVE-2025-0282',  cvss:9.0, epss:0.912, product:'Ivanti Connect Secure', version:'22.7R2',   team:'Security',priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-03-15', slaDeadline:'2026-03-29' },
  { id:'V012', cve:'CVE-2024-1709',  cvss:10.0,epss:0.988, product:'ConnectWise ScreenConnect',version:'23.9.7',team:'Security',priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-03-10', slaDeadline:'2026-03-24' },
  { id:'V013', cve:'CVE-2024-21413', cvss:9.8, epss:0.967, product:'Microsoft Outlook',     version:'2019',     team:'IOps',    priority:'P1', status:'Resolved',      kev:true,  seol:false, discovered:'2026-04-01', slaDeadline:'2026-04-15' },
  { id:'V014', cve:'CVE-2024-49039', cvss:8.8, epss:0.876, product:'Windows Server',        version:'2022',     team:'IOps',    priority:'P1', status:'In Remediation', kev:true,  seol:false, discovered:'2026-05-25', slaDeadline:'2026-06-08' },
  { id:'V015', cve:'CVE-2024-29824', cvss:9.8, epss:0.971, product:'Ivanti EPM',            version:'2022 SU5', team:'Security',priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-04-05', slaDeadline:'2026-04-19' },
  { id:'V016', cve:'CVE-2024-23113', cvss:9.8, epss:0.955, product:'Fortinet FortiOS',      version:'7.2.4',    team:'Security',priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-04-25', slaDeadline:'2026-05-09' },
  { id:'V017', cve:'CVE-2024-8963',  cvss:9.1, epss:0.924, product:'Ivanti CSA',            version:'4.6',      team:'Security',priority:'P1', status:'Open',          kev:true,  seol:true,  discovered:'2026-05-01', slaDeadline:'2026-05-15' },
  { id:'V018', cve:'CVE-2024-36401', cvss:9.8, epss:0.963, product:'GeoServer',             version:'2.23.4',   team:'AppDev', priority:'P2', status:'Open',          kev:true,  seol:false, discovered:'2026-05-20', slaDeadline:'2026-06-19' },
  { id:'V019', cve:'CVE-2024-37085', cvss:6.8, epss:0.523, product:'VMware ESXi',           version:'8.0 U2c',  team:'IOps',    priority:'P2', status:'In Remediation', kev:true,  seol:false, discovered:'2026-06-01', slaDeadline:'2026-09-01' },
  { id:'V020', cve:'CVE-2024-45519', cvss:9.8, epss:0.972, product:'Zimbra',                version:'9.0.0',    team:'IOps',    priority:'P1', status:'Open',          kev:true,  seol:false, discovered:'2026-04-08', slaDeadline:'2026-04-22' },
];

// ============================================================
// SEED DATA — BREACH INTELLIGENCE
// ============================================================

const BREACH_DATA = [
  { id:'B001', headline:'Adobe ColdFusion Zero-Day Actively Exploited by Nation-State Actors', source:'CISA',               product:'Adobe ColdFusion 2021', date:'2026-06-10', severity:'Critical', url:'#', summary:'CISA adds CVE-2023-26360 to KEV catalog following confirmed exploitation by APT group. ColdFusion 2021 is end-of-life with no available patches.' },
  { id:'B002', headline:'Ivanti Releases Emergency Patch for Actively Exploited Connect Secure Flaw', source:'BleepingComputer', product:'Ivanti Connect Secure',  date:'2026-06-08', severity:'Critical', url:'#', summary:'CVE-2025-0282 exploited in the wild; thousands of appliances backdoored globally with SPAWN malware post-exploitation.' },
  { id:'B003', headline:'GitHub Personal Access Token Exposure Affects Thousands of Repositories', source:'DarkReading',      product:'GitHub',                date:'2026-06-07', severity:'High',     url:'#', summary:'Mass scraping campaign identifies hardcoded PATs in public repos. Tokens traced to CI/CD pipelines at multiple organisations.' },
  { id:'B004', headline:'Salesforce Communities Data Exposure: Customer PII Accessible via Guest User API', source:'Cybersecurity News',product:'Salesforce',      date:'2026-06-05', severity:'High',     url:'#', summary:'Misconfigured Salesforce Communities expose PII via unauthenticated API endpoints. Over 100 organisations affected.' },
  { id:'B005', headline:'Entra ID Conditional Access Bypass Used in Business Email Compromise Campaigns', source:'DarkReading',      product:'Microsoft Entra ID',   date:'2026-06-03', severity:'Critical', url:'#', summary:'AiTM phishing bypasses MFA on Entra ID tenants targeting financial and professional services sectors.' },
  { id:'B006', headline:'Nginx Memory Disclosure Flaw Exploited Against CDN Infrastructure', source:'BleepingComputer', product:'Nginx',                 date:'2026-06-01', severity:'High',     url:'#', summary:'CVE-2024-7347 exploitation confirmed in production CDN environments. Attackers extracting TLS session data and routing tables.' },
  { id:'B007', headline:'Joomla 3.x End-of-Life Installations Hit in Mass Webshell Injection Campaign', source:'Cybersecurity News',product:'Joomla',               date:'2026-05-28', severity:'Critical', url:'#', summary:'Automated scanning campaign compromises Joomla 3.x instances. Over 15,000 sites hit with webshell injection including government portals.' },
  { id:'B008', headline:'Unauthenticated Redis Servers Found in Fortune 500 Networks via Internet Scan', source:'DarkReading',      product:'Redis',                 date:'2026-05-25', severity:'High',     url:'#', summary:'Redis instances bound to 0.0.0.0 without AUTH in enterprise networks. Attackers using SLAVEOF command to exfiltrate full database contents.' },
  { id:'B009', headline:'Apache HTTP Server Flaw Chained with Log4Shell in Active Nation-State Campaign', source:'CISA',               product:'Apache HTTP Server',    date:'2026-05-20', severity:'Critical', url:'#', summary:'Nation-state actors chain CVE-2024-38475 with Log4j for full server compromise. CISA issues emergency directive for federal agencies.' },
  { id:'B010', headline:'Django URL Validator ReDoS Proof-of-Concept Published — Patch Now', source:'BleepingComputer', product:'Django',                date:'2026-05-15', severity:'Watch',    url:'#', summary:'PoC released for CVE-2024-38875 Django URL validation bug. Potential denial-of-service impact on high-traffic Django applications.' },
];

// ============================================================
// SEED DATA — EXPLOIT INTELLIGENCE
// ============================================================

const EXPLOIT_DATA = [
  { id:'E001', cve:'CVE-2023-26360', product:'Adobe ColdFusion 2021', exploitType:'Weaponized',        datePublished:'2026-05-01', epss:0.974, seol:true,  source:'Metasploit + ExploitDB', description:'Full Metasploit module with reverse shell payload. SEoL product — no patch available.' },
  { id:'E002', cve:'CVE-2024-4577',  product:'PHP',                   exploitType:'Weaponized',        datePublished:'2026-04-20', epss:0.943, seol:false, source:'Metasploit',             description:'Metasploit module for PHP CGI argument injection via Windows UTF-8 encoding bypass.' },
  { id:'E003', cve:'CVE-2024-38475', product:'Apache HTTP Server',    exploitType:'PoC',               datePublished:'2026-05-10', epss:0.883, seol:false, source:'ExploitDB',              description:'Public PoC demonstrating mod_rewrite path traversal. Widely applicable configuration.' },
  { id:'E004', cve:'CVE-2024-6387',  product:'OpenSSH',               exploitType:'Weaponized',        datePublished:'2026-04-15', epss:0.891, seol:false, source:'ExploitDB + GitHub',     description:'regreSSHion weaponized exploit. Race condition RCE requiring ~6 hours sustained attempt.' },
  { id:'E005', cve:'CVE-2024-31228', product:'Redis',                 exploitType:'PoC',               datePublished:'2026-05-20', epss:0.652, seol:false, source:'GitHub',                 description:'PoC for Redis LMPOP DoS. Unauthenticated if Redis is exposed without AUTH requirement.' },
  { id:'E006', cve:'CVE-2025-0282',  product:'Ivanti Connect Secure', exploitType:'Weaponized',        datePublished:'2026-03-20', epss:0.912, seol:false, source:'Metasploit',             description:'Weaponized exploit deployed by SPAWN malware operator. Pre-auth RCE via fgfmd stack overflow.' },
  { id:'E007', cve:'CVE-2024-7347',  product:'Nginx',                 exploitType:'PoC',               datePublished:'2026-05-30', epss:0.721, seol:false, source:'ExploitDB',              description:'PoC for Nginx mp4 module out-of-bounds read. Can leak memory including TLS keys.' },
  { id:'E008', cve:'CVE-2024-36401', product:'GeoServer',             exploitType:'Weaponized',        datePublished:'2026-05-25', epss:0.963, seol:false, source:'Metasploit + ExploitDB', description:'Multiple weaponized exploits for GeoServer OGC filter evaluation RCE. Active in cryptomining campaigns.' },
];

// ============================================================
// SEED DATA — EXPOSURE INTELLIGENCE
// ============================================================

const EXPOSURE_DATA = [
  { id:'A001', product:'Adobe ColdFusion 2021', hostname:'csf-prod-01.k2u.internal',       ip:'10.0.1.45',    port:8500, protocol:'HTTPS', tier:'P1', internetFacing:false, team:'IOps',    lastSeen:'2026-06-14', seol:true,  openFindings:4, environment:'PROD' },
  { id:'A002', product:'Nginx',                 hostname:'nginx-lb-01.k2united.com',        ip:'203.0.113.10', port:443,  protocol:'HTTPS', tier:'P1', internetFacing:true,  team:'IOps',    lastSeen:'2026-06-14', seol:false, openFindings:3, environment:'PROD' },
  { id:'A003', product:'Nginx',                 hostname:'nginx-lb-02.k2united.com',        ip:'203.0.113.11', port:443,  protocol:'HTTPS', tier:'P1', internetFacing:true,  team:'IOps',    lastSeen:'2026-06-14', seol:false, openFindings:3, environment:'PROD' },
  { id:'A004', product:'Apache HTTP Server',    hostname:'careersafe-web-01.careersafe.com',ip:'203.0.113.50', port:443,  protocol:'HTTPS', tier:'P1', internetFacing:true,  team:'IOps',    lastSeen:'2026-06-13', seol:false, openFindings:5, environment:'PROD' },
  { id:'A005', product:'Joomla',                hostname:'careersafe.com',                  ip:'203.0.113.50', port:443,  protocol:'HTTPS', tier:'P1', internetFacing:true,  team:'IOps',    lastSeen:'2026-06-14', seol:true,  openFindings:7, environment:'PROD' },
  { id:'A006', product:'Redis',                 hostname:'redis-cache-01.k2u.internal',     ip:'10.0.2.10',    port:6379, protocol:'TCP',   tier:'P1', internetFacing:false, team:'IOps',    lastSeen:'2026-06-14', seol:false, openFindings:2, environment:'PROD' },
  { id:'A007', product:'Django',                hostname:'ocp-api-prod.k2united.com',       ip:'203.0.113.75', port:443,  protocol:'HTTPS', tier:'P1', internetFacing:true,  team:'AppDev', lastSeen:'2026-06-14', seol:false, openFindings:2, environment:'PROD' },
  { id:'A008', product:'PostgreSQL',            hostname:'pg-primary-01.k2u.internal',      ip:'10.0.3.5',     port:5432, protocol:'TCP',   tier:'P1', internetFacing:false, team:'IOps',    lastSeen:'2026-06-14', seol:false, openFindings:1, environment:'PROD' },
  { id:'A009', product:'OpenSSH',               hostname:'bastion-01.k2u.internal',         ip:'10.0.0.5',     port:22,   protocol:'SSH',   tier:'P1', internetFacing:true,  team:'IOps',    lastSeen:'2026-06-14', seol:false, openFindings:0, environment:'PROD' },
  { id:'A010', product:'Nginx',                 hostname:'k2share-prod.k2united.com',       ip:'203.0.113.90', port:443,  protocol:'HTTPS', tier:'P2', internetFacing:true,  team:'IOps',    lastSeen:'2026-06-12', seol:false, openFindings:2, environment:'PROD' },
  { id:'A011', product:'Django',                hostname:'csx-api-sit.k2u.internal',        ip:'10.1.1.20',    port:8080, protocol:'HTTP',  tier:'P2', internetFacing:false, team:'AppDev', lastSeen:'2026-06-10', seol:false, openFindings:3, environment:'SIT'  },
  { id:'A012', product:'MySQL',                 hostname:'mysql-legacy-01.k2u.internal',    ip:'10.0.3.20',    port:3306, protocol:'TCP',   tier:'P2', internetFacing:false, team:'IOps',    lastSeen:'2026-05-10', seol:true,  openFindings:5, environment:'PROD' },
];

// ============================================================
// SEED DATA — SUPPLY CHAIN INTELLIGENCE
// ============================================================

const SC_DATA = [
  { id:'SC001', package:'num2words',    ecosystem:'Python', version:'0.5.14', cve:'MAL-2025-6794',   severity:'Critical', system:'OCP',  team:'AppDev', malicious:true,  description:'Malicious payload: exfiltrates environment variables and AWS credentials to attacker C2.' },
  { id:'SC002', package:'django',       ecosystem:'Python', version:'4.1.13', cve:'CVE-2024-38875',  severity:'High',     system:'OCP',  team:'AppDev', malicious:false, description:'URL validator ReDoS allowing denial of service on affected endpoints.' },
  { id:'SC003', package:'django',       ecosystem:'Python', version:'4.1.13', cve:'CVE-2024-38875',  severity:'High',     system:'CSX',  team:'AppDev', malicious:false, description:'URL validator ReDoS allowing denial of service on affected endpoints.' },
  { id:'SC004', package:'django-allauth',ecosystem:'Python',version:'0.54.0', cve:'CVE-2024-45188',  severity:'Medium',   system:'OCP',  team:'AppDev', malicious:false, description:'Reflected XSS in OAuth2 callback handler.' },
  { id:'SC005', package:'pyjwt',        ecosystem:'Python', version:'2.6.0',  cve:'CVE-2024-33663',  severity:'High',     system:'CSX',  team:'AppDev', malicious:false, description:'Algorithm confusion allowing JWT token forgery with RSA public keys.' },
  { id:'SC006', package:'pyjwt',        ecosystem:'Python', version:'2.6.0',  cve:'CVE-2024-33663',  severity:'High',     system:'OCP',  team:'AppDev', malicious:false, description:'Algorithm confusion allowing JWT token forgery with RSA public keys.' },
  { id:'SC007', package:'Pillow',       ecosystem:'Python', version:'9.5.0',  cve:'CVE-2023-50447',  severity:'High',     system:'QE',   team:'AppDev', malicious:false, description:'Arbitrary code execution via crafted image in ImageMath.eval().' },
  { id:'SC008', package:'cryptography', ecosystem:'Python', version:'41.0.4', cve:'CVE-2024-26130',  severity:'High',     system:'CSX',  team:'AppDev', malicious:false, description:'NULL pointer dereference in PKCS12 parsing causes crash.' },
  { id:'SC009', package:'setuptools',   ecosystem:'Python', version:'68.0.0', cve:'CVE-2024-6345',   severity:'Critical', system:'OCP',  team:'AppDev', malicious:false, description:'Remote code execution via malicious URL in package_index.' },
  { id:'SC010', package:'lodash',       ecosystem:'Node',   version:'4.17.20',cve:'CVE-2021-23337',  severity:'High',     system:'CSX',  team:'AppDev', malicious:false, description:'Prototype pollution via command injection in lodash template function.' },
  { id:'SC011', package:'axios',        ecosystem:'Node',   version:'1.4.0',  cve:'CVE-2024-39338',  severity:'Medium',   system:'OCP',  team:'AppDev', malicious:false, description:'Server-side request forgery via protocol-relative URL handling.' },
  { id:'SC012', package:'express',      ecosystem:'Node',   version:'4.18.2', cve:'CVE-2024-29041',  severity:'Medium',   system:'CSX',  team:'AppDev', malicious:false, description:'Open redirect via malformed URL passed to res.location().' },
  { id:'SC013', package:'webpack',      ecosystem:'Node',   version:'5.88.1', cve:'CVE-2024-43788',  severity:'Medium',   system:'QE',   team:'AppDev', malicious:false, description:'DOM clobbering gadget enabling XSS in auto-generated webpack runtime.' },
  { id:'SC014', package:'ip',           ecosystem:'Node',   version:'2.0.0',  cve:'CVE-2024-29415',  severity:'High',     system:'CSX',  team:'AppDev', malicious:false, description:'Incorrect IP address check allows SSRF via 0x notation bypass.' },
  { id:'SC015', package:'tar',          ecosystem:'Node',   version:'6.1.15', cve:'CVE-2024-28863',  severity:'Medium',   system:'OCP',  team:'AppDev', malicious:false, description:'Denial of service via infinite loop in path parsing.' },
  { id:'SC016', package:'semver',       ecosystem:'Node',   version:'7.3.8',  cve:'CVE-2022-25883',  severity:'High',     system:'QE',   team:'AppDev', malicious:false, description:'Regular expression denial of service in semver version string parsing.' },
  { id:'SC017', package:'requests',     ecosystem:'Python', version:'2.28.2', cve:'CVE-2024-35195',  severity:'Medium',   system:'CSF',  team:'AppDev', malicious:false, description:'Certificate verification failure on redirect with custom URL scheme.' },
  { id:'SC018', package:'torch',        ecosystem:'Python', version:'2.1.0',  cve:'CVE-2024-31583',  severity:'Critical', system:'QE',   team:'AppDev', malicious:false, description:'Deserialization RCE via crafted model file loaded with torch.load().' },
];

// ============================================================
// SEED DATA — DARK WEB / CREDENTIAL MONITORING
// ============================================================

const DW_DATA = [
  { id:'DW001', alertType:'Credential Dump',   platform:'Microsoft Entra ID', dateDetected:'2026-06-12', severity:'Critical', status:'Investigating', affectedUsers:247, description:'K2United employee credentials found in Telegram channel dump. Mix of M365 and Entra ID passwords. Source: RansomHub affiliate leak.' },
  { id:'DW002', alertType:'API Key Exposure',  platform:'GitHub',             dateDetected:'2026-06-10', severity:'Critical', status:'New',           affectedUsers:3,   description:'Three K2United GitHub PATs with repo:write scope detected in public pastebin and dark web forum. Tokens appear active.' },
  { id:'DW003', alertType:'Session Token',     platform:'Salesforce',         dateDetected:'2026-06-08', severity:'High',     status:'Investigating', affectedUsers:12,  description:'Salesforce session cookies for K2United org detected in stealer log bundle. Includes admin session tokens sold on darknet marketplace.' },
  { id:'DW004', alertType:'Password Spray',    platform:'Microsoft Entra ID', dateDetected:'2026-06-05', severity:'High',     status:'Resolved',      affectedUsers:0,   description:'Large-scale password spray targeting K2United M365 tenant detected and blocked. 1,847 attempts blocked by Entra ID Smart Lockout.' },
  { id:'DW005', alertType:'Credential Dump',   platform:'Keeper Security',    dateDetected:'2026-05-30', severity:'High',     status:'Resolved',      affectedUsers:8,   description:'Stale Keeper Security vault export containing K2United shared credentials circulating in closed forum. Credentials rotated.' },
  { id:'DW006', alertType:'API Key Exposure',  platform:'Django-allauth',     dateDetected:'2026-05-25', severity:'Medium',   status:'Resolved',      affectedUsers:0,   description:'OAuth2 client secrets for K2United SSO integrations found in decommissioned public repo. Secrets invalidated and rotated.' },
];

// ============================================================
// SEED DATA — ATTACK SURFACE MONITORING
// ============================================================

const AS_DATA = [
  { id:'AS001', asset:'K2United Main Portal',        assetType:'Web App',  product:'Nginx',                 environment:'PROD',  lastScan:'2026-06-14', openFindings:3, highestSeverity:'High',     team:'IOps',    riskScore:72, internetFacing:true  },
  { id:'AS002', asset:'OCP Platform API',            assetType:'API',      product:'Django',                environment:'PROD',  lastScan:'2026-06-14', openFindings:5, highestSeverity:'High',     team:'AppDev', riskScore:68, internetFacing:true  },
  { id:'AS003', asset:'CSX Customer Portal',         assetType:'Web App',  product:'Django',                environment:'PROD',  lastScan:'2026-06-13', openFindings:4, highestSeverity:'High',     team:'AppDev', riskScore:65, internetFacing:true  },
  { id:'AS004', asset:'CareerSafe Training Portal',  assetType:'Web App',  product:'Joomla',                environment:'PROD',  lastScan:'2026-06-14', openFindings:7, highestSeverity:'Critical', team:'IOps',    riskScore:91, internetFacing:true  },
  { id:'AS005', asset:'CSF Admin Interface',         assetType:'Web App',  product:'Adobe ColdFusion 2021', environment:'PROD',  lastScan:'2026-06-10', openFindings:6, highestSeverity:'Critical', team:'IOps',    riskScore:97, internetFacing:false },
  { id:'AS006', asset:'K2Share Document Platform',   assetType:'Web App',  product:'Nginx',                 environment:'PROD',  lastScan:'2026-06-12', openFindings:2, highestSeverity:'Medium',   team:'IOps',    riskScore:45, internetFacing:true  },
  { id:'AS007', asset:'OCP API Gateway (SIT)',       assetType:'API',      product:'Django',                environment:'SIT',   lastScan:'2026-05-20', openFindings:3, highestSeverity:'Medium',   team:'AppDev', riskScore:40, internetFacing:false },
  { id:'AS008', asset:'Primary Redis Cache Cluster', assetType:'Database', product:'Redis',                 environment:'PROD',  lastScan:'2026-06-14', openFindings:2, highestSeverity:'High',     team:'IOps',    riskScore:58, internetFacing:false },
  { id:'AS009', asset:'PostgreSQL Primary',          assetType:'Database', product:'PostgreSQL',            environment:'PROD',  lastScan:'2026-06-14', openFindings:1, highestSeverity:'Low',      team:'IOps',    riskScore:22, internetFacing:false },
  { id:'AS010', asset:'QE Assessment Platform',      assetType:'Web App',  product:'Django',                environment:'PROD',  lastScan:'2026-05-05', openFindings:4, highestSeverity:'High',     team:'AppDev', riskScore:63, internetFacing:true  },
  { id:'AS011', asset:'Bastion Host SSH Gateway',    assetType:'Server',   product:'OpenSSH',               environment:'PROD',  lastScan:'2026-06-14', openFindings:0, highestSeverity:'None',     team:'IOps',    riskScore:12, internetFacing:true  },
  { id:'AS012', asset:'Legacy MySQL Analytics DB',   assetType:'Database', product:'MySQL',                 environment:'PROD',  lastScan:'2026-05-10', openFindings:5, highestSeverity:'Critical', team:'IOps',    riskScore:84, internetFacing:false },
];

// ============================================================
// STYLE HELPERS
// ============================================================

const SEV_BADGE = {
  Critical: 'bg-red-900 text-red-300 border border-red-700',
  High:     'bg-orange-900 text-orange-300 border border-orange-700',
  Medium:   'bg-yellow-900 text-yellow-300 border border-yellow-700',
  Low:      'bg-blue-900 text-blue-300 border border-blue-700',
  Watch:    'bg-purple-900 text-purple-300 border border-purple-700',
  None:     'bg-gray-700 text-gray-400 border border-gray-600',
};

const STATUS_BADGE = {
  'Open':           'bg-red-900 text-red-300 border border-red-700',
  'In Remediation': 'bg-yellow-900 text-yellow-300 border border-yellow-700',
  'Resolved':       'bg-green-900 text-green-300 border border-green-700',
  'New':            'bg-red-900 text-red-300 border border-red-700',
  'Investigating':  'bg-yellow-900 text-yellow-300 border border-yellow-700',
};

const cvssToSeverity = (cvss) => {
  if (cvss >= 9.0) return 'Critical';
  if (cvss >= 7.0) return 'High';
  if (cvss >= 4.0) return 'Medium';
  return 'Low';
};

// ============================================================
// SHARED COMPONENTS
// ============================================================

const Badge = ({ label, cls, icon: Icon, title }) => (
  <span title={title} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${cls}`}>
    {Icon && <Icon size={10} />}
    {label}
  </span>
);

const SevBadge = ({ sev }) => <Badge label={sev} cls={SEV_BADGE[sev] || SEV_BADGE.None} />;
const StatBadge = ({ status }) => <Badge label={status} cls={STATUS_BADGE[status] || 'bg-gray-700 text-gray-400'} />;

const KPICard = ({ title, value, sub, icon: Icon, color = 'text-blue-400', border = 'border-gray-700' }) => (
  <div className={`bg-gray-800 rounded-xl p-4 border ${border} flex flex-col gap-1`}>
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{title}</span>
      {Icon && <Icon size={16} className={color} />}
    </div>
    <div className={`text-3xl font-bold ${color}`}>{value}</div>
    {sub && <div className="text-xs text-gray-500">{sub}</div>}
  </div>
);

const SectionHeader = ({ title, count, icon: Icon }) => (
  <div className="flex items-center gap-2 mb-4">
    {Icon && <Icon size={18} className="text-gray-400" />}
    <h2 className="text-lg font-semibold text-white">{title}</h2>
    {count !== undefined && (
      <span className="ml-1 bg-gray-700 text-gray-300 text-xs px-2 py-0.5 rounded-full">{count}</span>
    )}
  </div>
);

function SortableTable({ columns, data, keyField = 'id', defaultSort, defaultDir = 'desc', emptyMsg = 'No data.' }) {
  const [sortCol, setSortCol] = useState(defaultSort || null);
  const [sortDir, setSortDir] = useState(defaultDir);

  const sorted = useMemo(() => {
    if (!sortCol) return data;
    return [...data].sort((a, b) => {
      const av = a[sortCol] ?? '';
      const bv = b[sortCol] ?? '';
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortCol, sortDir]);

  const handleSort = (col) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  };

  if (!data.length) return <div className="py-8 text-center text-gray-500">{emptyMsg}</div>;

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-750 border-b border-gray-700">
            {columns.map(col => (
              <th
                key={col.key}
                onClick={() => col.sortable !== false && handleSort(col.key)}
                className={`px-3 py-2.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide ${col.sortable !== false ? 'cursor-pointer hover:text-white select-none' : ''} ${col.cls || ''}`}
              >
                <span className="flex items-center gap-1">
                  {col.label}
                  {col.sortable !== false && sortCol === col.key && (
                    sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr
              key={row[keyField]}
              className={`border-b border-gray-800 hover:bg-gray-750 transition-colors ${i % 2 === 0 ? 'bg-gray-900' : 'bg-gray-800'}`}
            >
              {columns.map(col => (
                <td key={col.key} className={`px-3 py-2.5 ${col.tdCls || ''}`}>
                  {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SearchInput = ({ value, onChange, placeholder = 'Search…' }) => (
  <div className="relative">
    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="bg-gray-800 border border-gray-600 rounded-lg pl-8 pr-3 py-1.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 w-full"
    />
  </div>
);

const Select = ({ value, onChange, options, cls = '' }) => (
  <select
    value={value}
    onChange={e => onChange(e.target.value)}
    className={`bg-gray-800 border border-gray-600 rounded-lg px-3 py-1.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 ${cls}`}
  >
    {options.map(o => <option key={o} value={o}>{o}</option>)}
  </select>
);

const Toggle = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-gray-300">
    <div
      onClick={() => onChange(!checked)}
      className={`w-9 h-5 rounded-full transition-colors relative ${checked ? 'bg-blue-600' : 'bg-gray-600'}`}
    >
      <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-4' : ''}`} />
    </div>
    {label}
  </label>
);

// ============================================================
// GLOBAL FILTERS BAR
// ============================================================

function GlobalFiltersBar({ team, setTeam, priority, setPriority, seolOnly, setSeolOnly, kevOnly, setKevOnly }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 flex flex-wrap items-center gap-4 mb-6">
      <div className="flex items-center gap-2 text-gray-400">
        <Filter size={14} />
        <span className="text-xs font-semibold uppercase tracking-wide">Global Filters</span>
      </div>
      <Select value={team} onChange={setTeam} options={['All', 'IOps', 'AppDev', 'Security']} />
      <Select value={priority} onChange={setPriority} options={['All', 'P1', 'P2', 'P3']} />
      <Toggle label="SEoL Only" checked={seolOnly} onChange={setSeolOnly} />
      <Toggle label="KEV Only" checked={kevOnly} onChange={setKevOnly} />
    </div>
  );
}

// ============================================================
// RISK SCORECARD
// ============================================================

function RiskScorecard({ vulns }) {
  const teams = ['IOps', 'AppDev', 'Security'];
  const stats = teams.map(t => {
    const tv = vulns.filter(v => v.team === t);
    const openCrit = tv.filter(v => v.status !== 'Resolved' && v.cvss >= 9.0).length;
    const open = tv.filter(v => v.status !== 'Resolved').length;
    const total = tv.length;
    const resolved = tv.filter(v => v.status === 'Resolved').length;
    const slaBreach = tv.filter(v => v.status !== 'Resolved' && slaBreached(v.slaDeadline)).length;
    const seolOwned = tv.filter(v => v.seol && v.status !== 'Resolved').length;
    const slaComp = total ? Math.round(((total - slaBreach) / total) * 100) : 100;
    return { t, openCrit, open, resolved, slaBreach, seolOwned, slaComp };
  });

  return (
    <div className="mb-6">
      <SectionHeader title="Risk Scorecard" icon={BarChart2} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map(({ t, openCrit, open, slaBreach, seolOwned, slaComp }) => (
          <div key={t} className={`bg-gray-800 rounded-xl border p-4 ${openCrit > 3 ? 'border-red-800' : openCrit > 1 ? 'border-orange-800' : 'border-gray-700'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${openCrit > 0 ? 'bg-red-500' : 'bg-green-500'}`} />
                <span className="font-semibold text-white">{t}</span>
              </div>
              {openCrit > 0 ? <TrendingUp size={16} className="text-red-400" /> : <TrendingDown size={16} className="text-green-400" />}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500">Open Critical</div>
                <div className={`text-2xl font-bold ${openCrit > 0 ? 'text-red-400' : 'text-green-400'}`}>{openCrit}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">SLA Compliance</div>
                <div className={`text-2xl font-bold ${slaComp < 70 ? 'text-red-400' : slaComp < 90 ? 'text-yellow-400' : 'text-green-400'}`}>{slaComp}%</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Open Findings</div>
                <div className="text-xl font-bold text-orange-400">{open}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">SEoL Owned</div>
                <div className={`text-xl font-bold ${seolOwned > 0 ? 'text-red-400' : 'text-gray-400'}`}>{seolOwned}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// TAB — OVERVIEW
// ============================================================

function OverviewTab({ vulns, breach, exploits, exposure, sc, dw, as_ }) {
  const openCrit = vulns.filter(v => v.status !== 'Resolved' && v.cvss >= 9.0).length;
  const kev = vulns.filter(v => v.kev && v.status !== 'Resolved').length;
  const weaponized = exploits.filter(e => e.exploitType === 'Weaponized').length;
  const malPkgs = sc.filter(s => s.malicious).length;
  const newAlerts = dw.filter(d => d.status === 'New' || d.status === 'Investigating').length;
  const prodAssets = as_.filter(a => a.environment === 'PROD' && a.internetFacing).length;

  const sevDist = ['Critical','High','Medium','Low'].map(s => ({
    name: s,
    count: vulns.filter(v => v.status !== 'Resolved' && cvssToSeverity(v.cvss) === s).length
  }));
  const COLORS = { Critical:'#ef4444', High:'#f97316', Medium:'#eab308', Low:'#3b82f6' };

  const teamDist = ['IOps','AppDev','Security'].map(t => ({
    name: t,
    value: vulns.filter(v => v.team === t && v.status !== 'Resolved').length
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KPICard title="Open Critical" value={openCrit} icon={AlertCircle} color="text-red-400" border="border-red-900" sub="CVEs CVSS ≥9.0" />
        <KPICard title="KEV Findings" value={kev} icon={ShieldAlert} color="text-orange-400" border="border-orange-900" sub="Known exploited" />
        <KPICard title="Weaponized" value={weaponized} icon={Zap} color="text-red-400" border="border-red-900" sub="Active exploits" />
        <KPICard title="Malicious Pkgs" value={malPkgs} icon={Skull} color="text-red-400" border="border-red-900" sub="Supply chain" />
        <KPICard title="DW Alerts" value={newAlerts} icon={Eye} color="text-purple-400" border="border-purple-900" sub="Active" />
        <KPICard title="PROD Exposed" value={prodAssets} icon={Globe} color="text-blue-400" border="border-blue-900" sub="Internet-facing" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Open Vulnerabilities by Severity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sevDist} margin={{ top:0, right:0, left:-20, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" tick={{ fill:'#9ca3af', fontSize:12 }} />
              <YAxis tick={{ fill:'#9ca3af', fontSize:12 }} />
              <Tooltip contentStyle={{ backgroundColor:'#1f2937', border:'1px solid #374151', borderRadius:8 }} />
              <Bar dataKey="count" radius={[4,4,0,0]}>
                {sevDist.map(entry => (
                  <Cell key={entry.name} fill={COLORS[entry.name]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Open Vulnerabilities by Team</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={teamDist} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                {teamDist.map((_, i) => <Cell key={i} fill={['#3b82f6','#8b5cf6','#10b981'][i]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor:'#1f2937', border:'1px solid #374151', borderRadius:8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">Breach Intel</div>
          <div className="text-2xl font-bold text-white">{breach.length}</div>
          <div className="text-xs text-gray-500">articles tracked</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">Exposed Assets</div>
          <div className="text-2xl font-bold text-white">{exposure.length}</div>
          <div className="text-xs text-gray-500">{exposure.filter(a=>a.internetFacing).length} internet-facing</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">Supply Chain</div>
          <div className="text-2xl font-bold text-white">{sc.length}</div>
          <div className="text-xs text-gray-500">vulnerable packages</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">Attack Surface</div>
          <div className="text-2xl font-bold text-white">{as_.length}</div>
          <div className="text-xs text-gray-500">assets monitored</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TAB — VULNERABILITIES
// ============================================================

function VulnerabilitiesTab({ data }) {
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('All');
  const [sevF, setSevF] = useState('All');

  const filtered = useMemo(() => {
    let d = data;
    if (search) d = d.filter(v => v.cve.toLowerCase().includes(search.toLowerCase()) || v.product.toLowerCase().includes(search.toLowerCase()));
    if (statusF !== 'All') d = d.filter(v => v.status === statusF);
    if (sevF !== 'All') d = d.filter(v => cvssToSeverity(v.cvss) === sevF);
    return [...d].sort((a,b) => b.epss - a.epss);
  }, [data, search, statusF, sevF]);

  const openCrit = data.filter(v => v.status !== 'Resolved' && v.cvss >= 9.0).length;
  const openHigh = data.filter(v => v.status !== 'Resolved' && v.cvss >= 7.0 && v.cvss < 9.0).length;
  const kevOpen = data.filter(v => v.kev && v.status !== 'Resolved').length;
  const avgEpss = data.filter(v => v.status !== 'Resolved').reduce((a,v,_,arr) => a + v.epss/arr.length, 0);

  const columns = [
    { key:'cve',         label:'CVE ID',   render:(v,r) => <span className="font-mono text-blue-300 text-xs">{v}</span> },
    { key:'cvss',        label:'CVSS',     render:(v,r) => (
      <div className="flex items-center gap-1.5">
        <span className={`font-bold ${v>=9?'text-red-400':v>=7?'text-orange-400':v>=4?'text-yellow-400':'text-blue-400'}`}>{v.toFixed(1)}</span>
        <SevBadge sev={cvssToSeverity(v)} />
      </div>
    )},
    { key:'epss',        label:'EPSS',     render:(v) => <span className={`font-mono text-sm ${v>0.9?'text-red-400':v>0.7?'text-orange-400':'text-gray-300'}`}>{(v*100).toFixed(1)}%</span> },
    { key:'product',     label:'Product',  render:(v,r) => (
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-gray-200">{v}</span>
        {r.seol && <Badge label="SEoL" cls="bg-red-900 text-red-300 border border-red-700" />}
      </div>
    )},
    { key:'team',        label:'Team',     render:(v) => <span className="text-gray-300">{v}</span> },
    { key:'priority',    label:'Priority', render:(v) => <Badge label={v} cls={v==='P1'?'bg-red-900 text-red-300 border border-red-700':v==='P2'?'bg-orange-900 text-orange-300 border border-orange-700':'bg-gray-700 text-gray-300'} /> },
    { key:'status',      label:'Status',   render:(v,r) => (
      <div className="flex flex-col gap-1">
        <StatBadge status={v} />
        {v !== 'Resolved' && slaBreached(r.slaDeadline) && <Badge label="SLA Breached" cls="bg-red-900 text-red-300 border border-red-700" icon={Clock} />}
      </div>
    )},
    { key:'kev',         label:'KEV', sortable:false, render:(v) => v ? <Badge label="KEV" cls="bg-orange-900 text-orange-300 border border-orange-700" icon={AlertTriangle} /> : null },
    { key:'slaDeadline', label:'SLA Due',  render:(v,r) => (
      <span className={`text-xs ${r.status!=='Resolved'&&slaBreached(v)?'text-red-400 font-semibold':'text-gray-400'}`}>{v}</span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Open Critical" value={openCrit} icon={AlertCircle} color="text-red-400" border="border-red-900" />
        <KPICard title="Open High" value={openHigh} icon={AlertTriangle} color="text-orange-400" border="border-orange-900" />
        <KPICard title="KEV (Open)" value={kevOpen} icon={ShieldAlert} color="text-orange-400" border="border-orange-900" />
        <KPICard title="Avg EPSS" value={`${(avgEpss*100).toFixed(1)}%`} icon={Activity} color="text-purple-400" sub="Open findings" />
      </div>
      <div className="flex flex-wrap gap-2">
        <SearchInput value={search} onChange={setSearch} placeholder="Search CVE or product…" />
        <Select value={statusF} onChange={setStatusF} options={['All','Open','In Remediation','Resolved']} />
        <Select value={sevF} onChange={setSevF} options={['All','Critical','High','Medium','Low']} />
      </div>
      <SortableTable columns={columns} data={filtered} defaultSort="epss" />
    </div>
  );
}

// ============================================================
// TAB — BREACH INTELLIGENCE
// ============================================================

function BreachIntelTab({ data }) {
  const [search, setSearch] = useState('');
  const [sourceF, setSourceF] = useState('All');
  const [sevF, setSevF] = useState('All');

  const filtered = useMemo(() => {
    let d = data;
    if (search) d = d.filter(b => b.headline.toLowerCase().includes(search.toLowerCase()) || b.product.toLowerCase().includes(search.toLowerCase()));
    if (sourceF !== 'All') d = d.filter(b => b.source === sourceF);
    if (sevF !== 'All') d = d.filter(b => b.severity === sevF);
    return d;
  }, [data, search, sourceF, sevF]);

  const recent = data.filter(b => daysSince(b.date) <= 7).length;
  const critCount = data.filter(b => b.severity === 'Critical').length;
  const products = [...new Set(data.map(b => b.product))].length;
  const sources = ['All', ...new Set(data.map(b => b.source))];

  const SOURCE_COLORS = {
    'CISA':              'text-red-400 border-red-800',
    'BleepingComputer':  'text-orange-400 border-orange-800',
    'DarkReading':       'text-blue-400 border-blue-800',
    'Cybersecurity News':'text-purple-400 border-purple-800',
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <KPICard title="Articles (7 days)" value={recent} icon={Calendar} color="text-blue-400" />
        <KPICard title="Critical Signals" value={critCount} icon={AlertCircle} color="text-red-400" border="border-red-900" />
        <KPICard title="Products Mentioned" value={products} icon={Package} color="text-purple-400" />
      </div>
      <div className="flex flex-wrap gap-2">
        <SearchInput value={search} onChange={setSearch} placeholder="Search headline or product…" />
        <Select value={sourceF} onChange={setSourceF} options={sources} />
        <Select value={sevF} onChange={setSevF} options={['All','Critical','High','Watch']} />
      </div>
      <div className="space-y-3">
        {filtered.map(b => (
          <div key={b.id} className={`bg-gray-800 rounded-xl border p-4 ${b.severity==='Critical'?'border-red-900':b.severity==='High'?'border-orange-900':'border-gray-700'}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <SevBadge sev={b.severity} />
                  <span className={`text-xs font-semibold border rounded px-1.5 py-0.5 ${SOURCE_COLORS[b.source] || 'text-gray-400 border-gray-600'}`}>{b.source}</span>
                  <span className="text-xs text-gray-500">{b.date}</span>
                  <Badge label={b.product} cls="bg-gray-700 text-gray-300 border border-gray-600" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{b.headline}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{b.summary}</p>
              </div>
              <ExternalLink size={14} className="text-gray-600 flex-shrink-0 mt-1" />
            </div>
          </div>
        ))}
        {!filtered.length && <div className="py-8 text-center text-gray-500">No articles match current filters.</div>}
      </div>
    </div>
  );
}

// ============================================================
// TAB — EXPLOIT INTELLIGENCE
// ============================================================

function ExploitsTab({ data }) {
  const [typeF, setTypeF] = useState('All');
  const [seolF, setSeolF] = useState(false);

  const filtered = useMemo(() => {
    let d = data;
    if (typeF !== 'All') d = d.filter(e => e.exploitType === typeF);
    if (seolF) d = d.filter(e => e.seol);
    return [...d].sort((a,b) => b.epss - a.epss);
  }, [data, typeF, seolF]);

  const weaponized = data.filter(e => e.exploitType === 'Weaponized').length;
  const seolExploited = data.filter(e => e.seol).length;
  const poc = data.filter(e => e.exploitType === 'PoC').length;

  const TYPE_BADGE = {
    Weaponized:        'bg-red-900 text-red-300 border border-red-700',
    PoC:               'bg-orange-900 text-orange-300 border border-orange-700',
    'Metasploit module':'bg-purple-900 text-purple-300 border border-purple-700',
  };

  const columns = [
    { key:'cve',         label:'CVE', render:(v) => <span className="font-mono text-blue-300 text-xs">{v}</span> },
    { key:'product',     label:'Product', render:(v,r) => (
      <div className="flex flex-col gap-1">
        <span className="text-gray-200">{v}</span>
        {r.seol && (
          <div className="flex gap-1">
            <Badge label="SEoL" cls="bg-red-900 text-red-300 border border-red-700" />
            <Badge label="CRITICAL — No Patch" cls="bg-red-900 text-red-300 border border-red-700" icon={AlertTriangle} />
          </div>
        )}
      </div>
    )},
    { key:'exploitType', label:'Exploit Type', render:(v) => <Badge label={v} cls={TYPE_BADGE[v] || 'bg-gray-700 text-gray-300'} icon={v==='Weaponized'?Skull:v==='PoC'?Bug:Zap} /> },
    { key:'epss',        label:'EPSS', render:(v) => <span className={`font-mono ${v>0.9?'text-red-400':v>0.7?'text-orange-400':'text-gray-300'}`}>{(v*100).toFixed(1)}%</span> },
    { key:'source',      label:'Source', render:(v) => <span className="text-xs text-gray-400">{v}</span> },
    { key:'datePublished',label:'Published', render:(v) => <span className="text-xs text-gray-400">{v}</span> },
    { key:'description', label:'Notes', sortable:false, render:(v) => <span className="text-xs text-gray-400 max-w-xs block">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <KPICard title="Weaponized Exploits" value={weaponized} icon={Skull} color="text-red-400" border="border-red-900" />
        <KPICard title="SEoL + Exploited" value={seolExploited} icon={AlertCircle} color="text-red-400" border="border-red-900" sub="No patch available" />
        <KPICard title="PoC Available" value={poc} icon={Bug} color="text-orange-400" border="border-orange-900" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Select value={typeF} onChange={setTypeF} options={['All','Weaponized','PoC']} />
        <Toggle label="SEoL Only" checked={seolF} onChange={setSeolF} />
      </div>
      {seolExploited > 0 && (
        <div className="bg-red-950 border border-red-800 rounded-xl p-3 flex items-center gap-2 text-red-300 text-sm">
          <Skull size={16} className="text-red-400 flex-shrink-0" />
          <span><strong>{seolExploited} SEoL product(s)</strong> have active public exploits and <strong>no available patch</strong>. Immediate mitigation or decommission required.</span>
        </div>
      )}
      <SortableTable columns={columns} data={filtered} defaultSort="epss" />
    </div>
  );
}

// ============================================================
// TAB — EXPOSURE INTELLIGENCE
// ============================================================

function ExposureTab({ data }) {
  const [tierF, setTierF] = useState('All');
  const [ifaceF, setIfaceF] = useState(false);
  const [seolF, setSeolF] = useState(false);

  const filtered = useMemo(() => {
    let d = data;
    if (tierF !== 'All') d = d.filter(a => a.tier === tierF);
    if (ifaceF) d = d.filter(a => a.internetFacing);
    if (seolF) d = d.filter(a => a.seol);
    return d;
  }, [data, tierF, ifaceF, seolF]);

  const iface = data.filter(a => a.internetFacing).length;
  const p1exposed = data.filter(a => a.tier === 'P1' && a.internetFacing).length;
  const seolExp = data.filter(a => a.seol).length;

  const columns = [
    { key:'product',      label:'Product', render:(v,r) => (
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-gray-200">{v}</span>
        {r.seol && <Badge label="SEoL" cls="bg-red-900 text-red-300 border border-red-700" />}
      </div>
    )},
    { key:'hostname',     label:'Hostname', render:(v) => <span className="font-mono text-xs text-blue-300">{v}</span> },
    { key:'port',         label:'Port', render:(v,r) => <span className="font-mono text-xs text-gray-300">{v}/{r.protocol}</span> },
    { key:'tier',         label:'Tier', render:(v) => <Badge label={v} cls={v==='P1'?'bg-red-900 text-red-300 border border-red-700':v==='P2'?'bg-orange-900 text-orange-300 border border-orange-700':'bg-gray-700 text-gray-300'} /> },
    { key:'internetFacing',label:'Internet-Facing', render:(v) => v ? <Badge label="EXPOSED" cls="bg-red-900 text-red-300 border border-red-700" icon={Globe} /> : <Badge label="Internal" cls="bg-gray-700 text-gray-400 border border-gray-600" icon={Lock} /> },
    { key:'environment',  label:'Env', render:(v) => <Badge label={v} cls={v==='PROD'?'bg-blue-900 text-blue-300 border border-blue-700':'bg-gray-700 text-gray-300'} /> },
    { key:'team',         label:'Team', render:(v) => <span className="text-gray-300 text-xs">{v}</span> },
    { key:'openFindings', label:'Findings', render:(v) => <span className={`font-bold ${v>5?'text-red-400':v>2?'text-orange-400':'text-gray-300'}`}>{v}</span> },
    { key:'lastSeen',     label:'Last Seen', render:(v) => <span className="text-xs text-gray-400">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <KPICard title="Internet-Facing" value={iface} icon={Globe} color="text-red-400" border="border-red-900" />
        <KPICard title="P1 Exposed" value={p1exposed} icon={ShieldAlert} color="text-orange-400" border="border-orange-900" />
        <KPICard title="SEoL Assets" value={seolExp} icon={AlertTriangle} color="text-red-400" border="border-red-900" sub="No patch available" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Select value={tierF} onChange={setTierF} options={['All','P1','P2','P3']} />
        <Toggle label="Internet-Facing Only" checked={ifaceF} onChange={setIfaceF} />
        <Toggle label="SEoL Only" checked={seolF} onChange={setSeolF} />
      </div>
      <SortableTable columns={columns} data={filtered} defaultSort="openFindings" />
    </div>
  );
}

// ============================================================
// TAB — SUPPLY CHAIN INTELLIGENCE
// ============================================================

function SupplyChainTab({ data }) {
  const [ecoF, setEcoF] = useState('All');
  const [sysF, setSysF] = useState('All');
  const [malF, setMalF] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let d = data;
    if (ecoF !== 'All') d = d.filter(s => s.ecosystem === ecoF);
    if (sysF !== 'All') d = d.filter(s => s.system === sysF);
    if (malF) d = d.filter(s => s.malicious);
    if (search) d = d.filter(s => s.package.toLowerCase().includes(search.toLowerCase()) || s.cve.toLowerCase().includes(search.toLowerCase()));
    return d;
  }, [data, ecoF, sysF, malF, search]);

  const malCount = data.filter(s => s.malicious).length;
  const critCount = data.filter(s => s.severity === 'Critical').length;
  const systems = [...new Set(data.map(s => s.system))];

  const columns = [
    { key:'package',   label:'Package', render:(v,r) => (
      <div className="flex items-center gap-2 flex-wrap">
        {r.malicious ? (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-900 text-red-200 border border-red-700 font-mono text-xs font-bold">
            <Skull size={12} className="text-red-400" />{v}
          </span>
        ) : (
          <span className="font-mono text-xs text-gray-200">{v}</span>
        )}
      </div>
    )},
    { key:'ecosystem', label:'Ecosystem', render:(v) => <Badge label={v} cls={v==='Python'?'bg-blue-900 text-blue-300 border border-blue-700':'bg-green-900 text-green-300 border border-green-700'} /> },
    { key:'version',   label:'Version', render:(v) => <span className="font-mono text-xs text-gray-400">{v}</span> },
    { key:'cve',       label:'CVE / Advisory', render:(v,r) => (
      <div>
        <span className={`font-mono text-xs ${v.startsWith('MAL-')?'text-red-300 font-bold':'text-blue-300'}`}>{v}</span>
        {r.malicious && <div className="text-xs text-red-400 mt-0.5 flex items-center gap-1"><Skull size={10} />MALICIOUS PACKAGE</div>}
      </div>
    )},
    { key:'severity',  label:'Severity', render:(v) => <SevBadge sev={v} /> },
    { key:'system',    label:'System', render:(v) => <Badge label={v} cls="bg-gray-700 text-gray-300 border border-gray-600" /> },
    { key:'description',label:'Description', sortable:false, render:(v) => <span className="text-xs text-gray-400 max-w-xs block">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Vulnerable" value={data.length} icon={Package} color="text-blue-400" />
        <KPICard title="Malicious Packages" value={malCount} icon={Skull} color="text-red-400" border="border-red-900" sub="Confirmed malware" />
        <KPICard title="Critical Severity" value={critCount} icon={AlertCircle} color="text-red-400" border="border-red-900" />
        <KPICard title="Systems Affected" value={systems.length} icon={Server} color="text-orange-400" border="border-orange-900" />
      </div>
      {malCount > 0 && (
        <div className="bg-red-950 border border-red-700 rounded-xl p-3 flex items-start gap-2 text-red-300 text-sm">
          <Skull size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong>MALICIOUS PACKAGE DETECTED:</strong> <span className="font-mono">num2words 0.5.14</span> in OCP system contains data exfiltration payload targeting environment variables and AWS credentials. <strong>Remove immediately and rotate all secrets.</strong>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <SearchInput value={search} onChange={setSearch} placeholder="Search package or CVE…" />
        <Select value={ecoF} onChange={setEcoF} options={['All','Python','Node']} />
        <Select value={sysF} onChange={setSysF} options={['All',...systems]} />
        <Toggle label="Malicious Only" checked={malF} onChange={setMalF} />
      </div>
      <SortableTable columns={columns} data={filtered} defaultSort="severity" />
    </div>
  );
}

// ============================================================
// TAB — DARK WEB / CREDENTIAL MONITORING
// ============================================================

function DarkWebTab({ data }) {
  const [statusF, setStatusF] = useState('All');
  const [typeF, setTypeF] = useState('All');

  const filtered = useMemo(() => {
    let d = data;
    if (statusF !== 'All') d = d.filter(a => a.status === statusF);
    if (typeF !== 'All') d = d.filter(a => a.alertType === typeF);
    return d;
  }, [data, statusF, typeF]);

  const newAlerts = data.filter(d => d.status === 'New').length;
  const active = data.filter(d => d.status === 'Investigating').length;
  const platforms = [...new Set(data.map(d => d.platform))].length;
  const types = ['All', ...new Set(data.map(d => d.alertType))];

  const TYPE_ICON = {
    'Credential Dump': Key,
    'API Key Exposure': Key,
    'Session Token': Lock,
    'Password Spray': Users,
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <KPICard title="New Alerts" value={newAlerts} icon={AlertCircle} color="text-red-400" border="border-red-900" />
        <KPICard title="Active Investigations" value={active} icon={Eye} color="text-yellow-400" border="border-yellow-900" />
        <KPICard title="Platforms Affected" value={platforms} icon={Monitor} color="text-purple-400" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Select value={statusF} onChange={setStatusF} options={['All','New','Investigating','Resolved']} />
        <Select value={typeF} onChange={setTypeF} options={types} />
      </div>
      <div className="space-y-3">
        {filtered.map(alert => {
          const Icon = TYPE_ICON[alert.alertType] || Key;
          return (
            <div key={alert.id} className={`bg-gray-800 rounded-xl border p-4 ${alert.status==='New'?'border-red-900':alert.status==='Investigating'?'border-yellow-900':'border-gray-700'}`}>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg flex-shrink-0 ${alert.severity==='Critical'?'bg-red-900':alert.severity==='High'?'bg-orange-900':'bg-gray-700'}`}>
                  <Icon size={16} className={alert.severity==='Critical'?'text-red-400':alert.severity==='High'?'text-orange-400':'text-gray-400'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-semibold text-white text-sm">{alert.alertType}</span>
                    <Badge label={alert.platform} cls="bg-gray-700 text-gray-300 border border-gray-600" />
                    <SevBadge sev={alert.severity} />
                    <StatBadge status={alert.status} />
                    <span className="text-xs text-gray-500">{alert.dateDetected}</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{alert.description}</p>
                  {alert.affectedUsers > 0 && (
                    <div className="mt-1 flex items-center gap-1 text-xs text-orange-400">
                      <Users size={11} />
                      <span>~{alert.affectedUsers} users potentially affected</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {!filtered.length && <div className="py-8 text-center text-gray-500">No alerts match current filters.</div>}
      </div>
    </div>
  );
}

// ============================================================
// TAB — ATTACK SURFACE MONITORING
// ============================================================

function AttackSurfaceTab({ data }) {
  const [envF, setEnvF] = useState('All');
  const [typeF, setTypeF] = useState('All');
  const [ifaceF, setIfaceF] = useState(false);

  const filtered = useMemo(() => {
    let d = data;
    if (envF !== 'All') d = d.filter(a => a.environment === envF);
    if (typeF !== 'All') d = d.filter(a => a.assetType === typeF);
    if (ifaceF) d = d.filter(a => a.internetFacing);
    return [...d].sort((a,b) => b.riskScore - a.riskScore);
  }, [data, envF, typeF, ifaceF]);

  const prod = data.filter(a => a.environment === 'PROD').length;
  const critFindings = data.filter(a => a.highestSeverity === 'Critical').length;
  const unscanned = data.filter(a => daysSince(a.lastScan) > 30).length;
  const types = ['All', ...new Set(data.map(a => a.assetType))];

  const columns = [
    { key:'asset',           label:'Asset', render:(v,r) => (
      <div>
        <div className="text-gray-200 text-sm font-medium">{v}</div>
        <div className="text-xs text-gray-500">{r.product}</div>
      </div>
    )},
    { key:'assetType',       label:'Type', render:(v) => <Badge label={v} cls="bg-gray-700 text-gray-300 border border-gray-600" /> },
    { key:'environment',     label:'Env', render:(v) => <Badge label={v} cls={v==='PROD'?'bg-blue-900 text-blue-300 border border-blue-700':'bg-gray-700 text-gray-300'} /> },
    { key:'internetFacing',  label:'Exposure', render:(v) => v ? <Badge label="Internet" cls="bg-red-900 text-red-300 border border-red-700" icon={Globe} /> : <Badge label="Internal" cls="bg-gray-700 text-gray-400 border border-gray-600" icon={Lock} /> },
    { key:'openFindings',    label:'Findings', render:(v,r) => (
      <div>
        <span className={`font-bold ${v>5?'text-red-400':v>2?'text-orange-400':'text-gray-300'}`}>{v}</span>
        <span className="text-xs text-gray-500 ml-1">open</span>
        {r.highestSeverity !== 'None' && <div className="mt-0.5"><SevBadge sev={r.highestSeverity} /></div>}
      </div>
    )},
    { key:'riskScore',       label:'Risk Score', render:(v) => (
      <div className="flex items-center gap-2">
        <div className="w-16 bg-gray-700 rounded-full h-1.5">
          <div className={`h-1.5 rounded-full ${v>=80?'bg-red-500':v>=60?'bg-orange-500':v>=40?'bg-yellow-500':'bg-green-500'}`} style={{ width:`${v}%` }} />
        </div>
        <span className={`text-sm font-bold ${v>=80?'text-red-400':v>=60?'text-orange-400':v>=40?'text-yellow-400':'text-green-400'}`}>{v}</span>
      </div>
    )},
    { key:'team',            label:'Team', render:(v) => <span className="text-xs text-gray-400">{v}</span> },
    { key:'lastScan',        label:'Last Scan', render:(v) => {
      const days = daysSince(v);
      return (
        <div>
          <span className={`text-xs ${days>30?'text-red-400 font-semibold':days>14?'text-yellow-400':'text-gray-400'}`}>{v}</span>
          {days>30 && <div className="text-xs text-red-400 flex items-center gap-1 mt-0.5"><Clock size={10}/>{days}d ago</div>}
        </div>
      );
    }},
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Total Assets" value={data.length} icon={Monitor} color="text-blue-400" />
        <KPICard title="PROD Assets" value={prod} icon={Server} color="text-green-400" />
        <KPICard title="Critical Findings" value={critFindings} icon={AlertCircle} color="text-red-400" border="border-red-900" />
        <KPICard title="Unscanned >30d" value={unscanned} icon={Clock} color="text-orange-400" border="border-orange-900" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Select value={envF} onChange={setEnvF} options={['All','PROD','SIT','TRIAL']} />
        <Select value={typeF} onChange={setTypeF} options={types} />
        <Toggle label="Internet-Facing Only" checked={ifaceF} onChange={setIfaceF} />
      </div>
      <SortableTable columns={columns} data={filtered} defaultSort="riskScore" />
    </div>
  );
}

// ============================================================
// TAB — CORRELATION
// ============================================================

function CorrelationTab({ vulns, breach, exploits, exposure, sc, dw, as_ }) {
  const allProducts = useMemo(() => {
    const set = new Set([
      ...vulns.map(v => v.product),
      ...breach.map(v => v.product),
      ...exploits.map(v => v.product),
      ...exposure.map(v => v.product),
      ...as_.map(v => v.product),
      ...dw.map(v => v.platform),
    ]);
    return [...set];
  }, [vulns, breach, exploits, exposure, sc, dw, as_]);

  const matrix = useMemo(() => {
    return allProducts.map(product => {
      const p = product.toLowerCase();
      const vulnHits    = vulns.filter(v => v.product === product && v.status !== 'Resolved').length;
      const breachHits  = breach.filter(v => v.product === product).length;
      const exploitHits = exploits.filter(v => v.product === product).length;
      const exposureHits= exposure.filter(v => v.product === product).length;
      const scHits      = sc.filter(v => v.package.toLowerCase().includes(p.split(' ')[0]) || p.includes(v.package.toLowerCase())).length;
      const dwHits      = dw.filter(v => v.platform === product).length;
      const asHits      = as_.filter(v => v.product === product).length;

      const signals = [vulnHits,breachHits,exploitHits,exposureHits,scHits,dwHits,asHits];
      const sigCount = signals.filter(s => s > 0).length;
      return { product, vulnHits, breachHits, exploitHits, exposureHits, scHits, dwHits, asHits, sigCount };
    }).filter(r => r.sigCount >= 2).sort((a,b) => b.sigCount - a.sigCount);
  }, [allProducts, vulns, breach, exploits, exposure, sc, dw, as_]);

  const Dot = ({ count }) => {
    if (!count) return <span className="text-gray-700">—</span>;
    return (
      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${count>3?'bg-red-800 text-red-200':count>1?'bg-orange-800 text-orange-200':'bg-green-800 text-green-200'}`}>
        {count}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-red-950 border border-red-800 rounded-xl p-3 flex items-start gap-2 text-red-300 text-sm">
        <Info size={16} className="flex-shrink-0 mt-0.5 text-red-400" />
        <span>Products with signals across <strong>multiple intelligence layers</strong> represent the highest operational risk. Sorted by signal count descending.</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard title="Products Correlated" value={matrix.length} icon={Layers} color="text-purple-400" sub="≥2 layers" />
        <KPICard title="5+ Layer Signals" value={matrix.filter(r=>r.sigCount>=5).length} icon={AlertCircle} color="text-red-400" border="border-red-900" />
        <KPICard title="With Active Exploits" value={matrix.filter(r=>r.exploitHits>0).length} icon={Zap} color="text-orange-400" border="border-orange-900" />
        <KPICard title="SEoL + Multi-Signal" value={matrix.filter(r => r.sigCount >= 3 && exposure.some(e => e.product===r.product && e.seol)).length} icon={Skull} color="text-red-400" border="border-red-900" />
      </div>
      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-800 border-b border-gray-700">
              <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Product</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-gray-400 uppercase tracking-wide">Signals</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-blue-400 uppercase tracking-wide">Vuln</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-orange-400 uppercase tracking-wide">Breach</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-red-400 uppercase tracking-wide">Exploit</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-yellow-400 uppercase tracking-wide">Exposure</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-green-400 uppercase tracking-wide">Supply Chain</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-purple-400 uppercase tracking-wide">Dark Web</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-pink-400 uppercase tracking-wide">Attack Surface</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => {
              const isSeol = exposure.some(e => e.product===row.product && e.seol);
              return (
                <tr key={row.product} className={`border-b border-gray-800 hover:bg-gray-750 ${i%2===0?'bg-gray-900':'bg-gray-800'} ${row.sigCount>=5?'border-l-2 border-l-red-600':row.sigCount>=3?'border-l-2 border-l-orange-600':''}`}>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-gray-200 font-medium">{row.product}</span>
                      {isSeol && <Badge label="SEoL" cls="bg-red-900 text-red-300 border border-red-700" />}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${row.sigCount>=5?'bg-red-700 text-white':row.sigCount>=3?'bg-orange-700 text-white':'bg-gray-700 text-gray-200'}`}>
                      {row.sigCount}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.vulnHits} /></td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.breachHits} /></td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.exploitHits} /></td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.exposureHits} /></td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.scHits} /></td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.dwHits} /></td>
                  <td className="px-3 py-2.5 text-center"><Dot count={row.asHits} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// TAB NAVIGATION
// ============================================================

const TABS = [
  { id:'overview',      label:'Overview' },
  { id:'vulnerabilities',label:'Vulnerabilities' },
  { id:'breach',        label:'Breach Intel' },
  { id:'exploits',      label:'Exploits' },
  { id:'exposure',      label:'Exposure' },
  { id:'supplychain',   label:'Supply Chain' },
  { id:'darkweb',       label:'Dark Web' },
  { id:'attacksurface', label:'Attack Surface' },
  { id:'correlation',   label:'Correlation' },
];

function TabNav({ active, setActive, counts }) {
  return (
    <div className="flex flex-wrap gap-1 mb-6 bg-gray-800 p-1 rounded-xl border border-gray-700">
      {TABS.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActive(tab.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${active===tab.id?'bg-blue-700 text-white shadow':'text-gray-400 hover:text-white hover:bg-gray-700'}`}
        >
          {tab.label}
          {counts[tab.id] > 0 && (
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${active===tab.id?'bg-blue-600 text-white':'bg-gray-700 text-gray-300'}`}>
              {counts[tab.id]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Security360Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [gTeam, setGTeam] = useState('All');
  const [gPriority, setGPriority] = useState('All');
  const [gSEoL, setGSEoL] = useState(false);
  const [gKEV, setGKEV] = useState(false);

  const applyGlobal = (arr, teamKey = 'team', priorityKey = 'priority', seolKey = 'seol', kevKey = 'kev') => {
    let d = arr;
    if (gTeam !== 'All' && teamKey) d = d.filter(r => r[teamKey] === gTeam);
    if (gPriority !== 'All' && priorityKey) d = d.filter(r => r[priorityKey] === gPriority);
    if (gSEoL && seolKey) d = d.filter(r => r[seolKey]);
    if (gKEV && kevKey) d = d.filter(r => r[kevKey]);
    return d;
  };

  const filteredVulns    = useMemo(() => applyGlobal(VULN_DATA), [gTeam, gPriority, gSEoL, gKEV]);
  const filteredBreach   = useMemo(() => BREACH_DATA, []);
  const filteredExploits = useMemo(() => gSEoL ? EXPLOIT_DATA.filter(e => e.seol) : EXPLOIT_DATA, [gSEoL]);
  const filteredExposure = useMemo(() => applyGlobal(EXPOSURE_DATA, 'team', 'tier', 'seol', null), [gTeam, gPriority, gSEoL]);
  const filteredSC       = useMemo(() => applyGlobal(SC_DATA, 'team', null, null, null), [gTeam]);
  const filteredDW       = useMemo(() => DW_DATA, []);
  const filteredAS       = useMemo(() => applyGlobal(AS_DATA, 'team', null, null, null), [gTeam]);

  const tabCounts = {
    overview:       0,
    vulnerabilities: filteredVulns.filter(v => v.status !== 'Resolved').length,
    breach:         filteredBreach.filter(b => b.severity === 'Critical').length,
    exploits:       filteredExploits.filter(e => e.exploitType === 'Weaponized').length,
    exposure:       filteredExposure.filter(a => a.internetFacing).length,
    supplychain:    filteredSC.filter(s => s.malicious || s.severity === 'Critical').length,
    darkweb:        filteredDW.filter(d => d.status !== 'Resolved').length,
    attacksurface:  filteredAS.filter(a => a.highestSeverity === 'Critical' || a.highestSeverity === 'High').length,
    correlation:    0,
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield size={24} className="text-blue-400" />
            <h1 className="text-xl font-bold text-white">Security 360</h1>
            <span className="text-xs bg-blue-900 text-blue-300 border border-blue-700 px-2 py-0.5 rounded-full font-semibold">K2United</span>
          </div>
          <p className="text-xs text-gray-500">Threat Intelligence Dashboard · As of {TODAY_STR}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <RefreshCw size={12} />
          <span>Live · Simulated feed</span>
        </div>
      </div>

      {/* Risk Scorecard */}
      <RiskScorecard vulns={filteredVulns} />

      {/* Global Filters */}
      <GlobalFiltersBar
        team={gTeam} setTeam={setGTeam}
        priority={gPriority} setPriority={setGPriority}
        seolOnly={gSEoL} setSeolOnly={setGSEoL}
        kevOnly={gKEV} setKevOnly={setGKEV}
      />

      {/* Tab Navigation */}
      <TabNav active={activeTab} setActive={setActiveTab} counts={tabCounts} />

      {/* Tab Content */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 md:p-6">
        {activeTab === 'overview' && (
          <OverviewTab vulns={filteredVulns} breach={filteredBreach} exploits={filteredExploits}
            exposure={filteredExposure} sc={filteredSC} dw={filteredDW} as_={filteredAS} />
        )}
        {activeTab === 'vulnerabilities' && <VulnerabilitiesTab data={filteredVulns} />}
        {activeTab === 'breach'          && <BreachIntelTab data={filteredBreach} />}
        {activeTab === 'exploits'        && <ExploitsTab data={filteredExploits} />}
        {activeTab === 'exposure'        && <ExposureTab data={filteredExposure} />}
        {activeTab === 'supplychain'     && <SupplyChainTab data={filteredSC} />}
        {activeTab === 'darkweb'         && <DarkWebTab data={filteredDW} />}
        {activeTab === 'attacksurface'   && <AttackSurfaceTab data={filteredAS} />}
        {activeTab === 'correlation'     && (
          <CorrelationTab vulns={filteredVulns} breach={filteredBreach} exploits={filteredExploits}
            exposure={filteredExposure} sc={filteredSC} dw={filteredDW} as_={filteredAS} />
        )}
      </div>
    </div>
  );
}
