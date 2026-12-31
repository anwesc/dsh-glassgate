import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import path, { dirname, join } from "node:path";
import { createReadStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { chmod, mkdir, open, readdir, rm, stat, unlink, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { Agent, Dispatcher, Dispatcher1Wrapper, FormData, getGlobalDispatcher, setGlobalDispatcher } from "undici";
import { types } from "node:util";
import zlib from "node:zlib";
import { Readable } from "node:stream";
import { AsyncLocalStorage } from "node:async_hooks";
import { createInterface } from "node:readline";
import { createHash, createHmac, createPrivateKey, createPublicKey, randomBytes, randomUUID } from "node:crypto";
// src/client/detector/rules/dictionary.ts
/**
* User-declared terms as rules. Each entry becomes one case-insensitive rule
* with a word-boundary-ish edge: a term that sits inside a longer alphanumeric
* token (an id, a domain name) is almost never what the user meant.
*
* Escaping discipline: the entry is a **literal** — every regex metacharacter
* in it is escaped, so `C++` matches `C++` and not "C followed by anything".
*/
function escapeLiteral(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
/**
* Rules built from the dictionary. One per entry; the id embeds a sanitized
* fragment of the term so the UI can tell two entries apart without showing
* the raw value (which would defeat the masking discipline if a log printed it).
*/
function dictionaryRules(entries) {
	return entries.map((entry) => {
		const rule = {
			id: `dictionary.${entry.category}.${hashTerm(entry.value)}`,
			label: entry.note !== void 0 ? `自定义：${entry.note}` : "自定义词条",
			category: entry.category,
			confidence: "high",
			defaultChecked: true,
			reason: "dictionary",
			fromDictionary: true,
			pattern: new RegExp(`(?<![0-9A-Za-z])(?:${escapeLiteral(entry.value)})(?![0-9A-Za-z])`, "gi")
		};
		if (entry.note !== void 0) rule.dictionaryNote = entry.note;
		if (entry.replacement !== void 0) rule.dictionaryReplacement = entry.replacement;
		if (entry.replacementText !== void 0) rule.dictionaryText = entry.replacementText;
		return rule;
	});
}
/** djb2 over the term; short, deterministic, non-reversible (it is the value's hash, not the value). */
function hashTerm(value) {
	let hash = 5381;
	for (let i = 0; i < value.length; i += 1) hash = (hash << 5) + hash + value.charCodeAt(i) | 0;
	return (hash >>> 0).toString(36);
}
// src/client/detector/rules.gitleaks.ts
const GITLEAKS_RULES = [
	{
		id: "gl.1password-secret-key",
		pattern: "\\bA3-[A-Z0-9]{6}-(?:(?:[A-Z0-9]{11})|(?:[A-Z0-9]{6}-[A-Z0-9]{5}))-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}\\b",
		flags: "",
		entropy: 3.8,
		keywords: ["a3-"],
		allow: []
	},
	{
		id: "gl.1password-service-account-token",
		pattern: "ops_eyJ[a-zA-Z0-9+/]{250,}={0,3}",
		flags: "",
		entropy: 4,
		keywords: ["ops_"],
		allow: []
	},
	{
		id: "gl.adafruit-api-key",
		pattern: "[\\w.-]{0,50}?(?:adafruit)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["adafruit"],
		allow: []
	},
	{
		id: "gl.adobe-client-id",
		pattern: "[\\w.-]{0,50}?(?:adobe)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["adobe"],
		allow: []
	},
	{
		id: "gl.adobe-client-secret",
		pattern: "\\b(p8e-[a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["p8e-"],
		allow: []
	},
	{
		id: "gl.age-secret-key",
		pattern: "AGE-SECRET-KEY-1[QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L]{58}",
		flags: "",
		keywords: ["age-secret-key-1"],
		allow: []
	},
	{
		id: "gl.airtable-api-key",
		pattern: "[\\w.-]{0,50}?(?:airtable)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{17})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["airtable"],
		allow: []
	},
	{
		id: "gl.airtable-personnal-access-token",
		pattern: "\\b(pat[[:alnum:]]{14}\\.[a-f0-9]{64})\\b",
		flags: "",
		keywords: ["airtable"],
		allow: []
	},
	{
		id: "gl.algolia-api-key",
		pattern: "[\\w.-]{0,50}?(?:algolia)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["algolia"],
		allow: []
	},
	{
		id: "gl.alibaba-access-key-id",
		pattern: "\\b(LTAI[a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["ltai"],
		allow: []
	},
	{
		id: "gl.alibaba-secret-key",
		pattern: "[\\w.-]{0,50}?(?:alibaba)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{30})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["alibaba"],
		allow: []
	},
	{
		id: "gl.anthropic-admin-api-key",
		pattern: "\\b(sk-ant-admin01-[a-zA-Z0-9_\\-]{93}AA)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		keywords: ["sk-ant-admin01"],
		allow: []
	},
	{
		id: "gl.anthropic-api-key",
		pattern: "\\b(sk-ant-api03-[a-zA-Z0-9_\\-]{93}AA)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		keywords: ["sk-ant-api03"],
		allow: []
	},
	{
		id: "gl.artifactory-api-key",
		pattern: "\\bAKCp[A-Za-z0-9]{69}\\b",
		flags: "",
		entropy: 4.5,
		keywords: ["akcp"],
		allow: []
	},
	{
		id: "gl.artifactory-reference-token",
		pattern: "\\bcmVmd[A-Za-z0-9]{59}\\b",
		flags: "",
		entropy: 4.5,
		keywords: ["cmvmd"],
		allow: []
	},
	{
		id: "gl.asana-client-id",
		pattern: "[\\w.-]{0,50}?(?:asana)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["asana"],
		allow: []
	},
	{
		id: "gl.asana-client-secret",
		pattern: "[\\w.-]{0,50}?(?:asana)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["asana"],
		allow: []
	},
	{
		id: "gl.atlassian-api-token",
		pattern: "[\\w.-]{0,50}?(?:(?:ATLASSIAN|[Aa]tlassian)|(?:CONFLUENCE|[Cc]onfluence)|(?:JIRA|[Jj]ira))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20}[a-f0-9]{4})(?:[\\x60'\"\\s;]|\\\\[nr]|$)|\\b(ATATT3[A-Za-z0-9_\\-=]{186})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3.5,
		keywords: [
			"atlassian",
			"confluence",
			"jira",
			"atatt3"
		],
		allow: []
	},
	{
		id: "gl.authress-service-client-access-key",
		pattern: "\\b((?:sc|ext|scauth|authress)_[a-z0-9]{5,30}\\.[a-z0-9]{4,6}\\.(?:acc)[_-][a-z0-9-]{10,32}\\.[a-z0-9+/_=-]{30,120})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: [
			"sc_",
			"ext_",
			"scauth_",
			"authress_"
		],
		allow: []
	},
	{
		id: "gl.aws-access-token",
		pattern: "\\b((?:A3T[A-Z0-9]|AKIA|ASIA|ABIA|ACCA)[A-Z2-7]{16})\\b",
		flags: "",
		entropy: 3,
		keywords: [
			"a3t",
			"akia",
			"asia",
			"abia",
			"acca"
		],
		allow: [".+EXAMPLE$"]
	},
	{
		id: "gl.aws-amazon-bedrock-api-key-long-lived",
		pattern: "\\b(ABSK[A-Za-z0-9+/]{109,269}={0,2})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["absk"],
		allow: []
	},
	{
		id: "gl.aws-amazon-bedrock-api-key-short-lived",
		pattern: "bedrock-api-key-YmVkcm9jay5hbWF6b25hd3MuY29t",
		flags: "",
		entropy: 3,
		keywords: ["bedrock-api-key-"],
		allow: []
	},
	{
		id: "gl.azure-ad-client-secret",
		pattern: "(?:^|[\\\\'\"\\x60\\s>=:(,)])([a-zA-Z0-9_~.]{3}\\dQ~[a-zA-Z0-9_~.-]{31,34})(?:$|[\\\\'\"\\x60\\s<),])",
		flags: "",
		entropy: 3,
		keywords: ["q~"],
		allow: []
	},
	{
		id: "gl.beamer-api-token",
		pattern: "[\\w.-]{0,50}?(?:beamer)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(b_[a-z0-9=_\\-]{44})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["beamer"],
		allow: []
	},
	{
		id: "gl.bitbucket-client-id",
		pattern: "[\\w.-]{0,50}?(?:bitbucket)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["bitbucket"],
		allow: []
	},
	{
		id: "gl.bitbucket-client-secret",
		pattern: "[\\w.-]{0,50}?(?:bitbucket)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["bitbucket"],
		allow: []
	},
	{
		id: "gl.bittrex-access-key",
		pattern: "[\\w.-]{0,50}?(?:bittrex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["bittrex"],
		allow: []
	},
	{
		id: "gl.bittrex-secret-key",
		pattern: "[\\w.-]{0,50}?(?:bittrex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["bittrex"],
		allow: []
	},
	{
		id: "gl.cisco-meraki-api-key",
		pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:(?:[Mm]eraki|MERAKI))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["meraki"],
		allow: []
	},
	{
		id: "gl.clickhouse-cloud-api-secret-key",
		pattern: "\\b(4b1d[A-Za-z0-9]{38})\\b",
		flags: "",
		entropy: 3,
		keywords: ["4b1d"],
		allow: []
	},
	{
		id: "gl.clojars-api-token",
		pattern: "CLOJARS_[a-z0-9]{60}",
		flags: "i",
		entropy: 2,
		keywords: ["clojars_"],
		allow: []
	},
	{
		id: "gl.cloudflare-api-key",
		pattern: "[\\w.-]{0,50}?(?:cloudflare)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["cloudflare"],
		allow: []
	},
	{
		id: "gl.cloudflare-global-api-key",
		pattern: "[\\w.-]{0,50}?(?:cloudflare)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{37})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["cloudflare"],
		allow: []
	},
	{
		id: "gl.cloudflare-origin-ca-key",
		pattern: "\\b(v1\\.0-[a-f0-9]{24}-[a-f0-9]{146})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["cloudflare", "v1.0-"],
		allow: []
	},
	{
		id: "gl.codecov-access-token",
		pattern: "[\\w.-]{0,50}?(?:codecov)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["codecov"],
		allow: []
	},
	{
		id: "gl.cohere-api-token",
		pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:cohere|CO_API_KEY)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-zA-Z0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 4,
		keywords: ["cohere", "co_api_key"],
		allow: []
	},
	{
		id: "gl.coinbase-access-token",
		pattern: "[\\w.-]{0,50}?(?:coinbase)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["coinbase"],
		allow: []
	},
	{
		id: "gl.confluent-access-token",
		pattern: "[\\w.-]{0,50}?(?:confluent)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["confluent"],
		allow: []
	},
	{
		id: "gl.confluent-secret-key",
		pattern: "[\\w.-]{0,50}?(?:confluent)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["confluent"],
		allow: []
	},
	{
		id: "gl.contentful-delivery-api-token",
		pattern: "[\\w.-]{0,50}?(?:contentful)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{43})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["contentful"],
		allow: []
	},
	{
		id: "gl.curl-auth-header",
		pattern: "\\bcurl\\b(?:.*?|.*?(?:[\\r\\n]{1,2}.*?){1,5})[ \\t\\n\\r](?:-H|--header)(?:=|[ \\t]{0,5})(?:\"(?:Authorization:[ \\t]{0,5}(?:Basic[ \\t]([a-z0-9+/]{8,}={0,3})|(?:Bearer|(?:Api-)?Token)[ \\t]([\\w=~@.+/-]{8,})|([\\w=~@.+/-]{8,}))|(?:(?:X-(?:[a-z]+-)?)?(?:Api-?)?(?:Key|Token)):[ \\t]{0,5}([\\w=~@.+/-]{8,}))\"|'(?:Authorization:[ \\t]{0,5}(?:Basic[ \\t]([a-z0-9+/]{8,}={0,3})|(?:Bearer|(?:Api-)?Token)[ \\t]([\\w=~@.+/-]{8,})|([\\w=~@.+/-]{8,}))|(?:(?:X-(?:[a-z]+-)?)?(?:Api-?)?(?:Key|Token)):[ \\t]{0,5}([\\w=~@.+/-]{8,}))')(?:\\B|\\s|$)",
		flags: "i",
		entropy: 2.75,
		keywords: ["curl"],
		allow: []
	},
	{
		id: "gl.curl-auth-user",
		pattern: "\\bcurl\\b(?:.*|.*(?:[\\r\\n]{1,2}.*){1,5})[ \\t\\n\\r](?:-u|--user)(?:=|[ \\t]{0,5})(\"(:[^\"]{3,}|[^:\"]{3,}:|[^:\"]{3,}:[^\"]{3,})\"|'([^:']{3,}:[^']{3,})'|((?:\"[^\"]{3,}\"|'[^']{3,}'|[\\w$@.-]+):(?:\"[^\"]{3,}\"|'[^']{3,}'|[\\w${}@.-]+)))(?:\\s|$)",
		flags: "",
		entropy: 2,
		keywords: ["curl"],
		allow: [
			"hash:4b439fa365473f9f",
			"hash:8c5f24b5cc02719d",
			"[^:]+:\\[[^]]+]",
			"hash:3ec53c162bf705fc"
		]
	},
	{
		id: "gl.databricks-api-token",
		pattern: "\\b(dapi[a-f0-9]{32}(?:-\\d)?)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["dapi"],
		allow: []
	},
	{
		id: "gl.datadog-access-token",
		pattern: "[\\w.-]{0,50}?(?:datadog)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["datadog"],
		allow: []
	},
	{
		id: "gl.defined-networking-api-token",
		pattern: "[\\w.-]{0,50}?(?:dnkey)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(dnkey-[a-z0-9=_\\-]{26}-[a-z0-9=_\\-]{52})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["dnkey"],
		allow: []
	},
	{
		id: "gl.digitalocean-access-token",
		pattern: "\\b(doo_v1_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["doo_v1_"],
		allow: []
	},
	{
		id: "gl.digitalocean-pat",
		pattern: "\\b(dop_v1_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["dop_v1_"],
		allow: []
	},
	{
		id: "gl.digitalocean-refresh-token",
		pattern: "\\b(dor_v1_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["dor_v1_"],
		allow: []
	},
	{
		id: "gl.discord-api-token",
		pattern: "[\\w.-]{0,50}?(?:discord)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["discord"],
		allow: []
	},
	{
		id: "gl.discord-client-id",
		pattern: "[\\w.-]{0,50}?(?:discord)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{18})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["discord"],
		allow: []
	},
	{
		id: "gl.discord-client-secret",
		pattern: "[\\w.-]{0,50}?(?:discord)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["discord"],
		allow: []
	},
	{
		id: "gl.doppler-api-token",
		pattern: "dp\\.pt\\.[a-z0-9]{43}",
		flags: "i",
		entropy: 2,
		keywords: ["dp.pt."],
		allow: []
	},
	{
		id: "gl.droneci-access-token",
		pattern: "[\\w.-]{0,50}?(?:droneci)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["droneci"],
		allow: []
	},
	{
		id: "gl.dropbox-api-token",
		pattern: "[\\w.-]{0,50}?(?:dropbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{15})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["dropbox"],
		allow: []
	},
	{
		id: "gl.dropbox-long-lived-api-token",
		pattern: "[\\w.-]{0,50}?(?:dropbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{11}(AAAAAAAAAA)[a-z0-9\\-_=]{43})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["dropbox"],
		allow: []
	},
	{
		id: "gl.dropbox-short-lived-api-token",
		pattern: "[\\w.-]{0,50}?(?:dropbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(sl\\.[a-z0-9\\-=_]{135})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["dropbox"],
		allow: []
	},
	{
		id: "gl.duffel-api-token",
		pattern: "duffel_(?:test|live)_[a-z0-9_\\-=]{43}",
		flags: "i",
		entropy: 2,
		keywords: ["duffel_"],
		allow: []
	},
	{
		id: "gl.dynatrace-api-token",
		pattern: "dt0c01\\.[a-z0-9]{24}\\.[a-z0-9]{64}",
		flags: "i",
		entropy: 4,
		keywords: ["dt0c01."],
		allow: []
	},
	{
		id: "gl.easypost-api-token",
		pattern: "\\bEZAK[a-z0-9]{54}\\b",
		flags: "i",
		entropy: 2,
		keywords: ["ezak"],
		allow: []
	},
	{
		id: "gl.easypost-test-api-token",
		pattern: "\\bEZTK[a-z0-9]{54}\\b",
		flags: "i",
		entropy: 2,
		keywords: ["eztk"],
		allow: []
	},
	{
		id: "gl.etsy-access-token",
		pattern: "[\\w.-]{0,50}?(?:(?:ETSY|[Ee]tsy))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["etsy"],
		allow: []
	},
	{
		id: "gl.facebook-access-token",
		pattern: "\\b(\\d{15,16}(\\||%)[0-9a-z\\-_]{27,40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["facebook"],
		allow: []
	},
	{
		id: "gl.facebook-page-access-token",
		pattern: "\\b(EAA[MC][a-z0-9]{100,})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 4,
		keywords: ["eaam", "eaac"],
		allow: []
	},
	{
		id: "gl.facebook-secret",
		pattern: "[\\w.-]{0,50}?(?:facebook)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["facebook"],
		allow: []
	},
	{
		id: "gl.fastly-api-token",
		pattern: "[\\w.-]{0,50}?(?:fastly)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["fastly"],
		allow: []
	},
	{
		id: "gl.finicity-api-token",
		pattern: "[\\w.-]{0,50}?(?:finicity)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["finicity"],
		allow: []
	},
	{
		id: "gl.finicity-client-secret",
		pattern: "[\\w.-]{0,50}?(?:finicity)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["finicity"],
		allow: []
	},
	{
		id: "gl.finnhub-access-token",
		pattern: "[\\w.-]{0,50}?(?:finnhub)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["finnhub"],
		allow: []
	},
	{
		id: "gl.flickr-access-token",
		pattern: "[\\w.-]{0,50}?(?:flickr)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["flickr"],
		allow: []
	},
	{
		id: "gl.flutterwave-encryption-key",
		pattern: "FLWSECK_TEST-[a-h0-9]{12}",
		flags: "i",
		entropy: 2,
		keywords: ["flwseck_test"],
		allow: []
	},
	{
		id: "gl.flutterwave-public-key",
		pattern: "FLWPUBK_TEST-[a-h0-9]{32}-X",
		flags: "i",
		entropy: 2,
		keywords: ["flwpubk_test"],
		allow: []
	},
	{
		id: "gl.flutterwave-secret-key",
		pattern: "FLWSECK_TEST-[a-h0-9]{32}-X",
		flags: "i",
		entropy: 2,
		keywords: ["flwseck_test"],
		allow: []
	},
	{
		id: "gl.flyio-access-token",
		pattern: "\\b((?:fo1_[\\w-]{43}|fm1[ar]_[a-zA-Z0-9+\\/]{100,}={0,3}|fm2_[a-zA-Z0-9+\\/]{100,}={0,3}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 4,
		keywords: [
			"fo1_",
			"fm1",
			"fm2_"
		],
		allow: []
	},
	{
		id: "gl.frameio-api-token",
		pattern: "fio-u-[a-z0-9\\-_=]{64}",
		flags: "i",
		keywords: ["fio-u-"],
		allow: []
	},
	{
		id: "gl.freshbooks-access-token",
		pattern: "[\\w.-]{0,50}?(?:freshbooks)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["freshbooks"],
		allow: []
	},
	{
		id: "gl.gcp-api-key",
		pattern: "\\b(AIza[\\w-]{35})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 4,
		keywords: ["aiza"],
		allow: [
			"hash:739ddd87d20ff850",
			"hash:f09512740efbcadd",
			"hash:0af7ca9d52c5906a",
			"hash:4e1351cbe54c5cf0",
			"hash:b8782c2e56a1596f",
			"hash:965bd60aae0c9c9f",
			"hash:1845a427a9706a7c",
			"hash:00d9b068ab995481",
			"hash:af8fab00fc361e05",
			"hash:722ef8d0f173f3a1",
			"hash:c8a510e91928fb92",
			"hash:1751c16caa2d7ad1",
			"hash:f50c0e72ff2eb25b",
			"hash:6a41f911b36487e2",
			"hash:8ee1d8478d9d4ab4",
			"hash:b188721196ab7e8e"
		]
	},
	{
		id: "gl.generic-api-key",
		pattern: "[\\w.-]{0,50}?(?:access|auth|(?:[Aa]pi|API)|credential|creds|key|passw(?:or)?d|secret|token)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([\\w.=-]{10,150}|[a-z0-9][a-z0-9+/]{11,}={0,3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3.5,
		keywords: [
			"access",
			"api",
			"auth",
			"key",
			"credential",
			"creds",
			"passwd",
			"password",
			"secret",
			"token"
		],
		allow: [
			"^[a-zA-Z_.-]+$",
			"hash:a817ed442510945e",
			"hash:4f5a363e8ef68a98",
			"hash:1d4655dd85a67969",
			"hash:b7a71774840bb9a3",
			"hash:56691f398835a8d2",
			"hash:448c63e79f2c10b3"
		]
	},
	{
		id: "gl.github-app-token",
		pattern: "(?:ghu|ghs)_[0-9a-zA-Z]{36}",
		flags: "",
		entropy: 3,
		keywords: ["ghu_", "ghs_"],
		allow: []
	},
	{
		id: "gl.github-fine-grained-pat",
		pattern: "github_pat_\\w{82}",
		flags: "",
		entropy: 3,
		keywords: ["github_pat_"],
		allow: []
	},
	{
		id: "gl.github-oauth",
		pattern: "gho_[0-9a-zA-Z]{36}",
		flags: "",
		entropy: 3,
		keywords: ["gho_"],
		allow: []
	},
	{
		id: "gl.github-pat",
		pattern: "ghp_[0-9a-zA-Z]{36}",
		flags: "",
		entropy: 3,
		keywords: ["ghp_"],
		allow: []
	},
	{
		id: "gl.github-refresh-token",
		pattern: "ghr_[0-9a-zA-Z]{36}",
		flags: "",
		entropy: 3,
		keywords: ["ghr_"],
		allow: []
	},
	{
		id: "gl.gitlab-cicd-job-token",
		pattern: "glcbt-[0-9a-zA-Z]{1,5}_[0-9a-zA-Z_-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["glcbt-"],
		allow: []
	},
	{
		id: "gl.gitlab-deploy-token",
		pattern: "gldt-[0-9a-zA-Z_\\-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["gldt-"],
		allow: []
	},
	{
		id: "gl.gitlab-feature-flag-client-token",
		pattern: "glffct-[0-9a-zA-Z_\\-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["glffct-"],
		allow: []
	},
	{
		id: "gl.gitlab-feed-token",
		pattern: "glft-[0-9a-zA-Z_\\-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["glft-"],
		allow: []
	},
	{
		id: "gl.gitlab-incoming-mail-token",
		pattern: "glimt-[0-9a-zA-Z_\\-]{25}",
		flags: "",
		entropy: 3,
		keywords: ["glimt-"],
		allow: []
	},
	{
		id: "gl.gitlab-kubernetes-agent-token",
		pattern: "glagent-[0-9a-zA-Z_\\-]{50}",
		flags: "",
		entropy: 3,
		keywords: ["glagent-"],
		allow: []
	},
	{
		id: "gl.gitlab-oauth-app-secret",
		pattern: "gloas-[0-9a-zA-Z_\\-]{64}",
		flags: "",
		entropy: 3,
		keywords: ["gloas-"],
		allow: []
	},
	{
		id: "gl.gitlab-pat",
		pattern: "glpat-[\\w-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["glpat-"],
		allow: []
	},
	{
		id: "gl.gitlab-pat-routable",
		pattern: "\\bglpat-[0-9a-zA-Z_-]{27,300}\\.[0-9a-z]{2}[0-9a-z]{7}\\b",
		flags: "",
		entropy: 4,
		keywords: ["glpat-"],
		allow: []
	},
	{
		id: "gl.gitlab-ptt",
		pattern: "glptt-[0-9a-f]{40}",
		flags: "",
		entropy: 3,
		keywords: ["glptt-"],
		allow: []
	},
	{
		id: "gl.gitlab-rrt",
		pattern: "GR1348941[\\w-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["gr1348941"],
		allow: []
	},
	{
		id: "gl.gitlab-runner-authentication-token",
		pattern: "glrt-[0-9a-zA-Z_\\-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["glrt-"],
		allow: []
	},
	{
		id: "gl.gitlab-runner-authentication-token-routable",
		pattern: "\\bglrt-t\\d_[0-9a-zA-Z_\\-]{27,300}\\.[0-9a-z]{2}[0-9a-z]{7}\\b",
		flags: "",
		entropy: 4,
		keywords: ["glrt-"],
		allow: []
	},
	{
		id: "gl.gitlab-scim-token",
		pattern: "glsoat-[0-9a-zA-Z_\\-]{20}",
		flags: "",
		entropy: 3,
		keywords: ["glsoat-"],
		allow: []
	},
	{
		id: "gl.gitlab-session-cookie",
		pattern: "_gitlab_session=[0-9a-z]{32}",
		flags: "",
		entropy: 3,
		keywords: ["_gitlab_session="],
		allow: []
	},
	{
		id: "gl.gitter-access-token",
		pattern: "[\\w.-]{0,50}?(?:gitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["gitter"],
		allow: []
	},
	{
		id: "gl.gocardless-api-token",
		pattern: "[\\w.-]{0,50}?(?:gocardless)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(live_[a-z0-9\\-_=]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["live_", "gocardless"],
		allow: []
	},
	{
		id: "gl.grafana-api-key",
		pattern: "\\b(eyJrIjoi[A-Za-z0-9]{70,400}={0,3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["eyjrijoi"],
		allow: []
	},
	{
		id: "gl.grafana-cloud-api-token",
		pattern: "\\b(glc_[A-Za-z0-9+/]{32,400}={0,3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["glc_"],
		allow: []
	},
	{
		id: "gl.grafana-service-account-token",
		pattern: "\\b(glsa_[A-Za-z0-9]{32}_[A-Fa-f0-9]{8})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["glsa_"],
		allow: []
	},
	{
		id: "gl.harness-api-key",
		pattern: "(?:pat|sat)\\.[a-zA-Z0-9_-]{22}\\.[a-zA-Z0-9]{24}\\.[a-zA-Z0-9]{20}",
		flags: "",
		keywords: ["pat.", "sat."],
		allow: []
	},
	{
		id: "gl.hashicorp-tf-api-token",
		pattern: "[a-z0-9]{14}\\.(?:atlasv1)\\.[a-z0-9\\-_=]{60,70}",
		flags: "i",
		entropy: 3.5,
		keywords: ["atlasv1"],
		allow: []
	},
	{
		id: "gl.heroku-api-key",
		pattern: "[\\w.-]{0,50}?(?:heroku)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["heroku"],
		allow: []
	},
	{
		id: "gl.heroku-api-key-v2",
		pattern: "\\b((HRKU-AA[0-9a-zA-Z_-]{58}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 4,
		keywords: ["hrku-aa"],
		allow: []
	},
	{
		id: "gl.hubspot-api-key",
		pattern: "[\\w.-]{0,50}?(?:hubspot)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["hubspot"],
		allow: []
	},
	{
		id: "gl.huggingface-access-token",
		pattern: "\\b(hf_(?:[a-z]{34}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["hf_"],
		allow: []
	},
	{
		id: "gl.huggingface-organization-api-token",
		pattern: "\\b(api_org_(?:[a-z]{34}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["api_org_"],
		allow: []
	},
	{
		id: "gl.infracost-api-token",
		pattern: "\\b(ico-[a-zA-Z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["ico-"],
		allow: []
	},
	{
		id: "gl.intercom-api-key",
		pattern: "[\\w.-]{0,50}?(?:intercom)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{60})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["intercom"],
		allow: []
	},
	{
		id: "gl.intra42-client-secret",
		pattern: "\\b(s-s4t2(?:ud|af)-[abcdef0123456789]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: [
			"intra",
			"s-s4t2ud-",
			"s-s4t2af-"
		],
		allow: []
	},
	{
		id: "gl.jfrog-api-key",
		pattern: "[\\w.-]{0,50}?(?:jfrog|artifactory|bintray|xray)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{73})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"jfrog",
			"artifactory",
			"bintray",
			"xray"
		],
		allow: []
	},
	{
		id: "gl.jfrog-identity-token",
		pattern: "[\\w.-]{0,50}?(?:jfrog|artifactory|bintray|xray)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"jfrog",
			"artifactory",
			"bintray",
			"xray"
		],
		allow: []
	},
	{
		id: "gl.jwt",
		pattern: "\\b(ey[a-zA-Z0-9]{17,}\\.ey[a-zA-Z0-9\\/\\\\_-]{17,}\\.(?:[a-zA-Z0-9\\/\\\\_-]{10,}={0,2})?)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["ey"],
		allow: []
	},
	{
		id: "gl.jwt-base64",
		pattern: "\\bZXlK(?:(?<alg>aGJHY2lPaU)|(?<apu>aGNIVWlPaU)|(?<apv>aGNIWWlPaU)|(?<aud>aGRXUWlPaU)|(?<b64>aU5qUWlP)|(?<crit>amNtbDBJanBi)|(?<cty>amRIa2lPaU)|(?<epk>bGNHc2lPbn)|(?<enc>bGJtTWlPaU)|(?<jku>cWEzVWlPaU)|(?<jwk>cWQyc2lPb)|(?<iss>cGMzTWlPaU)|(?<iv>cGRpSTZJ)|(?<kid>cmFXUWlP)|(?<key_ops>clpYbGZiM0J6SWpwY)|(?<kty>cmRIa2lPaUp)|(?<nonce>dWIyNWpaU0k2)|(?<p2c>d01tTWlP)|(?<p2s>d01uTWlPaU)|(?<ppt>d2NIUWlPaU)|(?<sub>emRXSWlPaU)|(?<svt>emRuUWlP)|(?<tag>MFlXY2lPaU)|(?<typ>MGVYQWlPaUp)|(?<url>MWNtd2l)|(?<use>MWMyVWlPaUp)|(?<ver>MlpYSWlPaU)|(?<version>MlpYSnphVzl1SWpv)|(?<x>NElqb2)|(?<x5c>NE5XTWlP)|(?<x5t>NE5YUWlPaU)|(?<x5ts256>NE5YUWpVekkxTmlJNkl)|(?<x5u>NE5YVWlPaU)|(?<zip>NmFYQWlPaU))[a-zA-Z0-9\\/\\\\_+\\-\\r\\n]{40,}={0,2}",
		flags: "",
		entropy: 2,
		keywords: ["zxlk"],
		allow: []
	},
	{
		id: "gl.kraken-access-token",
		pattern: "[\\w.-]{0,50}?(?:kraken)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9\\/=_\\+\\-]{80,90})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["kraken"],
		allow: []
	},
	{
		id: "gl.kucoin-access-token",
		pattern: "[\\w.-]{0,50}?(?:kucoin)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["kucoin"],
		allow: []
	},
	{
		id: "gl.kucoin-secret-key",
		pattern: "[\\w.-]{0,50}?(?:kucoin)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["kucoin"],
		allow: []
	},
	{
		id: "gl.launchdarkly-access-token",
		pattern: "[\\w.-]{0,50}?(?:launchdarkly)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["launchdarkly"],
		allow: []
	},
	{
		id: "gl.linear-api-key",
		pattern: "lin_api_[a-z0-9]{40}",
		flags: "i",
		entropy: 2,
		keywords: ["lin_api_"],
		allow: []
	},
	{
		id: "gl.linear-client-secret",
		pattern: "[\\w.-]{0,50}?(?:linear)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["linear"],
		allow: []
	},
	{
		id: "gl.linkedin-client-id",
		pattern: "[\\w.-]{0,50}?(?:linked[_-]?in)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{14})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: [
			"linkedin",
			"linked_in",
			"linked-in"
		],
		allow: []
	},
	{
		id: "gl.linkedin-client-secret",
		pattern: "[\\w.-]{0,50}?(?:linked[_-]?in)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: [
			"linkedin",
			"linked_in",
			"linked-in"
		],
		allow: []
	},
	{
		id: "gl.lob-api-key",
		pattern: "[\\w.-]{0,50}?(?:lob)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}((live|test)_[a-f0-9]{35})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["test_", "live_"],
		allow: []
	},
	{
		id: "gl.lob-pub-api-key",
		pattern: "[\\w.-]{0,50}?(?:lob)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}((test|live)_pub_[a-f0-9]{31})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"test_pub",
			"live_pub",
			"_pub"
		],
		allow: []
	},
	{
		id: "gl.looker-client-id",
		pattern: "[\\w.-]{0,50}?(?:looker)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["looker"],
		allow: []
	},
	{
		id: "gl.looker-client-secret",
		pattern: "[\\w.-]{0,50}?(?:looker)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["looker"],
		allow: []
	},
	{
		id: "gl.mailchimp-api-key",
		pattern: "[\\w.-]{0,50}?(?:MailchimpSDK.initialize|mailchimp)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32}-us\\d\\d)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["mailchimp"],
		allow: []
	},
	{
		id: "gl.mailgun-private-api-token",
		pattern: "[\\w.-]{0,50}?(?:mailgun)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(key-[a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["mailgun"],
		allow: []
	},
	{
		id: "gl.mailgun-pub-key",
		pattern: "[\\w.-]{0,50}?(?:mailgun)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(pubkey-[a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["mailgun"],
		allow: []
	},
	{
		id: "gl.mailgun-signing-key",
		pattern: "[\\w.-]{0,50}?(?:mailgun)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-h0-9]{32}-[a-h0-9]{8}-[a-h0-9]{8})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["mailgun"],
		allow: []
	},
	{
		id: "gl.mapbox-api-token",
		pattern: "[\\w.-]{0,50}?(?:mapbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(pk\\.[a-z0-9]{60}\\.[a-z0-9]{22})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["mapbox"],
		allow: []
	},
	{
		id: "gl.mattermost-access-token",
		pattern: "[\\w.-]{0,50}?(?:mattermost)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{26})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["mattermost"],
		allow: []
	},
	{
		id: "gl.maxmind-license-key",
		pattern: "\\b([A-Za-z0-9]{6}_[A-Za-z0-9]{29}_mmk)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 4,
		keywords: ["_mmk"],
		allow: []
	},
	{
		id: "gl.messagebird-api-token",
		pattern: "[\\w.-]{0,50}?(?:message[_-]?bird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{25})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"messagebird",
			"message-bird",
			"message_bird"
		],
		allow: []
	},
	{
		id: "gl.messagebird-client-id",
		pattern: "[\\w.-]{0,50}?(?:message[_-]?bird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"messagebird",
			"message-bird",
			"message_bird"
		],
		allow: []
	},
	{
		id: "gl.microsoft-teams-webhook",
		pattern: "https://[a-z0-9]+\\.webhook\\.office\\.com/webhookb2/[a-z0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}@[a-z0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}/IncomingWebhook/[a-z0-9]{32}/[a-z0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}",
		flags: "",
		keywords: [
			"webhook.office.com",
			"webhookb2",
			"incomingwebhook"
		],
		allow: []
	},
	{
		id: "gl.netlify-access-token",
		pattern: "[\\w.-]{0,50}?(?:netlify)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{40,46})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["netlify"],
		allow: []
	},
	{
		id: "gl.new-relic-browser-api-token",
		pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(NRJS-[a-f0-9]{19})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["nrjs-"],
		allow: []
	},
	{
		id: "gl.new-relic-insert-key",
		pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(NRII-[a-z0-9-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["nrii-"],
		allow: []
	},
	{
		id: "gl.new-relic-user-api-id",
		pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"new-relic",
			"newrelic",
			"new_relic"
		],
		allow: []
	},
	{
		id: "gl.new-relic-user-api-key",
		pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(NRAK-[a-z0-9]{27})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["nrak"],
		allow: []
	},
	{
		id: "gl.notion-api-token",
		pattern: "\\b(ntn_[0-9]{11}[A-Za-z0-9]{32}[A-Za-z0-9]{3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 4,
		keywords: ["ntn_"],
		allow: []
	},
	{
		id: "gl.npm-access-token",
		pattern: "\\b(npm_[a-z0-9]{36})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["npm_"],
		allow: []
	},
	{
		id: "gl.nytimes-access-token",
		pattern: "[\\w.-]{0,50}?(?:nytimes|new-york-times,|newyorktimes)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: [
			"nytimes",
			"new-york-times",
			"newyorktimes"
		],
		allow: []
	},
	{
		id: "gl.octopus-deploy-api-key",
		pattern: "\\b(API-[A-Z0-9]{26})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["api-"],
		allow: []
	},
	{
		id: "gl.okta-access-token",
		pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:(?:[Oo]kta|OKTA))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(00[\\w=\\-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 4,
		keywords: ["okta"],
		allow: []
	},
	{
		id: "gl.openai-api-key",
		pattern: "\\b(sk-(?:proj|svcacct|admin)-(?:[A-Za-z0-9_-]{74}|[A-Za-z0-9_-]{58})T3BlbkFJ(?:[A-Za-z0-9_-]{74}|[A-Za-z0-9_-]{58})\\b|sk-[a-zA-Z0-9]{20}T3BlbkFJ[a-zA-Z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["t3blbkfj"],
		allow: []
	},
	{
		id: "gl.openshift-user-token",
		pattern: "\\b(sha256~[\\w-]{43})(?:[^\\w-]|$)",
		flags: "",
		entropy: 3.5,
		keywords: ["sha256~"],
		allow: []
	},
	{
		id: "gl.perplexity-api-key",
		pattern: "\\b(pplx-[a-zA-Z0-9]{48})(?:[\\x60'\"\\s;]|\\\\[nr]|$|\\b)",
		flags: "",
		entropy: 4,
		keywords: ["pplx-"],
		allow: []
	},
	{
		id: "gl.plaid-api-token",
		pattern: "[\\w.-]{0,50}?(?:plaid)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(access-(?:sandbox|development|production)-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["plaid"],
		allow: []
	},
	{
		id: "gl.plaid-client-id",
		pattern: "[\\w.-]{0,50}?(?:plaid)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3.5,
		keywords: ["plaid"],
		allow: []
	},
	{
		id: "gl.plaid-secret-key",
		pattern: "[\\w.-]{0,50}?(?:plaid)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{30})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3.5,
		keywords: ["plaid"],
		allow: []
	},
	{
		id: "gl.planetscale-api-token",
		pattern: "\\b(pscale_tkn_[\\w=\\.-]{32,64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["pscale_tkn_"],
		allow: []
	},
	{
		id: "gl.planetscale-oauth-token",
		pattern: "\\b(pscale_oauth_[\\w=\\.-]{32,64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["pscale_oauth_"],
		allow: []
	},
	{
		id: "gl.planetscale-password",
		pattern: "\\b(pscale_pw_[\\w=\\.-]{32,64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["pscale_pw_"],
		allow: []
	},
	{
		id: "gl.postman-api-token",
		pattern: "\\b(PMAK-[a-f0-9]{24}\\-[a-f0-9]{34})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["pmak-"],
		allow: []
	},
	{
		id: "gl.prefect-api-token",
		pattern: "\\b(pnu_[a-zA-Z0-9]{36})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["pnu_"],
		allow: []
	},
	{
		id: "gl.private-key",
		pattern: "-----BEGIN[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----[\\s\\S-]{64,}?KEY(?: BLOCK)?-----",
		flags: "i",
		keywords: ["-----begin"],
		allow: []
	},
	{
		id: "gl.privateai-api-token",
		pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:private[_-]?ai)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: [
			"privateai",
			"private_ai",
			"private-ai"
		],
		allow: []
	},
	{
		id: "gl.pulumi-api-token",
		pattern: "\\b(pul-[a-f0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["pul-"],
		allow: []
	},
	{
		id: "gl.pypi-upload-token",
		pattern: "pypi-AgEIcHlwaS5vcmc[\\w-]{50,1000}",
		flags: "",
		entropy: 3,
		keywords: ["pypi-ageichlwas5vcmc"],
		allow: []
	},
	{
		id: "gl.rapidapi-access-token",
		pattern: "[\\w.-]{0,50}?(?:rapidapi)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{50})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["rapidapi"],
		allow: []
	},
	{
		id: "gl.readme-api-token",
		pattern: "\\b(rdme_[a-z0-9]{70})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["rdme_"],
		allow: []
	},
	{
		id: "gl.rubygems-api-token",
		pattern: "\\b(rubygems_[a-f0-9]{48})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["rubygems_"],
		allow: []
	},
	{
		id: "gl.scalingo-api-token",
		pattern: "\\b(tk-us-[\\w-]{48})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["tk-us-"],
		allow: []
	},
	{
		id: "gl.sendbird-access-id",
		pattern: "[\\w.-]{0,50}?(?:sendbird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["sendbird"],
		allow: []
	},
	{
		id: "gl.sendbird-access-token",
		pattern: "[\\w.-]{0,50}?(?:sendbird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["sendbird"],
		allow: []
	},
	{
		id: "gl.sendgrid-api-token",
		pattern: "\\b(SG\\.[a-z0-9=_\\-\\.]{66})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["sg."],
		allow: []
	},
	{
		id: "gl.sendinblue-api-token",
		pattern: "\\b(xkeysib-[a-f0-9]{64}\\-[a-z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 2,
		keywords: ["xkeysib-"],
		allow: []
	},
	{
		id: "gl.sentry-access-token",
		pattern: "[\\w.-]{0,50}?(?:sentry)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["sentry"],
		allow: []
	},
	{
		id: "gl.sentry-org-token",
		pattern: "\\bsntrys_eyJpYXQiO[a-zA-Z0-9+/]{10,200}(?:LCJyZWdpb25fdXJs|InJlZ2lvbl91cmwi|cmVnaW9uX3VybCI6)[a-zA-Z0-9+/]{10,200}={0,2}_[a-zA-Z0-9+/]{43}(?:[^a-zA-Z0-9+/]|$)",
		flags: "",
		entropy: 4.5,
		keywords: ["sntrys_eyjpyxqio"],
		allow: []
	},
	{
		id: "gl.sentry-user-token",
		pattern: "\\b(sntryu_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3.5,
		keywords: ["sntryu_"],
		allow: []
	},
	{
		id: "gl.settlemint-application-access-token",
		pattern: "\\b(sm_aat_[a-zA-Z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["sm_aat"],
		allow: []
	},
	{
		id: "gl.settlemint-personal-access-token",
		pattern: "\\b(sm_pat_[a-zA-Z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["sm_pat"],
		allow: []
	},
	{
		id: "gl.settlemint-service-access-token",
		pattern: "\\b(sm_sat_[a-zA-Z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 3,
		keywords: ["sm_sat"],
		allow: []
	},
	{
		id: "gl.shippo-api-token",
		pattern: "\\b(shippo_(?:live|test)_[a-fA-F0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["shippo_"],
		allow: []
	},
	{
		id: "gl.shopify-access-token",
		pattern: "shpat_[a-fA-F0-9]{32}",
		flags: "",
		entropy: 2,
		keywords: ["shpat_"],
		allow: []
	},
	{
		id: "gl.shopify-custom-access-token",
		pattern: "shpca_[a-fA-F0-9]{32}",
		flags: "",
		entropy: 2,
		keywords: ["shpca_"],
		allow: []
	},
	{
		id: "gl.shopify-private-app-access-token",
		pattern: "shppa_[a-fA-F0-9]{32}",
		flags: "",
		entropy: 2,
		keywords: ["shppa_"],
		allow: []
	},
	{
		id: "gl.shopify-shared-secret",
		pattern: "shpss_[a-fA-F0-9]{32}",
		flags: "",
		entropy: 2,
		keywords: ["shpss_"],
		allow: []
	},
	{
		id: "gl.sidekiq-secret",
		pattern: "[\\w.-]{0,50}?(?:BUNDLE_ENTERPRISE__CONTRIBSYS__COM|BUNDLE_GEMS__CONTRIBSYS__COM)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{8}:[a-f0-9]{8})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["bundle_enterprise__contribsys__com", "bundle_gems__contribsys__com"],
		allow: []
	},
	{
		id: "gl.sidekiq-sensitive-url",
		pattern: "\\bhttps?://([a-f0-9]{8}:[a-f0-9]{8})@(?:gems.contribsys.com|enterprise.contribsys.com)(?:[\\/|\\#|\\?|:]|$)",
		flags: "i",
		keywords: ["gems.contribsys.com", "enterprise.contribsys.com"],
		allow: []
	},
	{
		id: "gl.slack-app-token",
		pattern: "xapp-\\d-[A-Z0-9]+-\\d+-[a-z0-9]+",
		flags: "i",
		entropy: 2,
		keywords: ["xapp"],
		allow: []
	},
	{
		id: "gl.slack-bot-token",
		pattern: "xoxb-[0-9]{10,13}-[0-9]{10,13}[a-zA-Z0-9-]*",
		flags: "",
		entropy: 3,
		keywords: ["xoxb"],
		allow: []
	},
	{
		id: "gl.slack-config-access-token",
		pattern: "xoxe.xox[bp]-\\d-[A-Z0-9]{163,166}",
		flags: "i",
		entropy: 2,
		keywords: ["xoxe.xoxb-", "xoxe.xoxp-"],
		allow: []
	},
	{
		id: "gl.slack-config-refresh-token",
		pattern: "xoxe-\\d-[A-Z0-9]{146}",
		flags: "i",
		entropy: 2,
		keywords: ["xoxe-"],
		allow: []
	},
	{
		id: "gl.slack-legacy-bot-token",
		pattern: "xoxb-[0-9]{8,14}-[a-zA-Z0-9]{18,26}",
		flags: "",
		entropy: 2,
		keywords: ["xoxb"],
		allow: []
	},
	{
		id: "gl.slack-legacy-token",
		pattern: "xox[os]-\\d+-\\d+-\\d+-[a-fA-F\\d]+",
		flags: "",
		entropy: 2,
		keywords: ["xoxo", "xoxs"],
		allow: []
	},
	{
		id: "gl.slack-legacy-workspace-token",
		pattern: "xox[ar]-(?:\\d-)?[0-9a-zA-Z]{8,48}",
		flags: "",
		entropy: 2,
		keywords: ["xoxa", "xoxr"],
		allow: []
	},
	{
		id: "gl.slack-user-token",
		pattern: "xox[pe](?:-[0-9]{10,13}){3}-[a-zA-Z0-9-]{28,34}",
		flags: "",
		entropy: 2,
		keywords: ["xoxp-", "xoxe-"],
		allow: []
	},
	{
		id: "gl.slack-webhook-url",
		pattern: "(?:https?://)?hooks.slack.com/(?:services|workflows|triggers)/[A-Za-z0-9+/]{43,56}",
		flags: "",
		keywords: ["hooks.slack.com"],
		allow: []
	},
	{
		id: "gl.snyk-api-token",
		pattern: "[\\w.-]{0,50}?(?:snyk[_.-]?(?:(?:api|oauth)[_.-]?)?(?:key|token))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["snyk"],
		allow: []
	},
	{
		id: "gl.sonar-api-token",
		pattern: "[\\w.-]{0,50}?(?:sonar[_.-]?(login|token))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}((?:squ_|sqp_|sqa_)?[a-z0-9=_\\-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		group: 2,
		keywords: ["sonar"],
		allow: []
	},
	{
		id: "gl.sourcegraph-access-token",
		pattern: "\\b(\\b(sgp_(?:[a-fA-F0-9]{16}|local)_[a-fA-F0-9]{40}|sgp_[a-fA-F0-9]{40}|[a-fA-F0-9]{40})\\b)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["sgp_", "sourcegraph"],
		allow: []
	},
	{
		id: "gl.square-access-token",
		pattern: "\\b((?:EAAA|sq0atp-)[\\w-]{22,60})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: ["sq0atp-", "eaaa"],
		allow: []
	},
	{
		id: "gl.squarespace-access-token",
		pattern: "[\\w.-]{0,50}?(?:squarespace)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["squarespace"],
		allow: []
	},
	{
		id: "gl.stripe-access-token",
		pattern: "\\b((?:sk|rk)_(?:test|live|prod)_[a-zA-Z0-9]{10,99})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 2,
		keywords: [
			"sk_test",
			"sk_live",
			"sk_prod",
			"rk_test",
			"rk_live",
			"rk_prod"
		],
		allow: []
	},
	{
		id: "gl.sumologic-access-id",
		pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:(?:[Ss]umo|SUMO))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(su[a-zA-Z0-9]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["sumo"],
		allow: []
	},
	{
		id: "gl.sumologic-access-token",
		pattern: "[\\w.-]{0,50}?(?:(?:[Ss]umo|SUMO))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3,
		keywords: ["sumo"],
		allow: []
	},
	{
		id: "gl.telegram-bot-api-token",
		pattern: "[\\w.-]{0,50}?(?:telegr)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{5,16}:(?:A)[a-z0-9_\\-]{34})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["telegr"],
		allow: []
	},
	{
		id: "gl.travisci-access-token",
		pattern: "[\\w.-]{0,50}?(?:travis)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{22})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["travis"],
		allow: []
	},
	{
		id: "gl.twilio-api-key",
		pattern: "SK[0-9a-fA-F]{32}",
		flags: "",
		entropy: 3,
		keywords: ["sk"],
		allow: []
	},
	{
		id: "gl.twitch-api-token",
		pattern: "[\\w.-]{0,50}?(?:twitch)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{30})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["twitch"],
		allow: []
	},
	{
		id: "gl.twitter-access-secret",
		pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{45})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["twitter"],
		allow: []
	},
	{
		id: "gl.twitter-access-token",
		pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{15,25}-[a-zA-Z0-9]{20,40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["twitter"],
		allow: []
	},
	{
		id: "gl.twitter-api-key",
		pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{25})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["twitter"],
		allow: []
	},
	{
		id: "gl.twitter-api-secret",
		pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{50})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["twitter"],
		allow: []
	},
	{
		id: "gl.twitter-bearer-token",
		pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(A{22}[a-zA-Z0-9%]{80,100})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["twitter"],
		allow: []
	},
	{
		id: "gl.typeform-api-token",
		pattern: "[\\w.-]{0,50}?(?:typeform)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(tfp_[a-z0-9\\-_\\.=]{59})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["tfp_"],
		allow: []
	},
	{
		id: "gl.vault-batch-token",
		pattern: "\\b(hvb\\.[\\w-]{138,300})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "",
		entropy: 4,
		keywords: ["hvb."],
		allow: []
	},
	{
		id: "gl.vault-service-token",
		pattern: "\\b((?:hvs\\.[\\w-]{90,120}|s\\.(?:[a-z0-9]{24})))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		entropy: 3.5,
		keywords: ["hvs.", "s."],
		allow: ["s\\.[A-Za-z]{24}"]
	},
	{
		id: "gl.yandex-access-token",
		pattern: "[\\w.-]{0,50}?(?:yandex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(t1\\.[A-Z0-9a-z_-]+[=]{0,2}\\.[A-Z0-9a-z_-]{86}[=]{0,2})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["yandex"],
		allow: []
	},
	{
		id: "gl.yandex-api-key",
		pattern: "[\\w.-]{0,50}?(?:yandex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(AQVN[A-Za-z0-9_\\-]{35,38})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["yandex"],
		allow: []
	},
	{
		id: "gl.yandex-aws-access-token",
		pattern: "[\\w.-]{0,50}?(?:yandex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(YC[a-zA-Z0-9_\\-]{38})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["yandex"],
		allow: []
	},
	{
		id: "gl.zendesk-secret-key",
		pattern: "[\\w.-]{0,50}?(?:zendesk)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
		flags: "i",
		keywords: ["zendesk"],
		allow: []
	}
];
// src/client/detector/fingerprint.ts
/**
* A stable, non-reversible fingerprint of one text.
*
* Two 32-bit FNV-1a lanes with different offsets, hex-joined: 64 bits of
* collision space is plenty for "is this the same draft" inside one session,
* and the value cannot be walked back to the text it came from.
*
* Both halves compute it: the host over the text it sees at a seam, the client
* over the redacted draft it just produced. The two never coincide — a
* redacted draft contains only placeholders — so this is a correlation aid,
* not a join key.
*/
function textFingerprint(text) {
	let a = 2166136261;
	let b = 16777619;
	for (let i = 0; i < text.length; i += 1) {
		const code = text.charCodeAt(i);
		a ^= code;
		a = Math.imul(a, 16777619);
		b ^= code + i;
		b = Math.imul(b, 2166136261);
	}
	return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
}
// src/client/detector/gitleaks.ts
/**
* Adapter from the generated gitleaks rule table to this plugin's `Rule` shape.
*
* gitleaks patterns are built for whole-file scanning: many of them embed a
* context window (`[\w.-]{0,50}?(?:stripe)…`) and capture the secret in a
* group. Two consequences for a composer draft:
*
*  - The capture group is the value worth redacting, so it becomes the hit.
*  - gitleaks' `keywords` list is a scanning-speed hint: the vendor word is
*    already inside the pattern's context window, so requiring it up front
*    never changes the result, only the work done. The engine uses it as a
*    gate over the lowercased draft.
*
* Entropy and allowlist checks are applied to the captured value, matching
* gitleaks' intent.
*/
/** Shannon entropy in bits per character (same measure the engine uses). */
function entropy(value) {
	const counts = /* @__PURE__ */ new Map();
	for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
	let bits = 0;
	for (const count of counts.values()) {
		const p = count / value.length;
		bits -= p * Math.log2(p);
	}
	return bits;
}
const compiled = /* @__PURE__ */ new Map();
/** One compiled RegExp per rule, reused across scans. */
function regexOf(rule) {
	const key = rule.id;
	const cached = compiled.get(key);
	if (cached !== void 0) return cached;
	let regex;
	try {
		regex = new RegExp(rule.pattern, `${rule.flags}g`);
	} catch {
		compiled.set(key, null);
		return null;
	}
	compiled.set(key, regex);
	return regex;
}
/**
* Rules whose only capture group wraps the whole secret (gitleaks' authoring
* convention) report that group; rules with several groups keep the whole
* match, since the extra groups are usually fragments of the match, not the
* secret (e.g. the Microsoft Teams webhook's UUID segments).
*/
function groupOf(rule) {
	if (rule.group !== void 0) return rule.group;
	return countCaptures(rule.pattern) === 1 ? 1 : void 0;
}
function countCaptures(pattern) {
	let count = 0;
	let inClass = false;
	for (let i = 0; i < pattern.length; i += 1) {
		const ch = pattern.charAt(i);
		if (ch === "\\") {
			i += 1;
			continue;
		}
		if (inClass) {
			if (ch === "]") inClass = false;
			continue;
		}
		if (ch === "[") {
			inClass = true;
			continue;
		}
		if (ch === "(") {
			if (pattern.charAt(i + 1) !== "?" || pattern.charAt(i + 2) === "<") count += 1;
		}
	}
	return count;
}
/** A bare hex digest is a hash, never a credential, whatever a rule may say. */
const HEX_DIGEST = /^[0-9a-f]{32}$|^[0-9a-f]{40}$|^[0-9a-f]{56}$|^[0-9a-f]{64}$/i;
/** Generic heuristics that lean on a key-like word alone are medium, not high. */
const GENERIC_RULES = /* @__PURE__ */ new Set(["gl.generic-api-key"]);
const allowCache = /* @__PURE__ */ new Map();
/**
* Splits an allowlist into regexes and `hash:` fingerprints.
*
* The generated table stores literal example keys as `hash:<fnv>` so neither
* the source nor the bundle contains a credential-shaped string (GitHub's
* secret scanning flags those on every push, and the bundler would fold any
* split literal back together). Comparing a fingerprint keeps the exclusion
* exact without keeping the key.
*/
function allowsOf(rule) {
	const cached = allowCache.get(rule.id);
	if (cached !== void 0) return cached;
	const regexes = [];
	const hashes = [];
	for (const source of rule.allow) {
		if (source.startsWith("hash:")) {
			hashes.push(source.slice(5));
			continue;
		}
		try {
			regexes.push(new RegExp(source));
		} catch {}
	}
	const entry = {
		regexes,
		hashes
	};
	allowCache.set(rule.id, entry);
	return entry;
}
/**
* gitleaks rules as plugin rules. Every one is classified `apikey` (they are
* credential signatures by construction) with high confidence, because a
* vendor-prefixed key pattern is far more specific than a generic assignment.
*/
/** `gl.stripe-access-token` → `Stripe access token`. */
function humanLabel(id) {
	const rest = id.replace(/^gl\./, "");
	const words = rest.split("-").filter((part) => part.length > 0);
	const vendor = words[0] ?? rest;
	const vendorLabel = vendor.charAt(0).toUpperCase() + vendor.slice(1);
	return words.length === 1 ? vendorLabel : `${vendorLabel} ${words.slice(1).join(" ")}`;
}
const GITLEAKS_AS_RULES = GITLEAKS_RULES.map((rule) => {
	const adapter = {
		id: rule.id,
		label: humanLabel(rule.id),
		category: "apikey",
		confidence: GENERIC_RULES.has(rule.id) ? "medium" : "high",
		defaultChecked: true,
		trim: true,
		get pattern() {
			return regexOf(rule) ?? /$^/g;
		},
		exclude: (value) => {
			if (HEX_DIGEST.test(value)) return true;
			if (rule.entropy !== void 0 && entropy(value) < rule.entropy) return true;
			const allow = allowsOf(rule);
			if (allow.hashes.length > 0 && allow.hashes.includes(textFingerprint(value))) return true;
			return allow.regexes.some((regex) => regex.test(value));
		}
	};
	const group = groupOf(rule);
	if (group !== void 0) adapter.group = group;
	if (rule.keywords.length > 0) adapter.keywords = rule.keywords.map((keyword) => keyword.toLowerCase());
	return adapter;
});
// src/client/detector/rules/data.ts
/**
* Reference data the rules lean on: code sets, allowlists and small
* classification helpers. Kept apart from the rule definitions so the rules
* file reads as a table and this file as the tables it references.
*/
/** GB/T 2260 现用省级行政区划代码前两位。 */
const CN_PROVINCE_CODES = /* @__PURE__ */ new Set([
	"11",
	"12",
	"13",
	"14",
	"15",
	"21",
	"22",
	"23",
	"31",
	"32",
	"33",
	"34",
	"35",
	"36",
	"37",
	"41",
	"42",
	"43",
	"44",
	"45",
	"46",
	"50",
	"51",
	"52",
	"53",
	"54",
	"61",
	"62",
	"63",
	"64",
	"65",
	"71",
	"81",
	"82",
	"91"
]);
/**
* Mainland area codes (3- and 4-digit) a landline number can start with.
* A code outside this set is far more likely an order number than a phone.
*/
const CN_AREA_CODES = /* @__PURE__ */ new Set([
	"010",
	"020",
	"021",
	"022",
	"023",
	"024",
	"025",
	"027",
	"028",
	"029",
	"0311",
	"0312",
	"0313",
	"0314",
	"0315",
	"0316",
	"0317",
	"0318",
	"0319",
	"0335",
	"0349",
	"0351",
	"0352",
	"0353",
	"0354",
	"0355",
	"0356",
	"0357",
	"0358",
	"0359",
	"0370",
	"0371",
	"0372",
	"0373",
	"0374",
	"0375",
	"0376",
	"0377",
	"0379",
	"0391",
	"0392",
	"0393",
	"0394",
	"0395",
	"0396",
	"0398",
	"0410",
	"0411",
	"0412",
	"0413",
	"0414",
	"0415",
	"0416",
	"0417",
	"0418",
	"0419",
	"0421",
	"0427",
	"0429",
	"0431",
	"0432",
	"0433",
	"0434",
	"0435",
	"0436",
	"0437",
	"0438",
	"0439",
	"0451",
	"0452",
	"0453",
	"0454",
	"0455",
	"0456",
	"0457",
	"0458",
	"0459",
	"0464",
	"0467",
	"0468",
	"0469",
	"0470",
	"0471",
	"0472",
	"0473",
	"0474",
	"0475",
	"0476",
	"0477",
	"0478",
	"0479",
	"0482",
	"0483",
	"0510",
	"0511",
	"0512",
	"0513",
	"0514",
	"0515",
	"0516",
	"0517",
	"0518",
	"0519",
	"0523",
	"0527",
	"0530",
	"0531",
	"0532",
	"0533",
	"0534",
	"0535",
	"0536",
	"0537",
	"0538",
	"0539",
	"0543",
	"0546",
	"0550",
	"0551",
	"0552",
	"0553",
	"0554",
	"0555",
	"0556",
	"0557",
	"0558",
	"0559",
	"0561",
	"0562",
	"0563",
	"0564",
	"0565",
	"0566",
	"0570",
	"0571",
	"0572",
	"0573",
	"0574",
	"0575",
	"0576",
	"0577",
	"0578",
	"0579",
	"0580",
	"0591",
	"0592",
	"0593",
	"0594",
	"0595",
	"0596",
	"0597",
	"0598",
	"0599",
	"0701",
	"0710",
	"0711",
	"0712",
	"0713",
	"0714",
	"0715",
	"0716",
	"0717",
	"0718",
	"0719",
	"0722",
	"0724",
	"0728",
	"0730",
	"0731",
	"0732",
	"0733",
	"0734",
	"0735",
	"0736",
	"0737",
	"0738",
	"0739",
	"0743",
	"0744",
	"0745",
	"0746",
	"0750",
	"0751",
	"0752",
	"0753",
	"0754",
	"0755",
	"0756",
	"0757",
	"0758",
	"0759",
	"0760",
	"0762",
	"0763",
	"0766",
	"0768",
	"0769",
	"0770",
	"0771",
	"0772",
	"0773",
	"0774",
	"0775",
	"0776",
	"0777",
	"0778",
	"0779",
	"0790",
	"0791",
	"0792",
	"0793",
	"0794",
	"0795",
	"0796",
	"0797",
	"0798",
	"0799",
	"0810",
	"0812",
	"0813",
	"0814",
	"0816",
	"0817",
	"0818",
	"0825",
	"0826",
	"0827",
	"0830",
	"0831",
	"0832",
	"0833",
	"0834",
	"0835",
	"0836",
	"0837",
	"0838",
	"0839",
	"0851",
	"0852",
	"0853",
	"0854",
	"0855",
	"0856",
	"0857",
	"0858",
	"0859",
	"0870",
	"0871",
	"0872",
	"0873",
	"0874",
	"0875",
	"0876",
	"0877",
	"0878",
	"0879",
	"0881",
	"0883",
	"0886",
	"0887",
	"0888",
	"0890",
	"0891",
	"0892",
	"0893",
	"0894",
	"0895",
	"0896",
	"0897",
	"0898",
	"0899",
	"0901",
	"0902",
	"0903",
	"0906",
	"0908",
	"0909",
	"0910",
	"0911",
	"0912",
	"0913",
	"0914",
	"0915",
	"0916",
	"0917",
	"0919",
	"0930",
	"0931",
	"0932",
	"0933",
	"0934",
	"0935",
	"0936",
	"0937",
	"0938",
	"0939",
	"0941",
	"0943",
	"0951",
	"0952",
	"0953",
	"0954",
	"0955",
	"0970",
	"0971",
	"0972",
	"0973",
	"0974",
	"0975",
	"0976",
	"0977",
	"0979",
	"0981",
	"0982",
	"0983"
]);
/** RFC1918 / link-local / CGNAT addresses are context, not secrets. */
function isPrivateIPv4(value) {
	const [a, b] = value.split(".").map(Number);
	if (a === 10) return true;
	if (a === 172 && b >= 16 && b <= 31) return true;
	if (a === 192 && b === 168) return true;
	if (a === 100 && b >= 64 && b <= 127) return true;
	return false;
}
/**
* Documentation and example domains (RFC 2606, RFC 6761, and the `.tld`
* placeholders format guides use). Mail sent here never leaves the machine,
* so flagging it only teaches users to distrust the bar.
*/
const PLACEHOLDER_DOMAINS = /* @__PURE__ */ new Set([
	"example.com",
	"example.org",
	"example.net",
	"example.cn",
	"test.com",
	"test.cn",
	"invalid",
	"localhost",
	"local"
]);
/** Whether an email domain is a documentation placeholder. */
function isPlaceholderEmailDomain(domain) {
	return PLACEHOLDER_DOMAINS.has(domain.toLowerCase());
}
/** Local parts that only appear in templates, examples and tooling. */
const PLACEHOLDER_LOCALS = /* @__PURE__ */ new Set([
	"noreply",
	"no-reply",
	"user",
	"your",
	"test",
	"foo",
	"a",
	"me"
]);
/** Whether an email local part is a template placeholder. */
function isPlaceholderEmailLocal(local) {
	return PLACEHOLDER_LOCALS.has(local.toLowerCase());
}
/** Git hosting domains: `git@github.com` is an SSH address, not a mailbox. */
const SCM_DOMAINS = /* @__PURE__ */ new Set([
	"github.com",
	"gitlab.com",
	"bitbucket.org",
	"gitee.com"
]);
/** Whether this looks like an SSH/SCM address rather than a mailbox. */
function isScmAddress(local, domain) {
	if (!SCM_DOMAINS.has(domain.toLowerCase())) return false;
	return /^(?:git|ssh|hg|svn|root|deploy|bot)$/i.test(local);
}
/**
* Values that look like a secret but are placeholders: template variables,
* angle-bracket hints, redaction stars, pure numbers, and the word "your"
* or "example" used as a prefix/suffix.
*/
function isPlaceholderSecret(value) {
	if (value.length === 0) return false;
	if (/\$\{|^<|\*{3,}|^x{4,}$/i.test(value)) return true;
	if (/^\d+$/.test(value)) return true;
	if (/^(?:null|none|undefined|true|false)$/i.test(value)) return true;
	return /(?:^|[-_])your(?:[-_]|$)|(?:^|[-_])placeholder(?:[-_]|$)|(?:^|[-_])example(?:[-_]|$)/i.test(value);
}
/** Shannon entropy in bits per character. */
function shannonEntropy$1(value) {
	if (value.length === 0) return 0;
	const counts = /* @__PURE__ */ new Map();
	for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
	let bits = 0;
	for (const count of counts.values()) {
		const p = count / value.length;
		bits -= p * Math.log2(p);
	}
	return bits;
}
/**
* A credential body has to look like one: gitleaks gates its key patterns on
* entropy for exactly this reason. `sk-aaaaaaaa…` and `ghp_0000…` match the
* shape but carry no information, so they are padding in a test fixture or a
* redacted log line, not a secret. 2.5 bits/char is well below a real random
* key (~4–5) and well above a repeated or sequential run (~0–1).
*/
function looksLikeCredentialBody(value) {
	const body = value.replace(/^(?:sk|pk|rk|gh[pousr]|github_pat|xox[abprs]|AIza|AKIA|LTAI|AKID|npm|dop_v1|glpat)[-_]?/i, "");
	if (body.length < 8) return true;
	if (/^(.)\1+$/.test(body)) return false;
	if (/^(.{1,4})\1+$/.test(body)) return false;
	if (isSteppingSequence(body)) return false;
	return shannonEntropy$1(body) >= 2.5;
}
/**
* Whether the body is a simple progression: one that steps by a constant
* delta, or one that cycles through a short run (`0123456789012…`). A real
* key is not a counter and not a repeated cycle.
*/
function isSteppingSequence(body) {
	if (body.length < 6) return false;
	const deltas = /* @__PURE__ */ new Set();
	for (let i = 1; i < body.length; i += 1) deltas.add(((body.charCodeAt(i) - body.charCodeAt(i - 1)) % 256 + 256) % 256);
	if (deltas.size <= 2) return true;
	for (let period = 1; period <= Math.min(8, body.length / 2); period += 1) if (body.slice(0, period).repeat(Math.ceil(body.length / period)).slice(0, body.length) === body) return true;
	return false;
}
// src/client/detector/rules/credentials.ts
const CREDENTIAL_RULES = [
	{
		id: "key.openai",
		reason: "prefix",
		label: "OpenAI 密钥",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])sk-[A-Za-z0-9_-]{20,}/g,
		exclude: (value) => /^sk-(?:x{4,}|test|your|example|ant-|or-|proj-|svcacct-|admin-)/i.test(value) || !looksLikeCredentialBody(value)
	},
	{
		id: "key.github",
		reason: "prefix",
		label: "GitHub 令牌",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/g,
		exclude: (value) => !looksLikeCredentialBody(value)
	},
	{
		id: "key.aws",
		reason: "prefix",
		label: "AWS 密钥",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])(?:AKIA[0-9A-Z]{16}|aws_secret_access_key[ \t]*[:=][ \t]*['"]?([A-Za-z0-9/+=]{16,}))/g,
		group: 1,
		exclude: isPlaceholderSecret
	},
	{
		id: "key.slackgoogle",
		reason: "prefix",
		label: "Slack/Google 密钥",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])(?:xox[abprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35})/g
	},
	{
		id: "key.aliyun",
		reason: "prefix",
		label: "阿里云 AccessKey",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])LTAI[A-Za-z0-9]{12,20}(?![0-9A-Za-z])/g
	},
	{
		id: "key.tencent",
		reason: "prefix",
		label: "腾讯云 SecretId",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])AKID[A-Za-z0-9]{13,32}(?![0-9A-Za-z])/g
	},
	{
		id: "key.huawei",
		reason: "prefix",
		label: "华为云密钥",
		category: "apikey",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])[A-Z0-9]{20}(?![0-9A-Za-z])(?=.*(?:huawei|hwclouds|华为云))/gi
	},
	{
		id: "key.azure-storage",
		reason: "prefix",
		label: "Azure 存储密钥",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /AccountKey=([A-Za-z0-9+/]{40,}={0,2})/g,
		group: 1
	},
	{
		id: "key.digitalocean",
		reason: "prefix",
		label: "DigitalOcean 令牌",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])dop_v1_[a-f0-9]{64}(?![0-9A-Za-z])/g
	},
	{
		id: "key.npm",
		reason: "prefix",
		label: "npm 令牌",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])npm_[A-Za-z0-9]{36}(?![0-9A-Za-z])/g
	},
	{
		id: "jwt",
		reason: "prefix",
		label: "JWT 令牌",
		category: "apikey",
		confidence: "high",
		defaultChecked: true,
		pattern: /eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g
	},
	{
		id: "bearer",
		label: "Bearer 令牌",
		category: "apikey",
		confidence: "medium",
		defaultChecked: true,
		pattern: /bearer\s+[A-Za-z0-9._~+/-]{20,}={0,2}/gi
	},
	{
		id: "pem",
		reason: "shape",
		label: "私钥文件",
		category: "pem",
		confidence: "high",
		defaultChecked: true,
		pattern: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g
	},
	{
		id: "assign",
		label: "密钥赋值",
		category: "secret",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?:api[_-]?key|apikey|secret|token|password|passwd|pwd|access[_-]?key|client[_-]?secret|private[_-]?key|auth[_-]?token|session[_-]?key)\s*[:=]\s*['"]?([^\s'"`]{6,})/gi,
		group: 1,
		exclude: isPlaceholderSecret
	},
	{
		id: "assign.cn",
		label: "中文密钥赋值",
		category: "secret",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?:密码|口令|密钥|秘钥|令牌|私钥|访问密钥|账号|帐号|卡号|验证码|身份证号?)\s*[:：=]\s*['"]?([^\s'"`，。；,;]{4,})/g,
		group: 1,
		exclude: (value) => /^[*x]{3,}$|^<|^\$\{/.test(value)
	}
];
// src/client/detector/checksum.ts
const CN_ID_WEIGHTS = [
	7,
	9,
	10,
	5,
	8,
	4,
	2,
	1,
	6,
	3,
	7,
	9,
	10,
	5,
	8,
	4,
	2
];
const CN_ID_CHECK = "10X98765432";
function luhnValid(digits) {
	if (!/^\d+$/.test(digits)) return false;
	let sum = 0;
	let doubled = false;
	for (let i = digits.length - 1; i >= 0; i--) {
		let d = digits.charCodeAt(i) - 48;
		if (doubled) {
			d *= 2;
			if (d > 9) d -= 9;
		}
		sum += d;
		doubled = !doubled;
	}
	return sum % 10 === 0;
}
function cnIdChecksumChar(digits17) {
	let sum = 0;
	for (const [i, w] of CN_ID_WEIGHTS.entries()) sum += Number(digits17.charAt(i)) * w;
	return CN_ID_CHECK.charAt(sum % 11);
}
function cnIdChecksumOk(value) {
	if (!/^\d{17}[\dXx]$/.test(value)) return false;
	return cnIdChecksumChar(value.slice(0, 17)) === value.charAt(17).toUpperCase();
}
function cnIdBirthDateOk(value, now = /* @__PURE__ */ new Date()) {
	const s = value.slice(6, 14);
	if (!/^\d{8}$/.test(s)) return false;
	const year = Number(s.slice(0, 4));
	const month = Number(s.slice(4, 6));
	const day = Number(s.slice(6, 8));
	if (year < 1900) return false;
	if (month < 1 || month > 12) return false;
	const date = new Date(year, month - 1, day);
	if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return false;
	return date.getTime() <= now.getTime();
}
const CN_ID_AREA_CODES = CN_PROVINCE_CODES;
function cnIdAreaOk(value) {
	return CN_ID_AREA_CODES.has(value.slice(0, 2));
}
/**
* 15-digit legacy ID cards carry a two-digit year (`YYMMDD` in positions 6–11).
* The century is inferred the way the standard does: 19xx for cards issued
* before the 18-digit switch, so a `YY` of 00–30 reads as 20xx only when that
* date is not in the future.
* @param value - the 15-digit candidate.
* @param now - reference date for the future check.
* @returns whether the embedded birth date is real and not in the future.
*/
function cnOldIdBirthDateOk(value, now = /* @__PURE__ */ new Date()) {
	if (!/^\d{15}$/.test(value)) return false;
	const yy = Number(value.slice(6, 8));
	const month = Number(value.slice(8, 10));
	const day = Number(value.slice(10, 12));
	if (month < 1 || month > 12) return false;
	const candidates = [1900 + yy, 2e3 + yy];
	for (const year of candidates) {
		const date = new Date(year, month - 1, day);
		if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) continue;
		if (date.getTime() <= now.getTime()) return true;
	}
	return false;
}
/**
* Hong Kong ID: one or two letters, six digits, and a check digit that may be
* wrapped in parentheses. Weights 9..2 over the letter values and digits.
* @param value - candidate such as `A123456(3)` or `AB987654(1)`.
* @returns whether the check digit matches.
*/
function hkIdChecksumOk(value) {
	const match = /^([A-Z]{1,2})(\d{6})\(?(\d|A)\)?$/i.exec(value.trim());
	if (match === null) return false;
	const letters = match[1].toUpperCase();
	const digits = match[2];
	const check = match[3].toUpperCase();
	let sum = 0;
	let weight = 9;
	for (const ch of letters) {
		sum += (ch.charCodeAt(0) - 55) * weight;
		weight -= 1;
	}
	for (const ch of digits) {
		sum += Number(ch) * weight;
		weight -= 1;
	}
	const remainder = sum % 11;
	return check === (remainder === 0 ? "0" : remainder === 1 ? "A" : String(11 - remainder));
}
/**
* Taiwan ID: one letter, a sex digit (1 or 2), eight digits. The letter maps to
* a two-digit code and the whole thing is checked modulo 10.
* @param value - candidate such as `A123456789`.
* @returns whether the check digit matches.
*/
function twIdChecksumOk(value) {
	const match = /^([A-Z])([12])(\d{8})$/i.exec(value.trim());
	if (match === null) return false;
	const index = "ABCDEFGHJKLMNPQRSTUVXYWZIO".indexOf(match[1].toUpperCase());
	if (index < 0) return false;
	const code = index + 10;
	let sum = Math.floor(code / 10) + code % 10 * 9;
	const rest = match[2] + match[3];
	for (let i = 0; i < 9; i += 1) sum += Number(rest.charAt(i)) * (8 - i);
	return (sum + Number(rest.charAt(8))) % 10 === 0;
}
/** GB 32100-2015 charset (no I, O, Z, S, V). */
const USCC_CHARSET = "0123456789ABCDEFGHJKLMNPQRTUWXY";
const USCC_WEIGHTS = [
	1,
	3,
	9,
	27,
	19,
	26,
	16,
	17,
	20,
	29,
	25,
	13,
	8,
	24,
	10,
	30,
	28
];
/**
* Unified social credit code (统一社会信用代码): 18 chars, GB 32100-2015
* checksum. Department codes are not verified — the checksum alone already
* makes a random 18-char token a 1-in-31 coincidence.
* @param value - candidate such as `91350100M000100Y43`.
* @returns whether the check character matches.
*/
function usccChecksumOk(value) {
	if (!/^[0-9A-HJ-NP-RT-Y]{18}$/i.test(value)) return false;
	const chars = value.toUpperCase();
	let sum = 0;
	for (let i = 0; i < 17; i += 1) {
		const index = USCC_CHARSET.indexOf(chars.charAt(i));
		if (index < 0) return false;
		sum += index * USCC_WEIGHTS[i];
	}
	const expected = USCC_CHARSET.charAt((31 - sum % 31) % 31);
	return chars.charAt(17) === expected;
}
// src/client/detector/rules/financial.ts
/**
* 金融标识：银行卡、IBAN、加密货币地址。
*
* 银行卡靠 Luhn 自证；IBAN 靠 mod-97；加密货币地址靠固定前缀与长度。
* 三类都是"要么完全匹配、要么完全不匹配"，不需要额外的上下文判断。
*/
const FINANCIAL_RULES = [
	{
		id: "bank.cn",
		label: "银行卡",
		category: "bankcard",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])[2-6]\d{12,18}(?![0-9A-Za-z])/g,
		validate: luhnValid
	},
	{
		id: "bank.iban",
		label: "IBAN",
		category: "bankcard",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,7}(?:[ ]?[A-Z0-9]{1,4})?(?![0-9A-Za-z])/g,
		validate: ibanChecksumOk
	},
	{
		id: "crypto.btc",
		reason: "shape",
		label: "比特币地址",
		category: "crypto",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])(?:bc1[a-z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})(?![0-9A-Za-z])/g,
		validate: (value) => !/^\d+$/.test(value)
	},
	{
		id: "crypto.eth",
		reason: "shape",
		label: "以太坊地址",
		category: "crypto",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])0x[0-9a-fA-F]{40}(?![0-9A-Za-z])/g
	},
	{
		id: "crypto.mnemonic",
		reason: "shape",
		label: "助记词",
		category: "secret",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?:助记词|助记短语|mnemonic|seed phrase|recovery phrase)\s*[:：=]?\s*((?:[a-z]{3,8}[ \t]+){11,23}[a-z]{3,8})/gi,
		group: 1
	}
];
/**
* IBAN mod-97 check (ISO 13616): move the first four characters to the end,
* map letters to 10–35, and the whole number must be ≡ 1 (mod 97).
* @param value - candidate with optional spaces.
* @returns whether the check digits are valid.
*/
function ibanChecksumOk(value) {
	const compact = value.replace(/\s/g, "").toUpperCase();
	if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(compact)) return false;
	const rearranged = compact.slice(4) + compact.slice(0, 4);
	let remainder = 0;
	for (const ch of rearranged) {
		const chunk = /[A-Z]/.test(ch) ? String(ch.charCodeAt(0) - 55) : ch;
		for (const digit of chunk) remainder = (remainder * 10 + Number(digit)) % 97;
	}
	return remainder === 1;
}
// src/client/detector/rules/international.ts
const INTERNATIONAL_RULES = [
	{
		id: "phone.e164",
		reason: "shape",
		label: "国际号码",
		category: "phone",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z+])\+(?!86\b)(\d{1,3}(?:[-\s]?\(?\d{1,4}\)?){2,5})(?![0-9A-Za-z])/g,
		validate: (value) => {
			const digits = value.replace(/[^\d]/g, "");
			return digits.length >= 7 && digits.length <= 15;
		}
	},
	{
		id: "phone.us",
		reason: "shape",
		label: "北美号码",
		category: "phone",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])\(?([2-9]\d{2})\)?[-\s]?([2-9]\d{2})[-\s]?(\d{4})(?![0-9A-Za-z])/g,
		exclude: (value) => /^\(?(?:400|800|888|999)/.test(value)
	},
	{
		id: "phone.uk",
		reason: "shape",
		label: "英国号码",
		category: "phone",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])0(?:1\d{3}|2\d|3\d{2}|7\d{3}|8\d{3})[-\s]?\d{3,4}[-\s]?\d{4}(?![0-9A-Za-z])/g
	}
];
// src/client/detector/rules/network.ts
const NETWORK_RULES = [
	{
		id: "net.ipv4",
		label: "IPv4 地址",
		reason: "shape",
		category: "network",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z.])(?:\d{1,3}\.){3}\d{1,3}(?![0-9A-Za-z.])/g,
		validate: (value) => value.split(".").every((part) => Number(part) <= 255 && !/^0\d/.test(part)),
		exclude: (value) => /^(?:0\.0\.0\.0|127\.|255\.255\.255\.255|169\.254\.)/.test(value),
		confidenceFor: (value) => isPrivateIPv4(value) ? "low" : "medium"
	},
	{
		id: "net.mac",
		label: "MAC 地址",
		reason: "shape",
		category: "network",
		confidence: "low",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}(?![0-9A-Za-z])/g
	},
	{
		id: "net.ipv6",
		label: "IPv6 地址",
		reason: "shape",
		category: "network",
		confidence: "low",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z:])(?:[0-9A-Fa-f]{1,4}:){2,7}[0-9A-Fa-f]{0,4}(?![0-9A-Za-z:])/g,
		validate: (value) => {
			if (value.replace(/[^:]/g, "").length < 2) return false;
			if (/^(?:\d{1,2}:){2,3}\d{2}$/.test(value) && !/[A-Fa-f]/.test(value)) return false;
			return true;
		},
		exclude: (value) => /^(?:::1|::|fe80:)/i.test(value)
	},
	{
		id: "dsn",
		label: "数据库连接串",
		reason: "context",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql|redis|rediss|amqp|amqps|mssql|clickhouse|kafka|cassandra|elasticsearch|memcached|neo4j|influxdb):\/\/[^\s:@/]+(?::[^\s@/]*)?@/gi
	},
	{
		id: "web.url.credentials",
		label: "URL 内嵌密码",
		reason: "context",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?:https?|ftp|ftps|sftp|smtp|smtps|ldap|ldaps|git|svn):\/\/[^\s:@/]+:[^\s@/]+@[^\s]+/gi
	},
	{
		id: "web.url.query-secret",
		label: "URL 查询参数密钥",
		reason: "context",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /[?&](?:access[_-]?token|token|api[_-]?key|apikey|key|secret|signature|sig|password|passwd|pwd|auth|code)=([^&\s#]{8,})/gi,
		group: 1
	},
	{
		id: "webhook.wecom",
		reason: "prefix",
		label: "企业微信 webhook",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /https:\/\/qyapi\.weixin\.qq\.com\/cgi-bin\/webhook\/send\?key=[0-9A-Za-z-]{10,}/gi
	},
	{
		id: "webhook.dingtalk",
		reason: "prefix",
		label: "钉钉 webhook",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /https:\/\/oapi\.dingtalk\.com\/robot\/send\?access_token=[0-9A-Za-z]{20,}(?:&[^\s]*)?/gi
	},
	{
		id: "webhook.feishu",
		reason: "prefix",
		label: "飞书 webhook",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /https:\/\/open\.(?:feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\/[0-9A-Za-z-]{10,}/gi
	},
	{
		id: "webhook.slack",
		reason: "prefix",
		label: "Slack webhook",
		category: "dsn",
		confidence: "high",
		defaultChecked: true,
		pattern: /https:\/\/hooks\.slack\.com\/services\/[A-Z0-9]{8,}\/[A-Z0-9]{8,}\/[A-Za-z0-9]{20,}/g
	}
];
// src/client/detector/rules/personal.ts
/**
* 个人身份与联系方式：手机、固话、身份证、其它证件、邮箱。
*
* 这一族的共同点：命中的是**人的标识**，所以边界规则比模式本身更重要——
* 前后不能紧邻字母数字，否则订单号、哈希、长编号都会误报；能用校验位的
* 一律用校验位（身份证 MOD 11-2、港澳台、统一社会信用代码）。
*/
const PERSONAL_RULES = [
	{
		id: "phone.cn",
		reason: "shape",
		label: "大陆手机号",
		category: "phone",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])(?:\+?86[-\s]?)?1[3-9]\d(?:[-\s]?\d{4}){2}(?![0-9A-Za-z])/g
	},
	{
		id: "phone.landline",
		reason: "shape",
		label: "大陆固话",
		category: "phone",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])0\d{2,3}[-\s]?\d{7,8}(?![0-9A-Za-z])/g,
		validate: (value) => {
			const digits = value.replace(/[-\s]/g, "");
			return CN_AREA_CODES.has(digits.slice(0, 3)) || CN_AREA_CODES.has(digits.slice(0, 4));
		}
	},
	{
		id: "id.cn18",
		label: "18 位身份证",
		category: "idcard",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])\d{17}[0-9Xx](?![0-9A-Za-z])/g,
		validate: (value) => cnIdChecksumOk(value) && cnIdBirthDateOk(value),
		confidenceFor: (value) => cnIdAreaOk(value) ? "high" : "medium"
	},
	{
		id: "id.cn15",
		label: "15 位旧身份证",
		category: "idcard",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])\d{15}(?![0-9A-Za-z])/g,
		validate: (value) => cnOldIdBirthDateOk(value)
	},
	{
		id: "id.hk",
		label: "香港身份证",
		category: "identity",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])[A-Z]{1,2}\d{6}\(?[\dA]\)?(?![0-9A-Za-z])/g,
		validate: hkIdChecksumOk
	},
	{
		id: "id.tw",
		label: "台湾身份证",
		category: "identity",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])[A-Z][12]\d{8}(?![0-9A-Za-z])/g,
		validate: twIdChecksumOk
	},
	{
		id: "id.uscc",
		label: "统一社会信用代码",
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])[0-9A-HJ-NP-RT-Y]{18}(?![0-9A-Za-z])/gi,
		validate: usccChecksumOk
	},
	{
		id: "id.passport.cn",
		reason: "shape",
		label: "中国护照",
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])[EGDSP]\d{8}(?![0-9A-Za-z])/g
	},
	{
		id: "id.permits",
		reason: "shape",
		label: "港澳台通行证",
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])C\d{8}(?![0-9A-Za-z])/g
	},
	{
		id: "id.driver.cn",
		label: "驾驶证",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:驾驶证|驾照|档案编号)\s*[:：]?\s*(\d{12})(?!\d)/g,
		group: 1
	},
	{
		id: "id.military.cn",
		label: "军官证",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:军官证|士兵证|军人证|警官证)\s*[:：]?\s*([A-Za-z0-9-]{6,20})(?![A-Za-z0-9-])/g,
		group: 1
	},
	{
		id: "id.foreign-permanent",
		reason: "shape",
		label: "外国人永居证",
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])[A-Z]{3}\d{12}(?![0-9A-Za-z])/g
	},
	{
		id: "plate.cn",
		reason: "shape",
		label: "车牌",
		category: "identity",
		confidence: "low",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z一-龥])[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]?(?![0-9A-Za-z])/g
	},
	{
		id: "email",
		reason: "shape",
		label: "邮箱",
		category: "email",
		confidence: "high",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z._%+-])[A-Za-z0-9._%+-]{2,}@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?![0-9A-Za-z-])/g,
		exclude: (value) => {
			const at = value.lastIndexOf("@");
			const local = value.slice(0, at);
			const domain = value.slice(at + 1);
			if (isPlaceholderEmailDomain(domain)) return true;
			if (isPlaceholderEmailLocal(local)) return true;
			if (isScmAddress(local, domain)) return true;
			return /\.(?:tld|domain|email|host|site|corp)$/i.test(domain);
		}
	}
];
// src/client/detector/rules/pii.ts
/**
* 带标签的中文 PII 与海外个人标识。
*
* 规则方案的边界在这里最清楚：无标签的"张三今天来公司"认不出来，但
* `姓名：张三` 这类写法几乎没有歧义。所以这一族全部要求标签，宁可漏报
* 也不误报——误报会让用户关掉整个插件。
*/
/** 中文标签 → 值。标签与值之间允许冒号、等号、空格。 */
function labelled(labels, valuePattern, flags = "") {
	return new RegExp(`(?:${labels})\\s*[:：=]?\\s*(${valuePattern})`, flags);
}
const PII_RULES = [
	{
		id: "pii.name.cn",
		label: "中文姓名",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: true,
		pattern: labelled("姓名|名字|真实姓名|联系人|收件人|客户名|用户名|开户名|持卡人", "[\\u4e00-\\u9fa5]{2,4}(?![\\u4e00-\\u9fa5])", "g"),
		group: 1
	},
	{
		id: "pii.address.cn",
		label: "中文地址",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: true,
		pattern: labelled("地址|住址|收货地址|家庭住址|寄件地址|办公地址", "[\\u4e00-\\u9fa5A-Za-z0-9#\\-号栋室楼层单元路街道镇乡村区县市省]{6,60}", "g"),
		group: 1
	},
	{
		id: "pii.wechat",
		label: "微信号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?<![0-9A-Za-z])(?:wxid_[A-Za-z0-9_-]{10,}|(?:微信号|微信)\s*[:：]\s*[A-Za-z][A-Za-z0-9_-]{5,19})(?![0-9A-Za-z])/gi
	},
	{
		id: "pii.qq",
		label: "QQ 号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: true,
		pattern: /(?:QQ号?|企鹅号)\s*[:：]?\s*(\d{5,11})(?!\d)/gi,
		group: 1
	},
	{
		id: "pii.student-no",
		label: "学号/工号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:学号|工号|员工号|工牌号|员工编号|员工工号)\s*[:：]?\s*([A-Za-z0-9-]{4,20})(?![A-Za-z0-9-])/g,
		group: 1
	},
	{
		id: "pii.medical",
		label: "病历/医保号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:病历号|医保卡号?|社保卡号?|就诊卡号?|住院号)\s*[:：]?\s*([A-Za-z0-9-]{6,24})(?![A-Za-z0-9-])/g,
		group: 1
	},
	{
		id: "pii.insurance",
		label: "保单号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:保单号|保险单号|投保单号)\s*[:：]?\s*([A-Za-z0-9-]{8,24})(?![A-Za-z0-9-])/g,
		group: 1
	},
	{
		id: "pii.securities",
		label: "证券账户",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:证券账户|资金账号|股东代码|证券账号)\s*[:：]?\s*([A-Za-z0-9]{8,20})(?![A-Za-z0-9])/g,
		group: 1
	},
	{
		id: "id.us.ssn",
		label: "美国 SSN",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])(\d{3})-(?!00)\d{2}-(?!0000)\d{4}(?![0-9A-Za-z])/g,
		validate: (value) => {
			const area = value.slice(0, 3);
			return area !== "000" && area !== "666" && !area.startsWith("9");
		}
	},
	{
		id: "id.uk.nino",
		label: "英国 NINO",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])[A-CEGHJ-PR-TW-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D](?![0-9A-Za-z])/gi
	},
	{
		id: "id.jp.mynumber",
		label: "日本个人编号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:マイナンバー|個人番号|个人编号|My Number)\s*[:：]?\s*(\d{4}\s?\d{4}\s?\d{4})(?!\d)/gi,
		group: 1
	},
	{
		id: "id.kr.rrn",
		label: "韩国居民号",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])\d{6}-?[1-4]\d{6}(?![0-9A-Za-z])/g,
		validate: (value) => {
			const digits = value.replace("-", "");
			const month = Number(digits.slice(2, 4));
			const day = Number(digits.slice(4, 6));
			return month >= 1 && month <= 12 && day >= 1 && day <= 31;
		}
	},
	{
		id: "id.eu.vat",
		label: "欧盟 VAT",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?<![0-9A-Za-z])(?:AT|BE|BG|CY|CZ|DE|DK|EE|EL|ES|FI|FR|HR|HU|IE|IT|LT|LU|LV|MT|NL|PL|PT|RO|SE|SI|SK)[0-9A-Z]{8,12}(?![0-9A-Za-z])/g
	},
	{
		id: "id.ca.sin",
		label: "加拿大 SIN",
		anchored: true,
		category: "identity",
		confidence: "medium",
		defaultChecked: false,
		pattern: /(?:SIN|Social Insurance Number)\s*[:：]?\s*(\d{3}[ -]?\d{3}[ -]?\d{3})(?!\d)/gi,
		group: 1,
		validate: (value) => luhnValid(value.replace(/[ -]/g, ""))
	}
];
// src/client/detector/engine.ts
/** Every rule the detector runs: hand-written local rules plus gitleaks. */
const RULES = [...[
	...PERSONAL_RULES,
	...INTERNATIONAL_RULES,
	...FINANCIAL_RULES,
	...NETWORK_RULES,
	...CREDENTIAL_RULES,
	...PII_RULES
], ...GITLEAKS_AS_RULES];
/**
* The reason a rule fires, when the rule does not state one. A rule that
* validates is explaining a checksum; a labelled rule is explaining its label;
* everything else is a fixed shape or a vendor prefix, which the id's domain
* already says.
*/
function inferReason(rule) {
	if (rule.reason !== void 0) return rule.reason;
	if (rule.anchored === true) return "label";
	if (rule.validate !== void 0) return "checksum";
	const domain = rule.id.split(".")[0];
	if (domain === "key") return "prefix";
	if (domain === "assign" || domain === "bearer") return "context";
	return "shape";
}
const CONFIDENCE_RANK = {
	high: 3,
	medium: 2,
	low: 1
};
/** Runs one table rule against the text and returns its validated hits. */
function runRule(text, rule) {
	const hits = [];
	rule.pattern.lastIndex = 0;
	let match;
	while ((match = rule.pattern.exec(text)) !== null) {
		if (match[0].length === 0) {
			rule.pattern.lastIndex += 1;
			continue;
		}
		let value = (rule.group != null ? match[rule.group] : void 0) ?? match[0];
		let start = match.index + match[0].indexOf(value);
		if (rule.trim === true) {
			const lead = value.length - value.trimStart().length;
			value = value.trim();
			start += lead;
		}
		const end = start + value.length;
		if (value.length === 0) continue;
		if (rule.validate && !rule.validate(value)) continue;
		if (rule.exclude && rule.exclude(value)) continue;
		const confidence = rule.confidenceFor ? rule.confidenceFor(value) : rule.confidence;
		hits.push({
			category: rule.category,
			ruleId: rule.id,
			start,
			end,
			value,
			confidence,
			defaultChecked: rule.defaultChecked && confidence !== "low",
			...rule.anchored === true ? { anchored: true } : {},
			...rule.label !== void 0 ? { label: rule.label } : {},
			reason: inferReason(rule),
			...rule.dictionaryNote !== void 0 ? { dictionaryNote: rule.dictionaryNote } : {},
			...rule.fromDictionary === true ? { fromDictionary: true } : {},
			...rule.dictionaryReplacement !== void 0 ? { dictionaryReplacement: rule.dictionaryReplacement } : {},
			...rule.dictionaryText !== void 0 ? { dictionaryText: rule.dictionaryText } : {}
		});
		if (hits.length >= 50) break;
	}
	return hits;
}
const ENTROPY_TOKEN = /[A-Za-z0-9_\-+/=]{32,128}/g;
/** Contexts that make a long token a hash / digest / asset, not a secret. */
const ENTROPY_EXCLUDE_CONTEXTS = [
	"sha256:",
	"md5:",
	"integrity=",
	"data:image/"
];
/** How far before the token the context keywords may sit. */
const ENTROPY_CONTEXT_WINDOW = 32;
/**
* A token can swallow a keyword when `=` belongs to its charset (e.g.
* `integrity=<blob>`); such a token is an attribute value, not a secret.
*/
const ENTROPY_EXCLUDE_TOKEN_PREFIX = /^(?:sha(?:1|224|256|384|512)|md5|integrity)[=:]/i;
const ENTROPY_MIN_BITS_PER_CHAR = 3.5;
const ENTROPY_MIN_CHAR_CLASSES = 3;
const ENTROPY_MAX_HITS = 5;
/** Shannon entropy in bits per character. */
function shannonEntropy(value) {
	const counts = /* @__PURE__ */ new Map();
	for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
	let bits = 0;
	for (const count of counts.values()) {
		const p = count / value.length;
		bits -= p * Math.log2(p);
	}
	return bits;
}
/**
* Character classes counted for the entropy gate: ONLY uppercase, lowercase
* and digits — separators/symbols don't count, so UUIDs (hex + `-`) and
* 40-char git hashes (hex only) stay at ≤ 2 classes and are never flagged.
*/
function alphaDigitClasses(value) {
	let upper = false;
	let lower = false;
	let digit = false;
	for (const ch of value) if (ch >= "A" && ch <= "Z") upper = true;
	else if (ch >= "a" && ch <= "z") lower = true;
	else if (ch >= "0" && ch <= "9") digit = true;
	return Number(upper) + Number(lower) + Number(digit);
}
function precedingContextExcluded(text, start, value) {
	const before = text.slice(Math.max(0, start - ENTROPY_CONTEXT_WINDOW), start).toLowerCase();
	if (ENTROPY_EXCLUDE_CONTEXTS.some((keyword) => before.includes(keyword))) return true;
	return ENTROPY_EXCLUDE_TOKEN_PREFIX.test(value);
}
function scanEntropy(text, mode) {
	const hits = [];
	ENTROPY_TOKEN.lastIndex = 0;
	let match;
	while ((match = ENTROPY_TOKEN.exec(text)) !== null) {
		if (hits.length >= ENTROPY_MAX_HITS) break;
		const value = match[0];
		if (alphaDigitClasses(value) < ENTROPY_MIN_CHAR_CLASSES) continue;
		if (shannonEntropy(value) < ENTROPY_MIN_BITS_PER_CHAR) continue;
		if (precedingContextExcluded(text, match.index, value)) continue;
		hits.push({
			category: "suspicious",
			ruleId: "entropy",
			start: match.index,
			end: match.index + value.length,
			value,
			confidence: "low",
			defaultChecked: mode === "check",
			reason: "entropy"
		});
	}
	return hits;
}
/**
* For overlapping hits keep the winner: higher confidence first, then the
* longer match; the loser is dropped.
*/
function resolveOverlaps(hits) {
	const ranked = [...hits].sort((a, b) => Number(b.anchored === true) - Number(a.anchored === true) || CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence] || b.end - b.start - (a.end - a.start) || a.start - b.start);
	const kept = [];
	for (const hit of ranked) if (!kept.some((k) => hit.start < k.end && k.start < hit.end)) kept.push(hit);
	return kept;
}
/**
* Keyword gate: a rule with keywords only runs when the lowercased draft
* contains at least one of them. Computed lazily so drafts that match nothing
* still pay for a single lowercase pass, not one per keyword rule.
*/
function keywordGate(text) {
	let lower = null;
	return (rule) => {
		if (rule.keywords === void 0 || rule.keywords.length === 0) return true;
		if (lower === null) lower = text.toLowerCase();
		return rule.keywords.some((keyword) => lower.includes(keyword));
	};
}
/**
* Longest unbroken non-whitespace run a rule is allowed to look at. Real
* credentials are far shorter; a longer run is a pasted blob (minified code,
* a base64 body, a wall of `x`). Several gitleaks patterns backtrack
* quadratically across such a run — a 512KB blob took nine seconds — so the
* scan view blanks them to spaces.
*
* Blanking keeps the length identical, so every offset a rule reports still
* indexes the real draft; nothing downstream needs to remap.
*/
const MAX_TOKEN_RUN = 2048;
/** The draft as rules see it: over-long runs replaced by equal-length spaces. */
function scanView(text) {
	if (text.length < MAX_TOKEN_RUN) return text;
	let out = null;
	let runStart = -1;
	const blank = (from, to) => {
		if (to - from <= MAX_TOKEN_RUN) return;
		if (out === null) out = text;
		out = out.slice(0, from) + " ".repeat(to - from) + out.slice(to);
	};
	for (let i = 0; i < text.length; i += 1) {
		const code = text.charCodeAt(i);
		if (code === 32 || code === 9 || code === 10 || code === 13 || code === 12288) {
			if (runStart >= 0) {
				blank(runStart, i);
				runStart = -1;
			}
		} else if (runStart < 0) runStart = i;
	}
	if (runStart >= 0) blank(runStart, text.length);
	return out ?? text;
}
/** Scans a draft for sensitive data. Purely local and deterministic. */
function scanDraft(text, options) {
	const hits = [];
	const view = scanView(text);
	const gate = keywordGate(view);
	const dictionaryRules$1 = options.dictionary !== void 0 && options.dictionary.length > 0 ? dictionaryRules(options.dictionary) : [];
	for (const rule of [...RULES, ...dictionaryRules$1]) {
		if (!options.categories[rule.category]) continue;
		if (!gate(rule)) continue;
		hits.push(...runRule(view, rule));
	}
	if (options.categories.suspicious && options.highEntropy !== "off") hits.push(...scanEntropy(view, options.highEntropy));
	const resolved = resolveOverlaps(hits);
	resolved.sort((a, b) => a.start - b.start || a.end - b.end);
	const perCategory = /* @__PURE__ */ new Map();
	const capped = [];
	for (const hit of resolved) {
		const count = perCategory.get(hit.category) ?? 0;
		if (count >= 50) continue;
		perCategory.set(hit.category, count + 1);
		capped.push(hit);
	}
	return capped;
}
/** Longest string leaf worth scanning; longer payloads are blobs. */
const MAX_LEAF_CHARS = 262144;
/** Deepest object nesting walked before giving up (cycles included). */
const MAX_DEPTH = 8;
/** Every string leaf inside `value`, bounded in count, length and depth. */
function stringLeaves(value, limit = 64) {
	const out = [];
	const seen = /* @__PURE__ */ new Set();
	const walk = (node, depth) => {
		if (out.length >= limit || depth > MAX_DEPTH) return;
		if (typeof node === "string") {
			if (node.length > 0 && node.length <= MAX_LEAF_CHARS) out.push(node);
			return;
		}
		if (Array.isArray(node)) {
			for (const item of node) walk(item, depth + 1);
			return;
		}
		if (node === null || typeof node !== "object") return;
		if (seen.has(node)) return;
		seen.add(node);
		for (const item of Object.values(node)) walk(item, depth + 1);
	};
	walk(value, 0);
	return out;
}
/** The step kind for an event, or `undefined` when it carries no user text. */
function kindOf$1(eventType) {
	switch (eventType) {
		case "user/message": return "user";
		case "tool/call": return "tool-call";
		case "tool/result": return "tool-result";
		case "assistant/message":
		case "assistant/chunk":
		case "assistant/attempt": return "assistant";
		case "system/message": return "system";
		case "request/context":
		case "request/header": return "context";
		default: return;
	}
}
/**
* How a session event maps onto a seam; `undefined` means "not a text seam".
*
* The names are the host's, taken from a real session log: assistant turns
* emit `assistant/message` (the final text) and `assistant/chunk` (streaming
* deltas), tool calls emit `tool/call` (the arguments, which can carry a
* secret the model just read) and `tool/result` (the output). Anything else —
* `step/*`, `turn/*`, `compaction/*` — is bookkeeping with no user text.
*/
function seamOf(eventType) {
	if (eventType === "assistant/message" || eventType === "assistant/chunk") return "llm";
	if (eventType === "assistant/attempt") return "llm";
	if (eventType === "tool/call" || eventType === "tool/result") return "tool";
	if (eventType === "user/message") return "user";
}
/**
* Counts sensitive items in one event payload. Returns `null` when the event
* is not a text seam or carries nothing sensitive — the caller then stores
* nothing, which keeps the retained list small.
*/
/** Tool name from a tool event's payload, when the host included one. */
function toolNameOf(data) {
	if (data === null || typeof data !== "object") return void 0;
	const record = data;
	for (const key of [
		"tool",
		"toolName",
		"name"
	]) {
		const value = record[key];
		if (typeof value === "string" && value.length > 0 && value.length <= 80) return value;
	}
	const call = record.call;
	if (call !== null && typeof call === "object") {
		const nested = call.name;
		if (typeof nested === "string" && nested.length > 0 && nested.length <= 80) return nested;
	}
}
/** Whether a tool result reports a failure. */
function errorOf(data) {
	if (data === null || typeof data !== "object") return false;
	const record = data;
	if (record.error !== void 0 && record.error !== null && record.error !== false) return true;
	if (record.ok === false || record.success === false) return true;
	const status = record.status;
	return typeof status === "string" && /error|fail/i.test(status);
}
function observeEvent(eventType, data, options) {
	const seam = seamOf(eventType);
	if (seam === void 0) return null;
	const kind = kindOf$1(eventType);
	if (kind === void 0) return null;
	const leaves = stringLeaves(data);
	if (leaves.length === 0) return null;
	const counts = {};
	let total = 0;
	for (const leaf of leaves) for (const hit of scanDraft(leaf, options)) {
		counts[hit.category] = (counts[hit.category] ?? 0) + 1;
		total += 1;
	}
	if (total === 0) return null;
	const tool = toolNameOf(data);
	return {
		seam,
		kind,
		...tool !== void 0 ? { tool } : {},
		...kind === "tool-result" && errorOf(data) ? { error: true } : {},
		counts,
		total,
		fingerprint: textFingerprint(leaves.join("\n"))
	};
}
/** Reads a persisted log, keeping only entries that look like observations. */
function loadPersisted(file) {
	const out = /* @__PURE__ */ new Map();
	const titles = /* @__PURE__ */ new Map();
	try {
		const parsed = JSON.parse(readFileSync(file, "utf8"));
		if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return {
			observations: out,
			titles
		};
		const file_ = parsed;
		const body = file_.observations !== void 0 ? file_.observations : parsed;
		for (const [sessionId, title] of Object.entries(file_.titles ?? {})) if (typeof title === "string" && title !== "") titles.set(sessionId, title);
		for (const [sessionId, raw] of Object.entries(body)) {
			if (!Array.isArray(raw)) continue;
			const list = raw.filter((item) => item !== null && typeof item === "object" && typeof item.at === "number" && typeof item.seam === "string" && typeof item.total === "number" && item.counts !== null && typeof item.counts === "object");
			if (list.length > 0) out.set(sessionId, list.slice(-200));
		}
	} catch {}
	return {
		observations: out,
		titles
	};
}
/**
* Bounded seam log keyed by an opaque session id.
*
* Observations hold counts, category names and a one-way fingerprint hash —
* never text — so persisting them to disk is safe and lets the data flow
* survive a host restart. Without `file` the log is memory-only (tests).
*/
function createSeamLog(options = {}) {
	const file = options.file;
	const loaded = file === void 0 ? {
		observations: /* @__PURE__ */ new Map(),
		titles: /* @__PURE__ */ new Map()
	} : loadPersisted(file);
	const bySession = loaded.observations;
	const titles = loaded.titles;
	let saveTimer;
	const save = () => {
		if (file === void 0) return;
		try {
			const observations = {};
			for (const [sessionId, list] of bySession) observations[sessionId] = list;
			const persisted = {
				observations,
				titles: Object.fromEntries(titles)
			};
			mkdirSync(dirname(file), { recursive: true });
			writeFileSync(file, JSON.stringify(persisted));
		} catch {}
	};
	const scheduleSave = () => {
		if (file === void 0) return;
		if (saveTimer !== void 0) clearTimeout(saveTimer);
		saveTimer = setTimeout(() => {
			saveTimer = void 0;
			save();
		}, 250);
		saveTimer.unref?.();
	};
	return {
		record(sessionId, observation) {
			const list = bySession.get(sessionId) ?? [];
			list.push(observation);
			if (list.length > 200) list.splice(0, list.length - 200);
			bySession.set(sessionId, list);
			scheduleSave();
		},
		list(sessionId) {
			return bySession.get(sessionId) ?? [];
		},
		clear(sessionId) {
			bySession.delete(sessionId);
			scheduleSave();
		},
		/** Every session the log knows about, for the RPC's meta route. */
		sessions() {
			return [...bySession.keys()];
		},
		/** Remembers the host's summarised title for a session. */
		setTitle(sessionId, title) {
			if (title === "" || titles.get(sessionId) === title) return;
			titles.set(sessionId, title);
			scheduleSave();
		},
		title(sessionId) {
			return titles.get(sessionId);
		},
		/** Session ids with their observation count, newest timestamp and title. */
		summary() {
			return [...bySession.entries()].map(([session, list]) => {
				const title = titles.get(session);
				return {
					session,
					count: list.length,
					lastAt: list.reduce((max, item) => item.at > max ? item.at : max, 0),
					...title !== void 0 ? { title } : {}
				};
			}).sort((a, b) => b.lastAt - a.lastAt);
		}
	};
}
// src/host/routes.ts
/** Route paths; kept exported so the client and tests share one literal. */
const SEAMS_PATH = "/dsh-glassbox/api/seams";
const SEAMS_SESSIONS_PATH = "/dsh-glassbox/api/seams/sessions";
const UPDATE_PATH = "/dsh-glassbox/api/update";
const UPDATE_PROGRESS_PATH = "/dsh-glassbox/api/update/progress";
const UPDATE_APPLY_PATH = "/dsh-glassbox/api/update/apply";
const INFO_PATH = "/dsh-glassbox/api/info";
/** Loopback hostnames a browser can legitimately use. */
const LOOPBACK = /* @__PURE__ */ new Set([
	"localhost",
	"127.0.0.1",
	"[::1]",
	"::1"
]);
/**
* Schemes the desktop app serves its own UI from.
*
* The Electron shell loads the app over a custom protocol (`dsh-app://app`)
* rather than over http on loopback, so its requests carry no loopback `Host`
* and would fail a pure loopback fence — which is exactly what happened: every
* call returned 403 in the desktop app and the flow view stayed empty while the
* same build worked in the browser. A custom scheme can only be registered by
* the shell process itself, so accepting it is as narrow as accepting loopback.
*/
const SHELL_SCHEMES = /* @__PURE__ */ new Set(["dsh-app:"]);
/** Hostname part of an authority, lowercased. */
function hostnameOf(authority) {
	if (authority.startsWith("[")) {
		const end = authority.indexOf("]");
		return end < 0 ? authority.toLowerCase() : authority.slice(0, end + 1).toLowerCase();
	}
	return authority.split(":")[0].toLowerCase();
}
/** Header value as a single string. */
function headerOf(request, name) {
	const raw = request.headers[name] ?? request.headers[name.toLowerCase()];
	return Array.isArray(raw) ? raw[0] : raw;
}
/** Whether the Origin names the desktop shell's own protocol. */
function originIsShell(request) {
	const origin = headerOf(request, "origin");
	if (origin === void 0) return false;
	try {
		return SHELL_SCHEMES.has(new URL(origin).protocol);
	} catch {
		return false;
	}
}
/**
* Whether the request was forwarded by the desktop shell.
*
* The shell serves its page from `dsh-app://app` and proxies every other path
* to the host listener. Before forwarding it deletes `origin`, `cookie` and
* `sec-fetch-site`; Node's `fetch` then sets `Host` from the target URL (the
* loopback listener) and attaches its own session cookie. A request with **no
* Origin and a loopback Host** is therefore the shell's proxy: a browser always
* sends Origin for a cross-origin call, and the shell is the only caller that
* reaches the listener from inside the app without one.
*
* A rebound or cross-site page still arrives with its own Origin (or a foreign
* Host), which the checks in {@link hostAllowed} reject.
*/
function forwardedByShell(request) {
	const origin = headerOf(request, "origin");
	if (origin !== void 0 && origin !== "") return false;
	const host = headerOf(request, "host");
	if (host === void 0 || host === "") return false;
	return LOOPBACK.has(hostnameOf(host));
}
/**
* Whether the request comes from somewhere this machine trusts.
*
* Three shapes are legitimate: a page served over loopback (the browser
* build), the shell's own `dsh-app://` origin, and a request the shell already
* forwarded (no Origin, no Host). Anything else — a rebound page carrying the
* attacker's domain, or a cross-site origin — is refused.
*/
function hostAllowed(request) {
	if (originIsShell(request)) return true;
	if (forwardedByShell(request)) return true;
	const host = headerOf(request, "host");
	if (host === void 0) return false;
	return LOOPBACK.has(hostnameOf(host));
}
/**
* Whether a present Origin matches Host; an absent Origin passes.
*
* The shell's origin matches by scheme rather than by host: `dsh-app://app`
* has no loopback authority to compare against.
*/
function originAllowed(request) {
	const origin = headerOf(request, "origin");
	if (origin === void 0) return true;
	if (origin === "null") return false;
	if (originIsShell(request)) return true;
	const host = headerOf(request, "host");
	if (host === void 0) return false;
	try {
		return hostnameOf(new URL(origin).host) === hostnameOf(host);
	} catch {
		return false;
	}
}
/** Writes one JSON response with the no-store caching policy. */
function json(res, status, body) {
	res.statusCode = status;
	res.setHeader("content-type", "application/json; charset=utf-8");
	res.setHeader("cache-control", "no-store");
	res.end(JSON.stringify(body));
}
/**
* The pure request→response function. Every branch is testable as plain
* values: method, fence, session id, payload.
*/
function handleSeams(request, source) {
	if ((request.method ?? "GET").toUpperCase() !== "GET") return {
		status: 405,
		body: { error: "method_not_allowed" }
	};
	if (!hostAllowed(request) || !originAllowed(request)) return {
		status: 403,
		body: { error: "forbidden" }
	};
	let sessionId = null;
	try {
		sessionId = new URL(request.url ?? "/dsh-glassbox/api/seams", "http://localhost").searchParams.get("session");
	} catch {
		return {
			status: 400,
			body: { error: "bad_request" }
		};
	}
	if (sessionId === null || sessionId === "") return {
		status: 400,
		body: { error: "session_required" }
	};
	if (source.list(sessionId).length === 0) source.ensure?.(sessionId);
	return {
		status: 200,
		body: {
			session: sessionId,
			observations: source.list(sessionId)
		}
	};
}
/**
* Every session that has observations, newest first.
*
* The data-flow page needs this to show history after a restart without the
* user first opening that chat: replayed sessions are included because
* `ensureAll` fills the log from the session registry before listing.
*/
function handleSeamSessions(request, source) {
	if ((request.method ?? "GET").toUpperCase() !== "GET") return {
		status: 405,
		body: { error: "method_not_allowed" }
	};
	if (!hostAllowed(request) || !originAllowed(request)) return {
		status: 403,
		body: { error: "forbidden" }
	};
	source.ensureAll?.();
	return {
		status: 200,
		body: { sessions: source.summary?.() ?? [] }
	};
}
function handleInfo(request, api) {
	if ((request.method ?? "GET").toUpperCase() !== "GET") return {
		status: 405,
		body: { error: "method_not_allowed" }
	};
	if (!hostAllowed(request) || !originAllowed(request)) return {
		status: 403,
		body: { error: "forbidden" }
	};
	return {
		status: 200,
		body: api.info()
	};
}
function handleUpdate(request, api) {
	const method = (request.method ?? "GET").toUpperCase();
	if (!hostAllowed(request) || !originAllowed(request)) return {
		status: 403,
		body: { error: "forbidden" }
	};
	let path;
	let force = false;
	try {
		const url = new URL(request.url ?? "/", "http://localhost");
		path = url.pathname;
		force = url.searchParams.get("force") === "1";
	} catch {
		return {
			status: 400,
			body: { error: "bad_request" }
		};
	}
	if (path === "/dsh-glassbox/api/update") {
		if (method !== "GET") return {
			status: 405,
			body: { error: "method_not_allowed" }
		};
		return Promise.resolve(api.check(force)).then((info) => ({
			status: 200,
			body: info
		}));
	}
	if (path === "/dsh-glassbox/api/update/progress") {
		if (method !== "GET") return {
			status: 405,
			body: { error: "method_not_allowed" }
		};
		return {
			status: 200,
			body: api.progress()
		};
	}
	if (path === "/dsh-glassbox/api/update/apply") {
		if (method !== "POST") return {
			status: 405,
			body: { error: "method_not_allowed" }
		};
		Promise.resolve(api.apply()).catch(() => {});
		return {
			status: 202,
			body: { started: true }
		};
	}
	return {
		status: 404,
		body: { error: "not_found" }
	};
}
/**
* The host adapter: registers one exact GET route and returns its disposer.
*
* The caller owns the effect. Registration used to create its own effect here,
* which meant a fiber restart could re-register before the old disposer ran;
* returning the disposer keeps the whole host half inside one effect.
*/
function registerSeamsRoute(host, source) {
	const handler = (req, res) => {
		const { status, body } = handleSeams(req, source);
		json(res, status, body);
	};
	return host.webServer.register({
		kind: "exact",
		path: SEAMS_PATH,
		auth: "anonymous",
		handler
	});
}
/** Registers the diagnostics info route. */
function registerInfoRoute(host, api) {
	const handler = (req, res) => {
		const { status, body } = handleInfo(req, api);
		json(res, status, body);
	};
	return host.webServer.register({
		kind: "exact",
		path: INFO_PATH,
		auth: "anonymous",
		handler
	});
}
/** Registers the session-summary route beside the seams read route. */
function registerSeamSessionsRoute(host, source) {
	const handler = (req, res) => {
		const { status, body } = handleSeamSessions(req, source);
		json(res, status, body);
	};
	return host.webServer.register({
		kind: "exact",
		path: SEAMS_SESSIONS_PATH,
		auth: "anonymous",
		handler
	});
}
/** Registers the three update routes; returns one disposer for all of them. */
function registerUpdateRoutes(host, api) {
	const make = (path) => async (req, res) => {
		try {
			const { status, body } = await handleUpdate(req, api);
			json(res, status, body);
		} catch (error) {
			json(res, 500, {
				error: "internal",
				message: error instanceof Error ? error.message : String(error)
			});
		}
	};
	const disposers = [
		host.webServer.register({
			kind: "exact",
			path: UPDATE_PATH,
			auth: "anonymous",
			handler: make(UPDATE_PATH)
		}),
		host.webServer.register({
			kind: "exact",
			path: UPDATE_PROGRESS_PATH,
			auth: "anonymous",
			handler: make(UPDATE_PROGRESS_PATH)
		}),
		host.webServer.register({
			kind: "exact",
			path: UPDATE_APPLY_PATH,
			auth: "anonymous",
			handler: make(UPDATE_APPLY_PATH)
		})
	];
	return () => {
		for (const dispose of disposers) dispose();
	};
}
// src/host/update.ts
/**
* Self-update for dsh-glassbox.
*
* The plugin marketplace refreshes its catalogue on a nightly schedule, so a
* release can sit invisible for a day. This module talks to npm directly
* instead: one read of `registry.npmjs.org/dsh-glassbox/latest` answers "is
* there a newer version", and one `dsh plugin add` installs it into the very
* profile this copy was loaded from.
*
* ## Where the profile comes from
*
* A host half loaded from `<profile>/node_modules/dsh-glassbox/lib/index.js`
* knows its own profile by walking up its module URL — no environment variable,
* no guessing. A development link (`link:D:/...`) does not look like a profile,
* so the profile name falls back to `DSH_PROFILE`, then to `desktop`.
*
* ## Progress
*
* The tarball is streamed for real while the update runs, so the percentage and
* the transfer rate shown in the UI are measured, not simulated. The install
* step itself cannot report progress (pnpm prints nothing usable), so it gets a
* slow time-based ticker capped below the verify stage.
*/
/** npm package name; also the id the host serves. */
const PACKAGE = "dsh-glassbox";
const REGISTRY = "https://registry.npmjs.org";
const CACHE_MS = 6e5;
let progress = {
	running: false,
	stage: "idle",
	percent: 0,
	message: ""
};
let cache;
let inflight;
function getUpdateProgress() {
	return progress;
}
function setProgress(patch) {
	progress = {
		...progress,
		...patch
	};
}
/** Reads this package's version from the manifest next to `lib/`. */
function currentVersion$1() {
	if (process.env.DSH_GLASSBOX_FAKE_CURRENT) return process.env.DSH_GLASSBOX_FAKE_CURRENT;
	try {
		const here = path.dirname(fileURLToPath(import.meta.url));
		const manifest = path.join(here, "..", "package.json");
		const read = JSON.parse(readFileSync(manifest, "utf8"));
		return typeof read.version === "string" ? read.version : "0.0.0";
	} catch {
		return "0.0.0";
	}
}
/** The profile this copy was loaded from, or `undefined` outside a profile. */
function profileFromModuleUrl(moduleUrl = import.meta.url) {
	let dir;
	try {
		dir = path.dirname(fileURLToPath(moduleUrl));
	} catch {
		return;
	}
	const parts = dir.split(/[\\/]/);
	const at = parts.lastIndexOf("node_modules");
	if (at < 1) return void 0;
	if (parts[at + 1] !== PACKAGE) return void 0;
	const profile = parts[at - 1];
	return profile === void 0 || profile === "" ? void 0 : profile;
}
/** Whether this copy lives in a real profile's node_modules. */
function installKind(moduleUrl = import.meta.url) {
	return profileFromModuleUrl(moduleUrl) === void 0 ? "local" : "npm";
}
/** The profile name to update: the loaded one, else the environment, else desktop. */
function profileName(moduleUrl = import.meta.url) {
	return profileFromModuleUrl(moduleUrl) ?? process.env.DSH_PROFILE ?? "desktop";
}
/** Numeric compare of dotted versions; a prerelease sorts below its release. */
function compareVersions(a, b) {
	const split = (value) => {
		const dash = value.indexOf("-");
		return {
			nums: (dash < 0 ? value : value.slice(0, dash)).split(".").map((part) => /^\d+$/.test(part) ? Number(part) : 0),
			pre: dash < 0 ? "" : value.slice(dash + 1)
		};
	};
	const left = split(a);
	const right = split(b);
	for (let index = 0; index < Math.max(left.nums.length, right.nums.length); index += 1) {
		const diff = (left.nums[index] ?? 0) - (right.nums[index] ?? 0);
		if (diff !== 0) return diff;
	}
	if (left.pre === right.pre) return 0;
	if (left.pre === "") return 1;
	if (right.pre === "") return -1;
	return left.pre < right.pre ? -1 : 1;
}
function isNewer(latest, current) {
	return compareVersions(latest, current) > 0;
}
/** Reads the `latest` dist-tag manifest; throws on a network or shape error. */
async function fetchLatest(signal) {
	const response = await fetch(`${REGISTRY}/${PACKAGE}/latest`, {
		headers: { accept: "application/json" },
		...signal === void 0 ? {} : { signal }
	});
	if (!response.ok) throw new Error(`registry HTTP ${response.status}`);
	const body = await response.json();
	const version = typeof body.version === "string" ? body.version : void 0;
	if (version === void 0) throw new Error("registry returned no version");
	let publishedAt;
	try {
		const full = await fetch(`${REGISTRY}/${PACKAGE}`, { headers: { accept: "application/json" } });
		if (full.ok) publishedAt = (await full.json()).time?.[version];
	} catch {}
	return {
		version,
		...publishedAt === void 0 ? {} : { publishedAt }
	};
}
/** Runs one real check, deduplicating concurrent callers. */
function refresh() {
	if (inflight !== void 0) return inflight;
	const current = currentVersion$1();
	const now = Date.now();
	inflight = (async () => {
		const info = {
			current,
			latest: current,
			hasUpdate: false,
			checkedAt: new Date(now).toISOString(),
			installKind: installKind()
		};
		try {
			const latest = await fetchLatest();
			if (latest.version !== void 0) {
				info.latest = latest.version;
				info.hasUpdate = isNewer(latest.version, current);
				if (latest.publishedAt !== void 0) info.publishedAt = latest.publishedAt;
			}
		} catch (error) {
			info.reason = error instanceof Error ? error.message : String(error);
		}
		cache = {
			at: now,
			info
		};
		return info;
	})().finally(() => {
		inflight = void 0;
	});
	return inflight;
}
/**
* Check npm for a newer release.
*
* Without `force` the answer is cached for ten minutes and a slow network is
* allowed to answer `pending` after `waitMs` — a status poll must not hang on
* the registry. `force` (the About panel's button) waits for the real answer.
*/
async function checkForUpdate(options = {}) {
	const current = currentVersion$1();
	const now = Date.now();
	if (options.force !== true && cache !== void 0 && now - cache.at < CACHE_MS) return cache.info;
	const task = refresh();
	if (options.force === true) return task;
	const waitMs = options.waitMs ?? 600;
	if (waitMs <= 0) return {
		current,
		latest: current,
		hasUpdate: false,
		checkedAt: new Date(now).toISOString(),
		installKind: installKind(),
		pending: true
	};
	let timer;
	const placeholder = new Promise((resolve) => {
		timer = setTimeout(() => {
			resolve({
				current,
				latest: current,
				hasUpdate: false,
				checkedAt: new Date(now).toISOString(),
				installKind: installKind(),
				pending: true
			});
		}, waitMs);
		timer.unref?.();
	});
	try {
		return await Promise.race([task, placeholder]);
	} finally {
		if (timer !== void 0) clearTimeout(timer);
	}
}
/** Advances the percentage on a timer while a step cannot report progress. */
function ticker(cap, step = 2, everyMs = 700) {
	const timer = setInterval(() => {
		if (progress.percent < cap) setProgress({ percent: Math.min(cap, progress.percent + step) });
	}, everyMs);
	timer.unref?.();
	return () => clearInterval(timer);
}
/** Where the dsh CLI lives, for the desktop app and for a plain install. */
function dshCandidates(execPath = process.execPath) {
	const out = [];
	const exeDir = path.dirname(execPath);
	out.push(path.join(exeDir, "resources", "runtime", "cli", "bin", "dsh.cmd"));
	out.push(path.join(exeDir, "resources", "runtime", "cli", "bin", "dsh"));
	if (process.env.DSH_CLI !== void 0) out.push(process.env.DSH_CLI);
	out.push(path.join(exeDir, "dsh.cmd"));
	out.push(path.join(exeDir, "dsh"));
	return out;
}
function findDshCli(execPath = process.execPath) {
	return dshCandidates(execPath).find((candidate) => existsSync(candidate));
}
/** Streams the release tarball so the UI can show real percent and rate. */
async function downloadTarball(version, onBytes) {
	const response = await fetch(`${REGISTRY}/${PACKAGE}/-/${PACKAGE}-${version}.tgz`, { headers: { accept: "application/octet-stream" } });
	if (!response.ok || response.body === null) throw new Error(`tarball HTTP ${response.status}`);
	const total = Number(response.headers.get("content-length") ?? "0");
	const dir = path.join(tmpdir(), `dsh-glassbox-${version}`);
	await mkdir(dir, { recursive: true });
	const file = path.join(dir, `${PACKAGE}-${version}.tgz`);
	const chunks = [];
	let received = 0;
	const reader = response.body.getReader();
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		if (value !== void 0) {
			chunks.push(value);
			received += value.byteLength;
			onBytes(received, total);
		}
	}
	await writeFile(file, Buffer.concat(chunks.map((chunk) => Buffer.from(chunk))));
	return file;
}
/** Runs the dsh CLI plugin add for one profile, resolving with its exit code. */
function runPluginAdd(cli, profile, version) {
	return new Promise((resolve) => {
		const child = spawn(cli, [
			"plugin",
			"--profile",
			profile,
			"add",
			`${PACKAGE}@${version}`
		], {
			shell: process.platform === "win32",
			windowsHide: true
		});
		let output = "";
		const collect = (chunk) => {
			output = (output + chunk.toString("utf8")).slice(-4e3);
		};
		child.stdout?.on("data", collect);
		child.stderr?.on("data", collect);
		const timer = setTimeout(() => {
			try {
				child.kill();
			} catch {}
		}, 6e5);
		timer.unref?.();
		child.on("error", (error) => {
			clearTimeout(timer);
			resolve({
				code: -1,
				output: String(error)
			});
		});
		child.on("close", (code) => {
			clearTimeout(timer);
			resolve({
				code: code ?? -1,
				output
			});
		});
	});
}
/**
* Install the newer version into this copy's own profile.
*
* Three stages the UI can show: the tarball download (measured), the plugin
* add (ticker), and the verification that the manifest on disk now carries the
* new version.
*/
async function applyUpdate(info) {
	const finish = (result) => {
		setProgress({
			running: false,
			stage: result.ok ? result.restart === true ? "restart" : "done" : "failed",
			percent: result.ok ? 100 : progress.percent,
			message: result.message,
			finishedAt: (/* @__PURE__ */ new Date()).toISOString(),
			result
		});
		return result;
	};
	if (!info.hasUpdate) {
		setProgress({
			running: false,
			stage: "done",
			percent: 100,
			message: `已是最新版本 ${info.current}`
		});
		return {
			ok: true,
			message: `已是最新版本 ${info.current}`
		};
	}
	setProgress({
		running: true,
		stage: "prepare",
		percent: 2,
		message: `准备更新到 ${info.latest}…`,
		startedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	setProgress({
		bytesPerSecond: void 0,
		finishedAt: void 0,
		result: void 0
	});
	setProgress({
		stage: "download",
		percent: 4,
		message: `正在下载 ${info.latest}…`
	});
	const startedAt = Date.now();
	let downloaded;
	try {
		downloaded = await downloadTarball(info.latest, (received, total) => {
			const elapsed = Math.max(.2, (Date.now() - startedAt) / 1e3);
			const ratio = total > 0 ? received / total : 0;
			setProgress({
				stage: "download",
				percent: Math.min(70, 4 + ratio * 66),
				bytesPerSecond: Math.round(received / elapsed),
				message: `正在下载 ${info.latest}…`
			});
		});
	} catch (error) {
		setProgress({
			stage: "download",
			percent: 40,
			message: "下载进度不可用，继续安装…"
		});
	}
	const profile = profileName();
	const cli = findDshCli();
	setProgress({
		stage: "install",
		percent: 72,
		message: `正在安装 ${PACKAGE}@${info.latest} 到 profile "${profile}"…`
	});
	if (cli === void 0) {
		if (downloaded !== void 0) await rm(path.dirname(downloaded), {
			recursive: true,
			force: true
		}).catch(() => {});
		return finish({
			ok: false,
			message: `找不到 dsh 命令，无法自动更新。请手动执行：dsh plugin --profile ${profile} add ${PACKAGE}@${info.latest}`,
			command: `dsh plugin --profile ${profile} add ${PACKAGE}@${info.latest}`
		});
	}
	const stopTicker = ticker(90, 1, 400);
	let result = await runPluginAdd(cli, profile, info.latest);
	for (let attempt = 1; attempt <= 2 && result.code !== 0; attempt += 1) {
		setProgress({
			stage: "install",
			percent: Math.max(progress.percent, 82),
			message: `安装被占用，正在重试（${attempt}/2）…`
		});
		await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
		result = await runPluginAdd(cli, profile, info.latest);
	}
	stopTicker();
	setProgress({
		stage: "install",
		percent: 90,
		message: "安装完成，准备校验…"
	});
	if (downloaded !== void 0) await rm(path.dirname(downloaded), {
		recursive: true,
		force: true
	}).catch(() => {});
	if (result.code !== 0) {
		const detail = result.output.trim().slice(-400);
		return finish({
			ok: false,
			message: `更新失败${detail === "" ? "" : `：${detail}`}。可手动执行：dsh plugin --profile ${profile} add ${PACKAGE}@${info.latest}`,
			command: `dsh plugin --profile ${profile} add ${PACKAGE}@${info.latest}`
		});
	}
	setProgress({
		stage: "verify",
		percent: 96,
		message: "正在校验安装结果…"
	});
	const onDisk = readInstalledVersion(profile);
	cache = void 0;
	if (onDisk !== void 0 && onDisk !== info.latest) return finish({
		ok: false,
		message: `安装完成，但磁盘上的版本是 ${onDisk}（期望 ${info.latest}），请手动确认。`,
		command: `dsh plugin --profile ${profile} add ${PACKAGE}@${info.latest}`
	});
	return finish({
		ok: true,
		message: `已更新到 ${info.latest}，正在重启插件…`,
		restart: true
	});
}
/**
* Reads the version of the copy now on disk.
*
* This is the verification the About panel promises: the update is only
* reported as done when the profile's own manifest says so.
*/
function readInstalledVersion(profile = profileName()) {
	const moduleUrl = import.meta.url;
	const manifest = profileFromModuleUrl(moduleUrl) === void 0 ? path.join(path.dirname(fileURLToPath(moduleUrl)), "..", "package.json") : path.join(path.dirname(path.dirname(path.dirname(fileURLToPath(moduleUrl)))), "package.json");
	try {
		const read = JSON.parse(readFileSync(manifest, "utf8"));
		return typeof read.version === "string" ? read.version : void 0;
	} catch {
		return;
	}
}
/**
* Reads the DSH version from the runtime this plugin is loaded into.
*
* The host does not expose its own version to plugins, so this walks up from
* the plugin's module URL to the profile's `node_modules/@deepseek-ai/dsh`
* manifest. A development link has no such manifest, so the field is absent.
*/
function readDshVersion(moduleUrl = import.meta.url) {
	if (profileFromModuleUrl(moduleUrl) === void 0) return void 0;
	let dir;
	try {
		dir = path.dirname(fileURLToPath(moduleUrl));
	} catch {
		return;
	}
	const modules = path.dirname(path.dirname(dir));
	const candidates = [
		path.join(modules, "@deepseek-ai", "dsh", "package.json"),
		path.join(modules, "@deepseek-ai", "dsh-web-app", "package.json"),
		path.join(modules, "@deepseek-ai", "dsh-base", "package.json")
	];
	const exeDir = path.dirname(process.execPath);
	for (const root of [path.join(exeDir, "resources"), path.join(exeDir, "..", "resources")]) {
		candidates.push(path.join(root, "app.asar", "dsh", "node_modules", "@deepseek-ai", "dsh", "package.json"));
		candidates.push(path.join(root, "app.asar.unpacked", "dsh", "node_modules", "@deepseek-ai", "dsh", "package.json"));
	}
	for (const candidate of candidates) try {
		const read = JSON.parse(readFileSync(candidate, "utf8"));
		if (typeof read.version === "string" && read.version !== "") return read.version;
	} catch {}
}
function diagnosticsInfo() {
	return {
		version: currentVersion$1(),
		profile: profileName(),
		installKind: installKind(),
		platform: process.platform,
		arch: process.arch,
		node: process.version.replace(/^v/, ""),
		dshVersion: readDshVersion()
	};
}
// src/shared/dictionary.ts
/**
* The user's custom dictionary, shared by the composer (glassbox) scanner and
* the gateway host layer. Both read the same entries out of the plugin's
* Cordis config (`composer.dictionary`), so this module only holds the pure
* shape and validation neither side can disagree on.
*/
/** Categories a dictionary entry can report as. */
const DICTIONARY_CATEGORIES = [
	"phone",
	"idcard",
	"bankcard",
	"crypto",
	"email",
	"network",
	"identity",
	"apikey",
	"secret",
	"pem",
	"dsn",
	"suspicious",
	"dictionary"
];
/**
* How a dictionary hit is replaced in the draft. No value (undefined) follows
* the global replace style; the explicit ones override it for that entry:
* `placeholder` (the category label), `mask` (the masked shape) or `custom`
* (the entry's own `replacementText`, verbatim).
*/
const DICTIONARY_REPLACEMENTS = [
	"placeholder",
	"mask",
	"custom"
];
const CATEGORIES = new Set(DICTIONARY_CATEGORIES);
const REPLACEMENTS = new Set(DICTIONARY_REPLACEMENTS);
/** Whether a parsed value is a usable entry. */
function isValidDictionaryEntry(value) {
	if (value === null || typeof value !== "object") return false;
	const candidate = value;
	if (typeof candidate.value !== "string" || candidate.value.length === 0) return false;
	if (candidate.value.length > 200) return false;
	if (typeof candidate.category !== "string" || !CATEGORIES.has(candidate.category)) return false;
	if (candidate.note !== void 0 && typeof candidate.note !== "string") return false;
	if (candidate.replacement !== void 0 && (typeof candidate.replacement !== "string" || !REPLACEMENTS.has(candidate.replacement))) return false;
	if (candidate.replacementText !== void 0 && (typeof candidate.replacementText !== "string" || candidate.replacementText.length > 200)) return false;
	return true;
}
/** Deep-copies valid entries out of an unknown payload, capping the count. */
function sanitizeDictionary(parsed) {
	if (!Array.isArray(parsed)) return [];
	const seen = /* @__PURE__ */ new Set();
	const entries = [];
	for (const raw of parsed) {
		if (!isValidDictionaryEntry(raw)) continue;
		const key = raw.value.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		entries.push({
			value: raw.value,
			category: raw.category,
			...raw.note !== void 0 && raw.note !== "" ? { note: raw.note } : {},
			...raw.replacement !== void 0 ? { replacement: raw.replacement } : {},
			...raw.replacementText !== void 0 && raw.replacementText !== "" ? { replacementText: raw.replacementText } : {}
		});
		if (entries.length >= 500) break;
	}
	return entries;
}
// src/client/store/settings.ts
/** Everything on, placeholder style, persist records. */
const DEFAULT_SETTINGS = {
	enabled: true,
	/** Host-half seam observation (counts only, never text). */
	hostObserve: true,
	categories: {
		phone: true,
		idcard: true,
		bankcard: true,
		crypto: true,
		dictionary: true,
		email: true,
		network: true,
		identity: true,
		apikey: true,
		secret: true,
		pem: true,
		dsn: true,
		suspicious: true
	},
	style: "placeholder",
	numberPlaceholders: true,
	highEntropy: "hint",
	records: "persist",
	dictionary: []
};
// src/gateway/logger.ts
/**
* The class name of `err`, for a log line: an error's message and stack may
* quote the request body it came from, so they are never logged or passed on
* (docs/adr/0005). A name that is not a plain identifier is just "Error".
*/
function errorName(err) {
	const name = err instanceof Error ? err.name : typeof err;
	return /^[A-Za-z_$][\w$]{0,63}$/.test(name) ? name : "Error";
}
// src/gateway/besteffort.ts
/**
* A read that is allowed to fail, and says so once.
*
* Several places fall back to a default when a value cannot be read: a volatile
* configuration getter that throws, the locale preference, a session label. The
* fallback is right — none of them is worth a request — but a silent one makes
* "this was never set" and "this could not be read" look the same, and the second
* is a bug someone has to find. Each name is reported once per process: a getter
* that throws does it on every request, and the log is read by a person.
*/
const said = /* @__PURE__ */ new Set();
let logger;
/** Where the reports go; the plugin sets it when it has a host logger. */
function reportBestEffortTo(target) {
	logger = target;
}
/** `read()`, or `fallback` when it throws, with one line the first time a given `name` fails. */
function bestEffort(name, read, fallback) {
	try {
		return read();
	} catch (err) {
		if (!said.has(name)) {
			said.add(name);
			try {
				logger?.warn(`dsh-glassgate: could not read ${name} (${errorName(err)}); using the default`);
			} catch {}
		}
		return fallback;
	}
}
// src/gateway/command.ts
const TEXT = {
	zh: {
		usage: "用法：/privacy [status | on | off | test <文本>]",
		on: "脱敏已开启。",
		gated: "运行开关已打开，但配置里脱敏是关闭的：模型请求和发往出口主机的请求仍按原文发出。请在设置页打开「启用脱敏」。",
		configOff: "配置：脱敏关闭（设置页的「启用脱敏」）",
		off: "脱敏已关闭：模型请求和发往出口主机的请求都按原文发出，直到 /privacy on 或重启。配置未改动。",
		already: (on) => on ? "脱敏本来就是开启的。" : "脱敏本来就是关闭的。",
		testEmpty: "用法：/privacy test <文本>",
		nothing: "这段文本里没有要脱敏的值。",
		wouldGo: "会发出：",
		values: (n) => `${n} 个值：`,
		state: (on) => `状态：${on ? "开启" : "已关闭（/privacy on 恢复）"}`,
		layer: (mode) => `拦截层：${mode === "stream" ? "llm/stream（处理经过 DSH llm/stream 的模型调用；在 adapter 序列化前脱敏支持的结构化文本字段；看不到最终请求体）" : "dispatcher（处理经过全局 undici dispatcher 的 JSON 模型请求；在最终请求体上脱敏）"}`,
		covers: (secrets, personal) => `范围：密钥 ${secrets ? "开" : "关"}，个人信息 ${personal ? "开" : "关"}`,
		log: (on) => `日志：${on ? "还原（回复里的占位符换回真值，写进会话日志）" : "不还原（回复里的占位符原样进会话日志）"}`,
		table: (n) => `值表：${n} 个值`,
		line: (label, t) => `${label}：记录 ${t.requests} 次请求，${t.masked} 次有脱敏，替换 ${t.n} 处，还原 ${t.restored} 处${t.restoredInTools > 0 ? `（工具参数里 ${t.restoredInTools} 处）` : ""}`,
		today: "今日",
		week: "7 天",
		month: "30 天",
		kinds: "今日按 kind：",
		finders: "今日按 finder：",
		failed: (n) => `⚠ 连续 ${n} 次脱敏失败，请求未发出。止血：/privacy off`,
		failedToday: (n) => `今日脱敏失败 ${n} 次`,
		unmapped: (n) => `⚠ 今日回复里有 ${n} 个值表里没有的占位符（可能被模型改坏）`,
		took: (avg, max) => `脱敏耗时：平均 ${avg} ms，最长 ${max} ms`,
		action: {
			warn: "（warn：会按原文发出并记一条）",
			block: "（block：整个请求不会发出）"
		},
		actedToday: (warned, blocked) => `今日 warn 放行 ${warned} 处，block 拦下 ${blocked} 次请求`
	},
	en: {
		usage: "Usage: /privacy [status | on | off | test <text>]",
		on: "Masking is on.",
		gated: "The run switch is on, but masking is disabled in the configuration: model requests and requests to the egress hosts still go as written. Turn on \"Enable masking\" in the settings.",
		configOff: "Config: masking off (the settings page's \"Enable masking\")",
		off: "Masking is off: model requests and requests to the egress hosts go as written until /privacy on or a restart. The config is unchanged.",
		already: (on) => on ? "Masking was already on." : "Masking was already off.",
		testEmpty: "Usage: /privacy test <text>",
		nothing: "Nothing in this text would be masked.",
		wouldGo: "Would go as:",
		values: (n) => `${n} value${n === 1 ? "" : "s"}:`,
		state: (on) => `State: ${on ? "on" : "off (/privacy on turns it back on)"}`,
		layer: (mode) => `Layer: ${mode === "stream" ? "llm/stream (DSH llm/stream calls; supported structured text is masked before adapter serialization; the final body is not visible)" : "dispatcher (JSON model requests through the global undici dispatcher; masking happens on the final request body)"}`,
		covers: (secrets, personal) => `Masks: secrets ${secrets ? "on" : "off"}, personal data ${personal ? "on" : "off"}`,
		log: (on) => `Log: ${on ? "restored (a reply’s placeholders become the real values in the session log)" : "not restored (a reply’s placeholders go into the session log as they are)"}`,
		table: (n) => `Value table: ${n} values`,
		line: (label, t) => `${label}: ${t.requests} requests recorded, ${t.masked} masked, ${t.n} places replaced, ${t.restored} restored${t.restoredInTools > 0 ? ` (${t.restoredInTools} in tool arguments)` : ""}`,
		today: "Today",
		week: "7 days",
		month: "30 days",
		kinds: "Today by kind: ",
		finders: "Today by finder: ",
		failed: (n) => `⚠ Masking failed ${n} times in a row; those requests were not sent. To stop it: /privacy off`,
		failedToday: (n) => `Masking failures today: ${n}`,
		unmapped: (n) => `⚠ Replies today had ${n} placeholders the table has no value for (a model may have changed them)`,
		took: (avg, max) => `Masking time: ${avg} ms on average, ${max} ms at most`,
		action: {
			warn: " (warn: goes as written, and is recorded)",
			block: " (block: the request would not be sent)"
		},
		actedToday: (warned, blocked) => `Today warn let ${warned} places through and block stopped ${blocked} requests`
	}
};
function counts(m) {
	return Object.entries(m).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([k, n]) => `${k} ${n}`).join(", ");
}
/** A value as an answer may show it: kind, finder, head and length. */
function hintOf(h, lang) {
	return `${h.placeholder}  ${h.kind} · ${h.by} · ${h.head ? `${h.head}… ` : ""}${h.len}${h.action ? TEXT[lang].action[h.action] : ""}`;
}
function status(face, lang) {
	const T = TEXT[lang];
	const s = face.stats();
	const out = [T.state(face.active)];
	if (!face.configured) out.push(T.configOff);
	out.push(T.layer(face.intercept), T.covers(face.secrets, face.personal), T.log(face.restoreLog), T.table(face.values), "", T.line(T.today, s.today), T.line(T.week, s.week), T.line(T.month, s.month));
	if (Object.keys(s.today.kinds).length > 0) out.push(T.kinds + counts(s.today.kinds));
	if (Object.keys(s.today.finders).length > 0) out.push(T.finders + counts(s.today.finders));
	if (s.today.warned > 0 || s.today.blocked > 0) out.push(T.actedToday(s.today.warned, s.today.blocked));
	if (s.today.requests > 0) out.push(T.took(Math.round(s.today.tookMs.sum / s.today.requests * 100) / 100, s.today.tookMs.max));
	const warn = [];
	if (s.failStreak > 0) warn.push(T.failed(s.failStreak));
	else if (s.today.failed > 0) warn.push(T.failedToday(s.today.failed));
	if (s.today.unmapped > 0) warn.push(T.unmapped(s.today.unmapped));
	if (warn.length > 0) out.push("", ...warn);
	return out.join("\n");
}
/** Runs `/privacy <rawInput>`. */
function runPrivacyCommand(face, rawInput, lang) {
	const T = TEXT[lang];
	const input = rawInput.replace(/^\s+/, "");
	const sub = /^\S*/.exec(input)?.[0].toLowerCase() ?? "";
	const rest = input.slice(sub.length).replace(/^\s/, "");
	switch (sub) {
		case "":
		case "status": return {
			kind: "success",
			text: status(face, lang)
		};
		case "on":
		case "off": {
			const on = sub === "on";
			const was = face.active;
			face.active = on;
			const now = face.active;
			if (now === on) return {
				kind: "success",
				text: was === now ? T.already(on) : on ? T.on : T.off
			};
			return {
				kind: "success",
				text: T.gated
			};
		}
		case "test": {
			if (rest.trim() === "") return {
				kind: "error",
				text: T.testEmpty
			};
			const r = face.preview(rest);
			if (r.hits.length === 0) return {
				kind: "success",
				text: T.nothing
			};
			const seen = /* @__PURE__ */ new Set();
			const values = r.hits.filter((h) => !seen.has(h.placeholder) && seen.add(h.placeholder));
			return {
				kind: "success",
				text: [
					T.wouldGo,
					r.text,
					"",
					T.values(values.length),
					...values.map((h) => hintOf(h, lang))
				].join("\n")
			};
		}
		default: return {
			kind: "error",
			text: T.usage
		};
	}
}
/** The answer language for a locale preference: zh for any Chinese, English otherwise. */
function langOf(preference) {
	return typeof preference === "string" && preference.toLowerCase().startsWith("zh") ? "zh" : "en";
}
// src/gateway/egress/host.ts
/** The one host `raw` names, or `undefined` where it names none. */
function canonicalHost(raw) {
	let text = raw.trim().toLowerCase();
	if (text === "") return void 0;
	if (!text.includes("://")) text = `http://${text}`;
	let url;
	try {
		url = new URL(text);
	} catch {
		return;
	}
	const hostname = url.hostname.replace(/\.+$/, "");
	if (hostname === "") return void 0;
	const port = url.port === "80" || url.port === "443" ? "" : url.port;
	return {
		host: port === "" ? hostname : `${hostname}:${port}`,
		hostname
	};
}
/**
* One `egressHosts` entry as the dispatcher compares it, `''` where nothing is
* left of it. A pasted URL keeps only its host: scheme, credentials, path,
* query and a default port name nothing a request goes to.
*/
function normalizeEgressHost(raw) {
	return canonicalHost(raw)?.host ?? "";
}
/**
* The entries `raw` holds: a paste of several lines or a comma-separated list
* is several targets, not one that nothing ever matches.
*/
function splitEgressHosts(raw) {
	return raw.split(/[,\s]+/).map((part) => part.trim()).filter((part) => part !== "");
}
// src/gateway/redact/checks.ts
/**
* The checks the rules hold a match to before it is taken for a value, by
* magpie's semantics (internal/redact/redact.go, fieldvalue.go, phone.go).
* Each one is a lesson magpie learned from a user's report; the comments
* say what it lets go and why.
*/
const ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const TOKEN_CH = ALNUM + "_-";
const hasLetter = (v) => /[A-Za-z]/.test(v);
const hasDigit = (v) => /[0-9]/.test(v);
const onlyOf = (v, set) => [...v].every((c) => set.includes(c));
const trimEnd = (s, set) => {
	let i = s.length;
	while (i > 0 && set.includes(s[i - 1])) i--;
	return s.slice(0, i);
};
const trimStart = (s, set) => {
	let i = 0;
	while (i < s.length && set.includes(s[i])) i++;
	return s.slice(i);
};
/**
* False for words in lower case joined by hyphens: a page's address names
* an article about SK hynix (…/sk-hynix-third-quarter-profit.html), which is
* no key. A key's characters are random: it has a capital, or a run of 16 or
* more with no hyphen, or is hex digits alone (sk- and a UUID in lower case).
*/
function notASlug(v) {
	if (/[A-Z]/.test(v)) return true;
	if (!/[^-_0-9a-f]/.test(v.startsWith("sk-") ? v.slice(3) : v)) return true;
	return v.split(/[-_]/).some((w) => w.length >= 16);
}
/** A run of one character, which a real key of random characters does not have: 62^-6 is one in 5.7e10. */
const TEMPLATE_RUN = /([a-z0-9])\1{7,}/;
/** The words a stand-in for a key is made of, and a random key is not (a vendor's real test key is a key, so test is no such word). */
const TEMPLATE_WORDS = /(?:your[-_]?(?:api[-_]?key|key|token|secret)|example|placeholder|changeme|redacted|dummy|\*{3,})/;
/**
* How much of a long value is read for either: a stand-in shows itself at its
* start (AKIA0000…, sk-proj-xxxx…, YOUR_API_KEY…) or at its end, and reading
* a whole long value would spend the masking time a request has on text no
* template is made of.
*/
const TEMPLATE_WINDOW = 128;
/**
* False for a value typed to stand for a key rather than a key: a long run of
* one character (sk-proj-xxxxxxxx…, AKIA0000…0000), or a word that says what
* it is (your-api-key, changeme, example). Masking one of these hides nothing
* a reader would not write anyway, and counting it inflates what the gateway
* appears to have protected (docs/adr/0031).
*/
function notATemplate(v) {
	const low = (v.length <= 256 ? v : `${v.slice(0, TEMPLATE_WINDOW)}\u0000${v.slice(-128)}`).toLowerCase();
	if (TEMPLATE_WORDS.test(low)) return false;
	return !TEMPLATE_RUN.test(low);
}
/** Turns away what stands in for a value: ${PASS}, <password>, ****. */
function notAVariable(v) {
	if (v === "" || "$%{<[*".includes(v[0])) return false;
	return v.replace(/^[*xX.]+|[*xX.]+$/g, "") !== "";
}
/**
* A key's or a token's value, not a word or a number: letters and digits
* both, or 16 characters or more that aren't all digits. token 是 expired,
* key 是 value and 密钥为 2048 are left.
*/
function keyValue(v) {
	if (!notAVariable(v)) return false;
	return hasLetter(v) && (hasDigit(v) || v.length >= 16);
}
const KEY_SEPARATORS = [
	"为",
	"為",
	"是",
	"：",
	":",
	"=",
	"は",
	"는"
];
const QUANTITY_UNITS = [
	"位",
	"比特",
	"字节",
	"字節",
	"个",
	"個",
	"次",
	"秒",
	"毫秒",
	"分钟",
	"分鐘",
	"小时",
	"小時",
	"天",
	"年",
	"bit",
	"byte",
	"ms",
	"sec",
	"min",
	"ビット",
	"バイト",
	"비트",
	"바이트"
];
/**
* keyValue for s[a:b], or six digits or more right after a separator that
* count nothing: 密钥为12231241 is a key, 密钥为 2048 位 and 令牌 300000 毫秒
* are a size and a time.
*/
function keyAt(s, a, b) {
	const v = s.slice(a, b);
	if (pathValue(v) || versionValue(v) || fileNameValue(v)) return false;
	if (keyValue(v)) return true;
	if (v.length < 6 || !onlyOf(v, "0123456789")) return false;
	const before = trimEnd(s.slice(0, a), " 	\"'“「\\");
	const after = trimStart(s.slice(b), " 	");
	return KEY_SEPARATORS.some((c) => before.endsWith(c)) && !QUANTITY_UNITS.some((u) => after.startsWith(u));
}
/**
* An opaque token after Bearer: letters and digits both, and not a stand-in
* (YOUR_ACCESS_TOKEN, ${TOKEN} never get this far, as $ and { are no token's).
*/
function bearerValue(v) {
	return notAVariable(v) && !/^[A-Z0-9_]+$/.test(v) && hasLetter(v) && hasDigit(v);
}
/** Basic's credential: base64 of user:password in printable text, so a word after Basic is none. */
function basicValue(v) {
	const t = Buffer.from(v, "base64").toString("latin1");
	const colon = t.indexOf(":");
	return /^[\x20-\x7e]+$/.test(t) && colon >= 0 && colon < t.length - 1;
}
/** A PEM key cut off before its END line: enough base64 after its BEGIN line to be a key's, not a few words of code. */
function pemBody(v) {
	return (v.slice(v.indexOf("-----", 5) + 5).match(/[A-Za-z0-9+/]/g)?.length ?? 0) >= 64;
}
/** A value that looks like a secret, not code: letters and digits both, and not a call, a reference or a placeholder of its own. */
function secretValue(v) {
	if (!notAVariable(v) || v.startsWith("process.env") || v.startsWith("os.")) return false;
	return hasDigit(v) && hasLetter(v);
}
/**
* A value shaped like a name rather than a key: all lower case, starting with
* a letter, joined by - or _ into segments none long enough to be a run of
* random characters (x-dsh-auth-gateway-…, a header's name, issue #4). A key
* keeps a digit, a capital or one long run of characters, so it is not let
* go. `notASlug` is the looser test the `sk-` rule needs, where a short word
* counts as a slug too (docs/adr/0038).
*/
function slugValue(v) {
	if (!/^[a-z][a-z_-]*$/.test(v)) return false;
	const parts = v.split(/[-_]/);
	return parts.length >= 2 && parts.every((w) => w.length > 0 && w.length < 16);
}
/**
* A name written as lower-case words joined by - _ or . and nothing else (a
* localStorage key, a CSS custom property): the same test as `slugValue` for
* the wordings that dots join, `dsh-my-superagent.panel.tasks.grouping`. A key
* keeps a capital, a digit run or one segment of 16 characters or more, so a
* dotted slug found after `*_KEY =` is a name and not a key (docs/adr/0038).
*/
function dottedSlugValue(v) {
	if (!/^[a-z][a-z0-9]*(?:[-_.][a-z0-9]+)+$/.test(v)) return false;
	return v.split(/[-_.]/).every((w) => w.length > 0 && w.length < 16);
}
/**
* A value of a field already named as a secret (`DB_PASSWORD=…`, `api_key: …`):
* the name has done the proving, so a long passphrase of letters only and a
* long number count too (ADR-0036). `secretValue` stays the test for a value
* found in free text, where a long word is usually just a word.
*/
function namedValue(v) {
	if (!notAVariable(v) || v.startsWith("process.env") || v.startsWith("os.")) return false;
	if (keyValue(v)) return true;
	return /^\d{10,}$/.test(v);
}
const IDENT_PATH = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z0-9_]+)*$/;
/**
* Turns away a value that is code naming a secret, not the secret: a call
* (privateKey: toBase64Url(…)), or, unquoted after a colon, a type or a
* read that code goes on from (secretKey: Uint8Array;).
*/
function notCode(s, a, b) {
	if (!IDENT_PATH.test(s.slice(a, b))) return true;
	const rest = trimStart(s.slice(b), " 	");
	if (rest.startsWith("(")) return false;
	if (a > 0 && (s[a - 1] === "\"" || s[a - 1] === "'") || !trimEnd(s.slice(0, a), " 	").endsWith(":")) return true;
	return rest === "" || !";,)}]|?&<>".includes(rest[0]);
}
/** `w` matched in any case, for a pattern that is otherwise case-sensitive (Node 22 has no `(?i:…)`). */
function anyCase(w) {
	return w.replace(/[a-z]/gi, (c) => `[${c.toUpperCase()}${c.toLowerCase()}]`);
}
const RELEASE_WORDS = "alpha beta rc pre preview post dev canary next nightly snapshot release final ga stable build incubating".split(" ");
/**
* A digit run after a release word or a letter needs no separator, but one
* after another digit run does: one digit run beside another could split it
* every way there is, and a long one with no match took exponential time.
*/
const VERSION_RANGE = new RegExp(`^(?:[~^]|[<>=!~]=?|==)?[vV]?\\d+(?:\\.\\d+)+(?:[-+._]?(?:${RELEASE_WORDS.map(anyCase).join("|")})\\d*|[-+._]?[abcmABCM]\\d+|[-+._]\\d+)*$`);
/** The longest version looked at: no release's version is longer, and the test stays cheap. */
const MAX_VERSION = 64;
/** A release's version (^4.0.0-beta.1, 9.2.0-beta1): published for anyone to read, no secret. */
function versionValue(v) {
	return v.length <= MAX_VERSION && VERSION_RANGE.test(v);
}
const SKILL_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)+$/;
/** The second half of plugin:skill (design-tokens:generate-v2): slugs on both sides of a colon. */
function skillName(s, a, b) {
	const v = s.slice(a, b);
	if (a < 2 || s[a - 1] !== ":" || !SKILL_SLUG.test(v) || notASlug(v)) return false;
	let i = a - 1;
	while (i > 0 && "abcdefghijklmnopqrstuvwxyz0123456789-".includes(s[i - 1])) i--;
	return i < a - 1 && (i === 0 || !"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.".includes(s[i - 1])) && SKILL_SLUG.test(s.slice(i, a - 1));
}
const LINE_REF = /^L?\d+(?:[-–:]L?\d+)*[.,;:]?$/;
const SOURCE_EXT = new Set("go ts tsx mts cts js jsx mjs cjs py pyi rb rs java kt kts swift c h cc cpp cxx hpp hh m mm cs fs php scala dart lua zig nim ex exs erl hs ml clj r jl sh bash zsh fish ps1 vue svelte astro md mdx rst sql proto graphql gradle html css scss less json jsonc yaml yml toml xml tf ipynb".split(" "));
/** The name before the value at s[a] is a file's or a path's last part (token.go:L643-669), not a field's. */
function fileField(s, a) {
	let i = a;
	while (i > 0 && " 	\"'\\".includes(s[i - 1])) i--;
	if (i === 0 || s[i - 1] !== ":" && s[i - 1] !== "=") return false;
	i--;
	while (i > 0 && " 	\"'\\".includes(s[i - 1])) i--;
	const end = i;
	while (i > 0 && "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.-".includes(s[i - 1])) i--;
	const name = s.slice(i, end);
	if (name === "") return false;
	if (i > 0 && (s[i - 1] === "/" || s[i - 1] === "\\")) return true;
	const dot = name.lastIndexOf(".");
	return dot > 0 && SOURCE_EXT.has(name.slice(dot + 1).toLowerCase());
}
const PATH_ROOTS = new Set("Users home tmp private var etc run opt usr mnt Volumes root srv data workspace workspaces app Applications Library System proc dev sys nix".split(" "));
/** A file's or a folder's path (~/.ssh/id_ed25519, /Users/…): where a secret is kept, not the secret. */
function pathValue(v) {
	if (/[+=]/.test(v)) return false;
	for (const p of [
		"~/",
		"./",
		"../"
	]) if (v.startsWith(p) && v.length > p.length) return true;
	if (!v.startsWith("/")) return false;
	const cut = v.indexOf("/", 1);
	if (cut < 0 || cut === v.length - 1) return false;
	return PATH_ROOTS.has(v.slice(1, cut));
}
const FILE_EXT$1 = new Set("safetensors ckpt pt pth bin gguf ggml onnx sft h5 pb tflite mlmodel npz npy pkl msgpack engine plan trt zip tar gz tgz bz2 xz zst 7z rar lz4 whl png jpg jpeg webp gif bmp svg ico tif tiff avif heic mp4 mov mkv webm avi m4v wav mp3 flac ogg m4a txt md pdf doc docx xls xlsx ppt pptx csv tsv json jsonl yaml yml xml html toml ini cfg conf log sqlite db parquet".split(" "));
/**
* The extensions a file's name may have and be no secret: `FILE_EXT`, and the
* source files a tree keeps by the thousand, whose names a document writes
* after a word like 令牌 (a design token's stylesheet) without meaning a value
* (docs/adr/0026).
*/
const FILE_NAME_EXT = /* @__PURE__ */ new Set([...FILE_EXT$1, ...SOURCE_EXT]);
/**
* A file's name, not a value: a field called key or password holding a model's
* file name (ComfyUI's PowerShell dump of a workflow has one after $key for
* every node it loads, issue #1) names a model a run loads, and no secret is
* kept in a file of one of these kinds. Relative directories may precede
* the name, but a slash alone proves nothing: the final file must still have
* a known extension, so opaque and base64 credentials stay masked.
*/
function fileNameValue(v) {
	if (!/^[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*$/.test(v)) return false;
	const dot = v.lastIndexOf(".");
	return dot > v.lastIndexOf("/") + 1 && dot < v.length - 1 && FILE_NAME_EXT.has(v.slice(dot + 1).toLowerCase());
}
/**
* The words a published cryptographic algorithm's name is built from: scram,
* sha, aes, gcm, pbkdf, with, padding, tls, siv, poly. The list is closed and
* disjoint from SECRET_WORDS, so a real secret's random characters spell no
* word of it (docs/adr/0033).
*/
const ALGO_WORDS = new Set("scram sha shake md blake ripemd whirlpool crc xxh siphash hmac hkdf pbkdf argon bcrypt scrypt with aes des desede rc twofish serpent camellia idea chacha cha salsa blowfish aria sm ecb cbc ctr ccm gcm cfb ofb xts siv kw kwr padding pkcs oaep pss no rsa dsa dh ecdsa ecdh ecdhe ed x p ecc curve id tls ssl sasl gssapi jwt jose hs rs es ps poly".split(" "));
/** The words in a value: runs of letters, with the boundary of a camelCase word opened. */
function algorithmWords(v) {
	const out = [];
	for (const part of v.split(/[^A-Za-z]+/)) {
		if (part === "") continue;
		for (const w of part.match(/[A-Z]+[a-z]*|[a-z]+|[A-Z]+/g) ?? []) out.push(w.toLowerCase());
	}
	return out;
}
/**
* The name of a published cryptographic algorithm, not a value: a Kafka
* scram_mechanism's SCRAM-SHA-512, PBKDF2WithHmacSHA256,
* ECDHE-RSA-AES128-GCM-SHA256. A spec publishes these names for anyone to
* read, so masking one hides nothing — it only mangles a config in a tool's
* output, and a reader suspects the config was edited. Every word of the
* value has to be one of ALGO_WORDS and its characters a name's, or it is not
* one: the words are published vocabulary, and a secret is not spelled out of
* them (docs/adr/0033).
*/
function algorithmValue(v) {
	if (!hasDigit(v) || !/^[A-Za-z0-9][A-Za-z0-9 ._+/-]*$/.test(v)) return false;
	const words = algorithmWords(v);
	return words.length > 0 && words.every((w) => ALGO_WORDS.has(w));
}
/**
* The words a real secret is named by. Exported so the guard test can keep the
* container word list disjoint from it (docs/adr/0038).
*/
const SECRET_WORDS = /* @__PURE__ */ new Set([
	"token",
	"tokens",
	"secret",
	"secrets",
	"password",
	"passwords",
	"passwd",
	"pwd",
	"key",
	"keys",
	"apikey",
	"credential",
	"credentials"
]);
const IDENT = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*$/;
function identWords(v) {
	const out = [];
	for (const part of v.split(/[_.]/)) {
		if (part === "") continue;
		let start = 0;
		for (let i = 1; i < part.length; i++) if (/[A-Z]/.test(part[i]) && /[a-z]/.test(part[i - 1])) {
			out.push(part.slice(start, i));
			start = i;
		}
		out.push(part.slice(start));
	}
	return out;
}
/** A name in code for a secret (refreshToken2, generate_token_v2, env.SECRET_V2), not one. */
function namesASecret(v) {
	if (!IDENT.test(v)) return false;
	if (!/[a-z]/.test(v[0]) && !/[_.]/.test(v)) return false;
	let words = 0;
	let named = false;
	for (let w of identWords(v)) {
		if (!/[A-Za-z]/.test(w)) continue;
		words++;
		const d = w.search(/[0-9]/);
		if (d >= 0) w = w.slice(0, d);
		if (SECRET_WORDS.has(w.toLowerCase())) named = true;
	}
	return words >= 2 && named;
}
/** Where a value the SECRET rules found can be a secret: not code, a place in a file, a path, a file's name, a name in code or a version. */
function fieldAt(s, a, b) {
	if (!notCode(s, a, b)) return false;
	const v = s.slice(a, b);
	if (v[0] === "=") return false;
	return !fileField(s, a) && !LINE_REF.test(v) && !pathValue(v) && !fileNameValue(v) && !namesASecret(v) && !skillName(s, a, b) && !versionValue(v);
}
/**
* The words a field's name may end in for its value to be a name rather than
* a secret: a container the secret goes in or is called by (issue #4). A
* closed list, the way file names (ADR-0026) and algorithm names (ADR-0033)
* are kept out: any other last word keeps masking, so a version suffix
* (`SECRET_V2`), a glued name (`clientsecret`) or a hash (`DB_PASSWORD_HASH`)
* never lets a value go by accident (docs/adr/0038). Exported so the guard
* test pins every word: an addition that is not in the test fails it.
*/
const CONTAINER_WORDS = new Set("header headers id ids uuid uuids guid guids file files path paths name names url urls uri uris label labels prefix prefixes suffix suffixes".split(" "));
/**
* A field named for a tokenizer, not a token: the noun and the verb, in either
* spelling. A tokenizer's value is a class, an encoding name or another
* tokenizer, never a secret. A closed list, the way file names (ADR-0026) and
* algorithm names (ADR-0033) are kept out, so a longer name that only starts
* like one (`tokenizersx`) keeps masking; `token` plus a suffix is no
* tokenizer (docs/adr/0045). Exported so the guard test pins every word.
*/
const TOKENIZER_WORDS = new Set("tokenizer tokenizers tokeniser tokenisers tokenization tokenizations tokenisation tokenisations tokenize tokenizes tokenise tokenises tokenized tokenizing tokenised tokenising".split(" "));
/**
* Whether a field's words name a tokenizer and no secret: `TOKENIZER_CLASS` is
* a tokenizer's class, `TOKENIZER_API_KEY` is a key (docs/adr/0045). A word's
* trailing digits do not change what it names (`tokenizer2`).
*/
function tokenizerField(words) {
	let named = false;
	for (const w of words) {
		const base = w.replace(/\d+$/, "");
		if (TOKENIZER_WORDS.has(base)) named = true;
		else if (SECRET_WORDS.has(base)) return false;
	}
	return named;
}
/**
* Where a value of a field already named as a secret starts: `fieldAt`'s
* places, plus a long run of digits. A bare number reads as a line reference
* elsewhere (`token.go:L643`), but after `password=` it is the password
* (ADR-0036).
*/
function namedAt(s, a, b) {
	if (fieldAt(s, a, b)) {
		const words = fieldWords(s, a);
		if (tokenizerField(words)) return false;
		const last = words[words.length - 1];
		if (last !== void 0 && CONTAINER_WORDS.has(last) && slugValue(s.slice(a, b))) return false;
		return true;
	}
	return /^\d{10,}$/.test(s.slice(a, b)) && !fileField(s, a);
}
/** A field's name's words in lower case: next_page_token, nextPageToken and X-Next-Page-Token are next, page, token. */
function nameWords(name) {
	const out = [];
	let w = "";
	const flush = () => {
		if (w !== "") out.push(w);
		w = "";
	};
	for (let i = 0; i < name.length; i++) {
		const c = name[i];
		if (c === "_" || c === "-" || c === ".") flush();
		else if (c >= "A" && c <= "Z") {
			if (i > 0 && /[a-z]/.test(name[i - 1])) flush();
			w += c.toLowerCase();
		} else w += c;
	}
	flush();
	return out;
}
/** The words of the name of the field whose value starts at s[at]; none where no field's name is before it. */
function fieldWords(s, at) {
	let i = at;
	while (i > 0 && " 	\"'\\".includes(s[i - 1])) i--;
	if (i === 0 || s[i - 1] !== ":" && s[i - 1] !== "=") return [];
	i--;
	while (i > 0 && " 	\"'\\".includes(s[i - 1])) i--;
	let j = i;
	while (j > 0 && "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.-".includes(s[j - 1])) j--;
	return nameWords(s.slice(j, i));
}
function isWordChar(c) {
	return c !== void 0 && /[A-Za-z0-9_]/.test(c);
}
// src/gateway/redact/placeholder.ts
/**
* The placeholder protocol: `⟦DSH_REDACTED:KIND_hash⟧` (docs/adr/0037).
*
* The brackets are U+27E6 and U+27E7, which no template language writes and
* no config file has, and the namespace says what the text is: a value the
* gateway took out, not one a tool may use. `{{KIND_hash}}` read as a
* placeholder only by the gateway: a Go template, Helm, Jinja and Vue all
* write the same braces, so an agent could not tell one from its own
* variables (issue #2).
*
* The kind and the hash stay joined by `_`, as they were inside the braces: a
* colon there (`API_KEY:hash`) is exactly the `name: value` a secret rule
* masks, and the gateway would mask its own placeholder a second time
* wherever the protection in `mask.ts` did not reach — a placeholder inside a
* placeholder, with the value's mapping lost.
*/
/** The namespace between the brackets: what tells a reader the text is a value the gateway took out. */
const NAMESPACE$1 = "DSH_REDACTED";
/**
* The namespace of a value taken out of a request that leaves this machine for
* long-term storage (docs/adr/0042). It is deliberately a different namespace:
* the reply restorer only puts back what it remade itself under NAMESPACE, so a
* marker that reaches a memory store can never be turned back into the value
* later, not even after this gateway masked the same text again for a model.
*/
const EGRESS_NAMESPACE = "EGRESS_REDACTED";
/** A body's pattern, as the masker writes it and as a model may write it back in another case. */
const BODY_SOURCE = `(${NAMESPACE$1}|${EGRESS_NAMESPACE})[ \\t]*:[ \\t]*([A-Za-z][A-Za-z0-9_]{0,23})[ \\t]*_[ \\t]*([A-Za-z2-7]{8})`;
/**
* The colon shape: a body of exactly one kind and one hash. The brackets may be
* gone, as they may in `bodies`: a JSON text writes them as `\u27e6`, and the
* masker reads such a string without a decoded view when it is no tool argument.
*/
const STALE = new RegExp(`(?:⟦[ \\t]*)?(${NAMESPACE$1}|${EGRESS_NAMESPACE})[ \\t]*:[ \\t]*([A-Za-z][A-Za-z0-9_]{0,23})[ \\t]*:[ \\t]*([A-Za-z2-7]{8})(?:[ \\t]*⟧)?`, "gi");
/** A body of one text: no `g`, so reading one leaves no place for the next read to start. */
const BODY_ONE = new RegExp(BODY_SOURCE, "i");
/** A body in a scan: `g`, and its `lastIndex` is reset before each scan by `bodies`. */
const BODY = new RegExp(BODY_SOURCE, "gi");
/** Where a placeholder may start: its opening bracket, or a namespace with no bracket. */
const START = new RegExp(`⟦|${NAMESPACE$1}|${EGRESS_NAMESPACE}`, "gi");
/** Either namespace, in any case, for the cheap "could this text hold one?" test. */
const ANY_NAMESPACE = new RegExp(`${NAMESPACE$1}|${EGRESS_NAMESPACE}`, "i");
/**
* The placeholder of `kind` with `hash`, whatever case it is given in. The
* hash is the first 8 base32 characters of HMAC-SHA256(key, kind NUL value),
* so the same value is the same placeholder every time (docs/adr/0002). The
* namespace is not optional: the two of them are the whole difference between
* a placeholder a reply may put back and one it may not (docs/adr/0042).
*/
function format(kind, hash, namespace) {
	return `⟦${namespace}:${kind.toUpperCase()}_${hash.toLowerCase()}⟧`;
}
/** The kind `p`, a placeholder, names; `''` where it names none. */
function kindOf(p) {
	const m = BODY_ONE.exec(p);
	return m ? m[2].toUpperCase() : "";
}
/**
* Where `s` has a placeholder, left to right, none overlapping: the body the
* masker writes, or one a model wrote back with a bracket changed, dropped or
* spaced, or in another case. The span takes in the brackets and the spaces
* inside them, so a value put back replaces them too.
*
* A body with no namespace is no placeholder: `API_KEY_k3v9x2mq` is also a
* name and a word, and putting a value there is a guess. A guess that is
* wrong sends a value where it was not meant to go; a placeholder left as it
* is only fails to put one back.
*/
function bodies(s) {
	BODY.lastIndex = 0;
	const out = [];
	for (const m of s.matchAll(BODY)) {
		const a = m.index;
		const z = a + m[0].length;
		let start = a;
		let after = a;
		while (after > 0 && (s[after - 1] === " " || s[after - 1] === "	")) after--;
		if (after > 0 && s[after - 1] === "⟦") start = after - 1;
		else if (start > 0 && isWordChar(s[start - 1])) continue;
		let end = z;
		let before = z;
		while (before < s.length && (s[before] === " " || s[before] === "	")) before++;
		if (before < s.length && s[before] === "⟧") end = before + 1;
		else if (end < s.length && isWordChar(s[end])) continue;
		out.push({
			start,
			end,
			namespace: m[1].toUpperCase(),
			kind: m[2],
			hash: m[3]
		});
	}
	return out;
}
/** Whether `s` holds what reads as a placeholder: the brackets, or a namespace in any case. */
function hasPlaceholder(s) {
	if (s.includes("⟦")) return true;
	return ANY_NAMESPACE.test(s);
}
/**
* `⟦DSH_REDACTED:KIND:hash⟧`, the shape this decision weighed and turned down.
* A memory or a document written before the `_` form may quote one, and a model
* may write one from the same text: the masker must not read `KIND:` as a name
* and mask the hash again, which puts a placeholder inside a placeholder and
* loses what the text said (docs/adr/0037).
*
* Protection only: the gateway never writes one, never restores a value from
* it, and never counts it as a placeholder. The hash is exactly the eight
* base32 characters `bodies` reads, so wrapping a value between the brackets is
* no way past the rules.
*/
function stalePlaceholders(s) {
	if (!s.includes("DSH_REDACTED") && !s.includes("EGRESS_REDACTED")) return [];
	STALE.lastIndex = 0;
	const out = [];
	for (const m of s.matchAll(STALE)) out.push({
		start: m.index,
		end: m.index + m[0].length,
		kind: m[2].toUpperCase()
	});
	return out;
}
/**
* Whether `s` starts with a placeholder: a masked URL's host is one the
* placeholders cut short, so the part before the colon begins with the
* opening bracket or a namespace. A name that merely holds the namespace in
* passing does not start with one, and stays a host the gateway looks at
* (docs/adr/0037).
*/
function startsWithPlaceholder(s) {
	if (s.startsWith("⟦")) return true;
	const upper = s.toUpperCase();
	return upper.startsWith("DSH_REDACTED") || upper.startsWith("EGRESS_REDACTED");
}
/**
* How much of the end of `s` may be the start of a placeholder the next piece
* of a stream finishes: from a ⟦ or a namespace on, up to a body that is not
* whole yet, or a last word that starts the namespace (`d`, `ds`, `dsh_`).
*/
function tailLen(s) {
	const at = startOf(s);
	if (at >= 0) {
		const t = s.slice(at);
		if (t.length <= 52 && couldStart(t)) return t.length;
	}
	let i = s.length;
	while (i > 0 && isWordChar(s[i - 1])) i--;
	const w = s.slice(i);
	if (w !== "" && w.length < 12 && "DSH_REDACTED".startsWith(w.toUpperCase())) return w.length;
	return 0;
}
/** Where the last run that may open a placeholder starts, the bracket before its namespace included; -1 where none. */
function startOf(s) {
	let open = -1;
	let ns = -1;
	for (const m of s.matchAll(START)) if (s[m.index] === "⟦") open = m.index;
	else ns = m.index;
	if (ns < 0) return open;
	if (open >= 0 && open < ns && s.slice(open + 1, ns).trim() === "") return open;
	return ns;
}
/** Whether `t`, a tail of a text, may still become a placeholder with more characters after it. */
function couldStart(t) {
	let i = 0;
	if (t[i] === "⟦") i++;
	i = skip(t, i);
	for (let k = 0; k < 12; k++) {
		if (i >= t.length) return true;
		if (t[i].toUpperCase() !== "DSH_REDACTED"[k]) return false;
		i++;
	}
	i = skip(t, i);
	if (i >= t.length) return true;
	if (t[i] !== ":") return false;
	const from = skip(t, i + 1);
	i = from;
	while (i < t.length && isWordChar(t[i])) i++;
	if (t.slice(from, i).length > 33) return false;
	i = skip(t, i);
	if (i < t.length) return false;
	return true;
}
function skip(s, i) {
	while (i < s.length && (s[i] === " " || s[i] === "	")) i++;
	return i;
}
// src/gateway/redact/guard.ts
/**
* Whether a tool call's arguments send a value put back off this machine
* (design §13 R15, docs/adr/0014): the hosts they name that are not this
* machine's.
*/
/**
* A URL's host: after the scheme and any user:password@, up to a port, a
* path, a query or the end. The user part has no ? or #: in
* https://evil.example#@localhost/ the @ is in the fragment, and the host is
* evil.example.
*/
const URL_HOST = /\b([a-z][a-z0-9+.-]*):\/\/(?:[^\s/?#@"'\\<>]*@)?(\[[0-9a-f:.]+\]|[^\s/:?#"'\\<>]+)/gi;
/** scp's and git's user@host:path. */
const SCP_HOST = /(?:^|[\s"'=])[A-Za-z0-9._-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+):/g;
/** Schemes that name no other machine. */
const LOCAL_SCHEMES = /* @__PURE__ */ new Set([
	"file",
	"data",
	"about",
	"blob",
	"javascript",
	"mailto"
]);
/** An IPv4 loopback address written out in full: 127.0.0.1 is, 127.0.0.1.evil.example is a name of another machine. */
const LOOPBACK_V4 = /^127(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
/** Whether `host` is this machine: localhost and its subdomains, a loopback address in full, or the any-address. */
function isLocalHost(host) {
	const h = host.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
	return h === "" || h === "localhost" || h.endsWith(".localhost") || h === "::1" || h === "::" || h === "0.0.0.0" || LOOPBACK_V4.test(h);
}
/**
* The hosts a tool call may still name after a value is put back
* (config `allowHosts`), so a toolGuard hit on an office wiki or an intranet
* API does not turn into a failed call. The private IPv4 ranges are allowed by
* default; a user can replace this list with their own hosts or CIDRs.
*/
const DEFAULT_ALLOW_HOSTS = [
	"10.0.0.0/8",
	"172.16.0.0/12",
	"192.168.0.0/16"
];
/** A dotted IPv4 literal as an unsigned 32-bit number, or undefined. */
function ipv4Number(host) {
	const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
	if (m === null) return void 0;
	let n = 0;
	for (let i = 1; i <= 4; i++) {
		const part = m[i];
		if (part.length > 1 && part[0] === "0") return void 0;
		const v = Number(part);
		if (v > 255) return void 0;
		n = n * 256 + v >>> 0;
	}
	return n;
}
/** Whether `host` (an IPv4 literal) falls in an IPv4 CIDR such as 10.0.0.0/8. */
function cidrContains(cidr, host) {
	const slash = cidr.lastIndexOf("/");
	if (slash < 0) return false;
	const bits = Number(cidr.slice(slash + 1));
	const base = ipv4Number(cidr.slice(0, slash));
	const value = ipv4Number(host);
	if (base === void 0 || value === void 0 || !Number.isInteger(bits) || bits < 0 || bits > 32) return false;
	if (bits === 0) return true;
	const mask = 4294967295 << 32 - bits >>> 0;
	return (value & mask) >>> 0 === (base & mask) >>> 0;
}
/**
* Whether `host` is covered by `allowHosts`: an exact hostname, a `*.suffix`
* subdomain pattern, or an IPv4 CIDR. A trailing dot and a `:port` on a bare
* hostname entry do not matter; IPv6 literals are compared as written.
*/
function isAllowedHost(host, allowHosts) {
	if (allowHosts.length === 0) return false;
	const h = host.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
	for (const raw of allowHosts) {
		const entry = raw.trim().toLowerCase().replace(/\.$/, "");
		if (entry === "") continue;
		if (entry.includes("/")) {
			if (cidrContains(entry, h)) return true;
			continue;
		}
		if (entry.startsWith("*.")) {
			if (h.endsWith(entry.slice(1))) return true;
			continue;
		}
		let e = entry;
		if ((e.match(/:/g) ?? []).length === 1) {
			const [name, port] = e.split(":");
			if (name !== void 0 && port !== void 0 && /^\d+$/.test(port)) e = name;
		}
		if (h === e.replace(/^\[|\]$/g, "")) return true;
	}
	return false;
}
/**
* `text` with its JSON escapes read (\/ as /, \u002f as /): tool arguments
* are JSON text, and the tool gets https://evil.example from https:\/\/….
* An escape a stream cut in two reads whole once its pieces are joined.
*/
function unescapeJSON(text) {
	if (!text.includes("\\")) return text;
	return text.replace(/\\(?:u([0-9a-fA-F]{4})|(["\\/bfnrt]))/g, (_m, u, c) => {
		if (u !== void 0) return String.fromCharCode(parseInt(u, 16));
		switch (c) {
			case "b": return "\b";
			case "f": return "\f";
			case "n": return "\n";
			case "r": return "\r";
			case "t": return "	";
		}
		return c;
	});
}
/**
* The hosts `text` names that are not this machine's, in lower case, each
* once, in the order first named: as written, and with its JSON escapes read.
*/
function externalHosts(text, allowHosts = []) {
	const out = /* @__PURE__ */ new Set();
	hostsOf(text, out, allowHosts);
	const plain = unescapeJSON(text);
	if (plain !== text) hostsOf(plain, out, allowHosts);
	return [...out];
}
function hostsOf(text, out, allowHosts) {
	if (text.includes("://")) for (const m of text.matchAll(URL_HOST)) {
		const scheme = m[1].toLowerCase();
		const host = m[2].toLowerCase();
		if (LOCAL_SCHEMES.has(scheme) || isLocalHost(host) || startsWithPlaceholder(host) || isAllowedHost(host, allowHosts)) continue;
		out.add(host);
	}
	if (text.includes("@")) for (const m of text.matchAll(SCP_HOST)) {
		const host = m[1].toLowerCase();
		if (!isLocalHost(host) && !isAllowedHost(host, allowHosts)) out.add(host);
	}
}
// src/shared/categories.ts
/**
* The one set of detection categories the two halves of the plugin share.
*
* The composer's (glassbox) 13 categories were the full set; the gateway's two
* coarse switches (`secrets`, `personal`) are the same ground cut in half. With
* the settings merged there is one grid, and the gateway decides whether a
* finder runs by asking which category owns its kind, instead of reading the
* two old booleans. This module is the pure mapping both sides import.
*/
const PRIVACY_CATEGORIES = [
	"phone",
	"idcard",
	"bankcard",
	"crypto",
	"dictionary",
	"email",
	"network",
	"identity",
	"apikey",
	"secret",
	"pem",
	"dsn",
	"suspicious"
];
/** A default for each of the 13 categories, the value of `enabled` for every one. */
function categoriesWith(enabled) {
	const out = {};
	for (const c of PRIVACY_CATEGORIES) out[c] = enabled;
	return out;
}
/** Every category on: the unified default (was: gateway personal data off). */
const DEFAULT_CATEGORIES = categoriesWith(true);
/** Reads the `composer.categories` map: missing or non-boolean reads as the default (on). */
function readCategories(raw) {
	const out = { ...DEFAULT_CATEGORIES };
	if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return out;
	for (const c of PRIVACY_CATEGORIES) {
		const v = raw[c];
		if (typeof v === "boolean") out[c] = v;
	}
	return out;
}
/** Categories that used to sit behind the gateway's `secrets` switch. */
const SECRET_CATEGORIES = [
	"secret",
	"apikey",
	"pem",
	"crypto",
	"network",
	"dsn",
	"suspicious"
];
/** Categories that used to sit behind the gateway's `personal` switch. */
const PERSONAL_CATEGORIES = [
	"phone",
	"idcard",
	"bankcard",
	"email",
	"identity"
];
const SECRET_SIDE = new Set(SECRET_CATEGORIES);
const PERSONAL_SIDE = new Set(PERSONAL_CATEGORIES);
/** The old two switches read as the 13 categories (kept for callers that have not moved to the grid). */
function categoriesFromSwitches(secrets, personal) {
	const out = categoriesWith(false);
	for (const c of PRIVACY_CATEGORIES) out[c] = SECRET_SIDE.has(c) ? secrets : PERSONAL_SIDE.has(c) ? personal : true;
	return out;
}
/** Whether a side of the old two-switch split has at least one category on (for readouts that still speak of it). */
function sideEnabled(categories, side) {
	return (side === "secrets" ? SECRET_CATEGORIES : PERSONAL_CATEGORIES).some((c) => categories[c] === true);
}
/** The categories an egress body runs with: the grid, with personal data gated by its own switch (docs/adr/0042). */
function egressCategories(categories, egressPersonal) {
	const out = { ...categories };
	for (const c of PERSONAL_CATEGORIES) out[c] = categories[c] === true && egressPersonal;
	return out;
}
/** The grid a masker option asks for: its categories when given, else its two old switches. */
function maskCategories(options) {
	if (options.categories !== void 0) return readCategories(options.categories);
	return categoriesFromSwitches(options.secrets === true, options.personal === true);
}
/**
* Which shared category owns a gateway mask kind. The gateway's own kinds are
* its two old switches split along the same lines; the glassbox-only finder's
* kinds map to the category that produced them.
*/
const KIND_CATEGORY = {
	SECRET: "secret",
	API_KEY: "apikey",
	TOKEN: "secret",
	PRIVATE_KEY: "pem",
	COOKIE: "secret",
	EMAIL: "email",
	PHONE: "phone",
	ID_CARD: "idcard",
	BANK_CARD: "bankcard",
	TERM: "dictionary",
	IDENTITY: "identity",
	CRYPTO: "crypto",
	NETWORK: "network",
	DSN: "dsn",
	SUSPICIOUS: "suspicious"
};
/** The category that owns `kind`; an unknown kind stays with the secret category, as before. */
function kindCategory(kind) {
	return KIND_CATEGORY[kind.toUpperCase()] ?? "secret";
}
// src/gateway/config.ts
/** excludeProviders' description. */
const EXCLUDE_PROVIDERS_DESCRIPTION = "不脱敏的 provider / Providers whose requests are not masked";
/** showPanel's description: the client half also knows this plugin's settings by it (src/client/panelConfig.ts DESCRIPTION_MARK). */
const SHOW_PANEL_DESCRIPTION = "在会话顶部显示「隐私保护」标签页 / Show the Privacy tab at the top of the session";
/** composer's description: the pre-send (glassbox) settings that share this one plugin row. */
const COMPOSER_DESCRIPTION = "发送前脱敏设置 / Composer-side (pre-send) settings";
/** A field's value now, whether it came as a value or as a live reference. */
function live(v) {
	if (typeof v === "object" && v !== null && !Array.isArray(v) && typeof v.get === "function") return bestEffort("a live configuration value", () => v.get(), void 0);
	return v;
}
/**
* Whether this run keeps the bodies the vendor view shows (docs/adr/0016).
*
* The setting alone is not the answer: only the dispatcher half ever sees the
* final body, so under `llm/stream` there is nothing to keep (docs/adr/0040).
* The pair was written out at five call sites, which is four chances to check
* half of it.
*/
function viewsEnabled(config) {
	return config.vendorView && config.intercept === "dispatcher";
}
/** A boolean field's value now, whether it came as a value or as a live reference. */
function liveBool(v, fallback) {
	const now = live(v);
	return typeof now === "boolean" ? now : fallback;
}
/** A string list field's entries now, trimmed, the empty ones dropped. */
function liveStrings(v) {
	return strings(live(v));
}
/**
* schemastery is an optional peer: the host ships it and builds every plugin's
* settings form with it. Declaring it a dependency instead makes pnpm install a
* second copy beside the host's (the range cannot admit the host's pre-release),
* and every profile install that changes the dependency set rewrites that copy:
* a host that imports the plugin inside the window keeps the failure for the
* rest of the process. Sharing the host's copy is also what its settings service
* reads back. A host that does not offer it loses only the settings form:
* `Config` is then undefined, and the gateway runs on `defaults` and
* cordis.patch.yml — a static import would fail this whole entry instead.
*/
const schemaFactory = (() => {
	try {
		const loaded = createRequire(import.meta.url)("@deepseek-ai/schemastery");
		const factory = loaded?.default ?? loaded;
		return typeof factory?.object === "function" ? factory : void 0;
	} catch {
		return;
	}
})();
/** The configuration form; each field here also needs a `cfg.f.<key>` in both locales (test/fields.test.ts). */
function settingsSchema(Schema) {
	return Schema.object({
		enabled: Schema.boolean().default(true).volatile(),
		intercept: Schema.union(["stream", "dispatcher"]).default("dispatcher").volatile().description("工作模式，配置页的「拦截层」。两层使用相同的脱敏规则，但场景范围不同：dispatcher（默认）处理经过全局 undici dispatcher 的 JSON 模型请求，在最终请求体上脱敏；llm/stream 处理经过 DSH llm/stream 的模型调用，在 adapter 序列化前对支持的结构化文本字段脱敏。两层的功能差异与当前 DSH 的 waterfall 限制见 docs/adr/0040 / Working mode, the page’s “Layer”. Both layers use the same masking rules but cover different scenarios: dispatcher (default) masks JSON model requests through the global undici dispatcher at the final request body; llm/stream masks supported structured text fields in DSH llm/stream calls before adapter serialization. See docs/adr/0040 for functional differences and the current DSH waterfall limitation."),
		words: Schema.array(Schema.string()).default([]).volatile(),
		actions: Schema.dict(Schema.union([
			"mask",
			"warn",
			"block"
		])).default({}),
		toolGuard: Schema.union([
			"off",
			"warn",
			"block"
		]).default("off").volatile(),
		allowHosts: Schema.array(Schema.string()).default([...DEFAULT_ALLOW_HOSTS]),
		shape: Schema.boolean().default(false).volatile(),
		restoreLog: Schema.boolean().default(false).volatile(),
		maskKeys: Schema.boolean().default(true).volatile(),
		egressHosts: Schema.array(Schema.string()).default([]).volatile(),
		egressPersonal: Schema.boolean().default(true).volatile(),
		egressNonJson: Schema.union(["block", "pass"]).default("block").volatile(),
		egressMaxBytes: Schema.number().step(1).min(1024).default(8388608),
		images: Schema.union(["allow", "block"]).default("allow").volatile(),
		cookieNames: Schema.array(Schema.string()).default([]),
		cookieKeep: Schema.array(Schema.string()).default([
			"lang",
			"locale",
			"theme",
			"tz"
		]),
		protectEnvBlock: Schema.boolean().default(true),
		protectTools: Schema.boolean().default(true),
		excludeHosts: Schema.array(Schema.string()).default([]),
		excludeProviders: Schema.array(Schema.string()).default([]).volatile().description(EXCLUDE_PROVIDERS_DESCRIPTION),
		maxValues: Schema.number().step(1).min(100).default(5e3),
		record: Schema.boolean().default(true).volatile(),
		keepDays: Schema.number().step(1).min(1).default(30).volatile(),
		keepMegabytes: Schema.number().step(1).min(1).default(100),
		keepRecords: Schema.number().step(1).min(10).default(500),
		vendorView: Schema.boolean().default(false).volatile(),
		recordContext: Schema.boolean().default(true).volatile(),
		showPanel: Schema.boolean().default(false).volatile().description(SHOW_PANEL_DESCRIPTION),
		composer: Schema.object({
			enabled: Schema.boolean().default(true),
			categories: Schema.object({
				phone: Schema.boolean().default(true),
				idcard: Schema.boolean().default(true),
				bankcard: Schema.boolean().default(true),
				crypto: Schema.boolean().default(true),
				dictionary: Schema.boolean().default(true),
				email: Schema.boolean().default(true),
				network: Schema.boolean().default(true),
				identity: Schema.boolean().default(true),
				apikey: Schema.boolean().default(true),
				secret: Schema.boolean().default(true),
				pem: Schema.boolean().default(true),
				dsn: Schema.boolean().default(true),
				suspicious: Schema.boolean().default(true)
			}),
			style: Schema.union(["placeholder", "mask"]).default("placeholder"),
			numberPlaceholders: Schema.boolean().default(true),
			highEntropy: Schema.union([
				"off",
				"hint",
				"check"
			]).default("hint"),
			records: Schema.union([
				"persist",
				"session",
				"off"
			]).default("persist"),
			hostObserve: Schema.boolean().default(true),
			dictionary: Schema.array(Schema.object({
				value: Schema.string().required(),
				category: Schema.union([
					"phone",
					"idcard",
					"bankcard",
					"crypto",
					"dictionary",
					"email",
					"network",
					"identity",
					"apikey",
					"secret",
					"pem",
					"dsn",
					"suspicious"
				]).default("dictionary"),
				note: Schema.string(),
				replacement: Schema.union([
					"placeholder",
					"mask",
					"custom"
				]),
				replacementText: Schema.string()
			})).default([])
		}).volatile().description(COMPOSER_DESCRIPTION)
	});
}
/** What the configuration page edits; absent on a host that does not resolve schemastery. */
const Config = schemaFactory === void 0 ? void 0 : settingsSchema(schemaFactory);
/** The volatile fields the gateway rebuilds its rules and stores from; intercept is in it so a mode edit reaches `current()` at once (showPanel and excludeProviders are read where they are used). */
const LIVE_FIELDS = [
	"enabled",
	"intercept",
	"words",
	"categories",
	"toolGuard",
	"shape",
	"restoreLog",
	"maskKeys",
	"egressHosts",
	"egressPersonal",
	"egressNonJson",
	"images",
	"record",
	"keepDays",
	"vendorView",
	"recordContext"
];
/** A string that changes when one of LIVE_FIELDS does. */
function liveMark(cfg) {
	return JSON.stringify(LIVE_FIELDS.map((k) => cfg[k]));
}
const defaults = {
	enabled: true,
	intercept: "dispatcher",
	words: [],
	categories: { ...DEFAULT_CATEGORIES },
	secrets: true,
	personal: true,
	actions: {},
	toolGuard: "off",
	allowHosts: [...DEFAULT_ALLOW_HOSTS],
	shape: false,
	restoreLog: false,
	maskKeys: true,
	egressHosts: [],
	egressPersonal: true,
	egressNonJson: "block",
	egressMaxBytes: 8388608,
	images: "allow",
	cookieNames: [],
	cookieKeep: [
		"lang",
		"locale",
		"theme",
		"tz"
	],
	protectEnvBlock: true,
	protectTools: true,
	excludeHosts: [],
	excludeProviders: [],
	maxValues: 5e3,
	record: true,
	keepDays: 30,
	keepMegabytes: 100,
	keepRecords: 500,
	vendorView: false,
	recordContext: true,
	showPanel: false
};
function int(v, min, fallback) {
	return typeof v === "number" && Number.isFinite(v) && v >= min ? Math.floor(v) : fallback;
}
function strings(v, fallback = []) {
	if (!Array.isArray(v)) return fallback;
	return v.filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
}
/** The actions by kind, the kind in upper case; anything but warn and block is the default, mask. */
function actions(v) {
	const out = {};
	if (typeof v !== "object" || v === null || Array.isArray(v)) return out;
	for (const [k, a] of Object.entries(v)) {
		const kind = k.trim().toUpperCase();
		if (kind !== "" && (a === "warn" || a === "block")) out[kind] = a;
	}
	return out;
}
function bool(v, fallback) {
	return typeof v === "boolean" ? v : fallback;
}
/** The config as the plugin runs it: every field present, each one checked (the schema has no callbacks to do it). */
function resolveConfig(config = {}) {
	const c = {};
	for (const [k, v] of Object.entries(config)) c[k] = live(v);
	const composer = c.composer !== null && typeof c.composer === "object" && !Array.isArray(c.composer) ? c.composer : {};
	const dictionaryWords = sanitizeDictionary(composer.dictionary).map((entry) => entry.value);
	const categories = c.secrets !== void 0 || c.personal !== void 0 ? categoriesFromSwitches(bool(c.secrets, true), bool(c.personal, false)) : readCategories(composer.categories);
	return {
		enabled: bool(c.enabled, defaults.enabled),
		intercept: c.intercept === "stream" ? "stream" : c.intercept === "dispatcher" ? "dispatcher" : defaults.intercept,
		words: [.../* @__PURE__ */ new Set([...strings(c.words), ...dictionaryWords])],
		categories,
		secrets: sideEnabled(categories, "secrets"),
		personal: sideEnabled(categories, "personal"),
		actions: actions(c.actions),
		toolGuard: c.toolGuard === "warn" || c.toolGuard === "block" ? c.toolGuard : "off",
		allowHosts: strings(c.allowHosts, defaults.allowHosts),
		shape: bool(c.shape, defaults.shape),
		restoreLog: bool(c.restoreLog, defaults.restoreLog),
		maskKeys: bool(c.maskKeys, defaults.maskKeys),
		egressHosts: [...new Set(strings(c.egressHosts).flatMap(splitEgressHosts).map(normalizeEgressHost).filter((h) => h !== ""))],
		egressPersonal: bool(c.egressPersonal, defaults.egressPersonal),
		egressNonJson: c.egressNonJson === "pass" ? "pass" : "block",
		egressMaxBytes: Math.max(1024, int(c.egressMaxBytes, 1024, defaults.egressMaxBytes)),
		images: c.images === "block" ? "block" : "allow",
		cookieNames: strings(c.cookieNames),
		cookieKeep: strings(c.cookieKeep, defaults.cookieKeep),
		protectEnvBlock: bool(c.protectEnvBlock, defaults.protectEnvBlock),
		protectTools: bool(c.protectTools, defaults.protectTools),
		excludeHosts: [...new Set(strings(c.excludeHosts).map(normalizeEgressHost).filter((h) => h !== ""))],
		excludeProviders: strings(c.excludeProviders),
		maxValues: int(c.maxValues, 100, defaults.maxValues),
		record: bool(c.record, defaults.record),
		keepDays: int(c.keepDays, 1, defaults.keepDays),
		keepMegabytes: int(c.keepMegabytes, 1, defaults.keepMegabytes),
		keepRecords: int(c.keepRecords, 10, defaults.keepRecords),
		vendorView: bool(c.vendorView, defaults.vendorView),
		recordContext: bool(c.recordContext, defaults.recordContext),
		showPanel: bool(c.showPanel, defaults.showPanel)
	};
}
// src/gateway/errors.ts
/**
* What a request fails with when this gateway keeps it here (docs/adr/0005),
* and the code an egress request that would not be sent fails with
* (docs/adr/0042).
*/
/** The error a request fails with when masking throws: it is not sent (docs/adr/0005). */
var PrivacyGatewayError = class extends Error {
	/** DSH_PRIVACY_GATEWAY_FAIL_CLOSED when masking failed, DSH_PRIVACY_GATEWAY_BLOCKED when a block action stopped the request. */
	code;
	constructor(message, options, code = "DSH_PRIVACY_GATEWAY_FAIL_CLOSED") {
		super(`dsh-glassgate: ${message}`, options);
		this.code = code;
		this.name = "PrivacyGatewayError";
	}
};
/** The code an egress request this gateway would not send fails with (docs/adr/0042). */
const EGRESS_CODE = "DSH_PRIVACY_GATEWAY_EGRESS";
// src/gateway/transport/request.ts
/**
* A body larger than the caller allowed: a one-way request to a store is not
* buffered past its budget, so the request fails instead of filling memory
* (docs/adr/0042). The message names the budget only, never the body.
*/
var BodyTooLarge = class extends Error {
	limit;
	constructor(limit) {
		super(`request body is past the ${limit}-byte limit`);
		this.name = "BodyTooLarge";
		this.limit = limit;
	}
};
/** A stable controller from buffering through the last decoded response byte. */
var RequestController = class {
	target;
	#aborted = false;
	#paused = false;
	#reason = null;
	#context = null;
	onAbort;
	onResume;
	get aborted() {
		return this.#aborted || this.target?.aborted === true;
	}
	get paused() {
		return this.#paused;
	}
	get reason() {
		return this.#reason ?? this.target?.reason ?? null;
	}
	get rawHeaders() {
		return this.target?.rawHeaders;
	}
	get rawTrailers() {
		return this.target?.rawTrailers;
	}
	/** The latest wire context, including an exact null or primitive value. */
	get context() {
		return this.#context;
	}
	attach(target, context) {
		this.target = target;
		this.#context = context;
		if (this.aborted) target.abort(this.reason);
		else if (this.paused) target.pause();
	}
	abort(err) {
		if (this.aborted) return;
		this.#aborted = true;
		this.#reason = err;
		try {
			this.target?.abort(err);
		} finally {
			this.onAbort?.(err);
		}
	}
	pause() {
		this.#paused = true;
		this.target?.pause();
	}
	resume() {
		if (this.aborted) return;
		this.#paused = false;
		if (this.onResume) this.onResume();
		else this.target?.resume();
	}
};
function bytes(value) {
	if (typeof value === "string") return Buffer.from(value, "utf8");
	if (value instanceof ArrayBuffer) return Buffer.from(value);
	if (ArrayBuffer.isView(value)) return Buffer.from(value.buffer, value.byteOffset, value.byteLength);
}
/** How many bytes `value` will take as a body, where that is known without reading it. */
function knownSize(value) {
	if (typeof value === "string") return Buffer.byteLength(value, "utf8");
	if (value instanceof ArrayBuffer) return value.byteLength;
	if (ArrayBuffer.isView(value)) return value.byteLength;
	if (value instanceof Blob) return value.size;
}
/** Owns cancellation while the entire body is collected, before any wire dispatch. */
var BufferedRequest = class {
	controller = new RequestController();
	handler;
	#done = false;
	#iterator;
	#body;
	#abort = new AbortController();
	#onError;
	#context = {};
	constructor(handler, body) {
		this.#body = body;
		this.#onError = (err) => handler.onResponseError?.(this.controller, err);
		this.controller.onAbort = (err) => {
			this.#abort.abort(err);
			this.#closeBody();
			this.fail(err);
		};
		this.handler = new Proxy(handler, { get: (target, key) => {
			if (key === "onResponseError") return (_c, err) => this.fail(err);
			if (key === "onResponseEnd") return (c, trailers) => {
				if (this.#done) return;
				this.#done = true;
				target.onResponseEnd?.(c, trailers);
			};
			const value = Reflect.get(target, key);
			return typeof value === "function" ? (...args) => {
				if (!this.#done) return value.apply(target, args);
			} : value;
		} });
		try {
			handler.onRequestStart?.(this.controller, this.#context);
		} catch (err) {
			this.controller.abort(err instanceof Error ? err : /* @__PURE__ */ new Error("request start failed"));
		}
	}
	/** Suppresses a second start and bridges all subsequent wire callbacks to the stable controller. */
	bridge(handler) {
		return new Proxy(handler, { get: (target, key) => {
			if (key === "onRequestStart") return (c, context) => {
				if (typeof context === "object" && context !== null) for (const key of Reflect.ownKeys(context)) {
					const descriptor = Object.getOwnPropertyDescriptor(context, key);
					if (descriptor) Object.defineProperty(this.#context, key, {
						...descriptor,
						configurable: true
					});
				}
				this.controller.attach(c, context);
			};
			const value = Reflect.get(target, key);
			if (typeof value !== "function") return value;
			if ([
				"onResponseStart",
				"onResponseData",
				"onResponseEnd",
				"onResponseError",
				"onRequestUpgrade"
			].includes(String(key))) return (_c, ...args) => value.call(target, this.controller, ...args);
			return value.bind(target);
		} });
	}
	fail(err) {
		if (this.#done) return;
		this.#done = true;
		try {
			this.#onError(err);
		} catch {}
	}
	/** Remove each cancellation listener once its read settles, rather than retaining one per chunk. */
	#wait(pending) {
		const signal = this.#abort.signal;
		if (signal.aborted) return Promise.reject(signal.reason);
		return new Promise((resolve, reject) => {
			const abort = () => reject(signal.reason);
			signal.addEventListener("abort", abort, { once: true });
			Promise.resolve(pending).then((value) => {
				signal.removeEventListener("abort", abort);
				resolve(value);
			}, (err) => {
				signal.removeEventListener("abort", abort);
				reject(err);
			});
		});
	}
	/**
	* The whole body, or `BodyTooLarge` once more than `maxBytes` arrived: the
	* producer is released and the caller decides what an oversized body does.
	* Without a budget this reads the body as it always has.
	*/
	async read(maxBytes = Number.MAX_SAFE_INTEGER) {
		if (this.controller.aborted) throw this.controller.reason;
		const known = knownSize(this.#body);
		if (known !== void 0 && known > maxBytes) {
			this.#body = void 0;
			throw new BodyTooLarge(maxBytes);
		}
		const direct = bytes(this.#body);
		if (direct !== void 0) {
			this.#body = void 0;
			if (direct.length > maxBytes) throw new BodyTooLarge(maxBytes);
			return direct;
		}
		if (this.#body instanceof Blob) {
			const pending = this.#body.arrayBuffer();
			this.#body = void 0;
			const buffer = Buffer.from(await this.#wait(pending));
			if (buffer.length > maxBytes) throw new BodyTooLarge(maxBytes);
			return buffer;
		}
		const source = this.#body;
		this.#iterator = source[Symbol.asyncIterator]?.() ?? source[Symbol.iterator]?.();
		if (!this.#iterator) throw new TypeError("unsupported request body");
		const chunks = [];
		let total = 0;
		try {
			for (;;) {
				if (this.controller.aborted) throw this.controller.reason;
				const part = await this.#wait(this.#iterator.next());
				if (part.done) break;
				const chunk = bytes(part.value);
				if (chunk === void 0) throw new TypeError(`unsupported request body chunk: ${typeof part.value}`);
				total += chunk.length;
				chunks.push(chunk);
				if (total > maxBytes) throw new BodyTooLarge(maxBytes);
			}
			return Buffer.concat(chunks);
		} catch (err) {
			this.#closeBody();
			throw err;
		} finally {
			this.#iterator = void 0;
			this.#body = void 0;
		}
	}
	#closeBody() {
		if (this.#body instanceof Readable) {
			this.#body.on("error", () => {});
			this.#body.destroy();
		}
		const iterator = this.#iterator;
		this.#iterator = void 0;
		try {
			Promise.resolve(iterator?.return?.()).catch(() => {});
		} catch {}
	}
};
// src/gateway/transport/coding.ts
/** The content codings a body was encoded with, in the order they were applied; identity left out (docs/adr/0025). */
function codingsOf(value) {
	if (value === void 0) return [];
	return value.split(",").map((c) => c.trim().toLowerCase()).filter((c) => c !== "" && c !== "identity");
}
/** A coding the gateway cannot take off a body: the request it is on is not sent. */
var UnknownCoding = class extends Error {
	constructor(coding) {
		super(`unsupported content-encoding ${coding.replace(/[^\w.+-]/g, "?").slice(0, 32)}`);
		this.name = "UnknownCoding";
	}
};
/** Whether `err` came from taking a coding off a body, rather than from the caller's own stream. */
function isCodingFailure(err) {
	if (err instanceof UnknownCoding) return true;
	const code = typeof err === "object" && err !== null ? err.code : void 0;
	return typeof code === "string" && code.startsWith("Z_");
}
/** Takes one coding off `body`; throws when the coding is unknown or the body is not in it. */
function decodeOnce(body, coding, maxBytes = Number.MAX_SAFE_INTEGER) {
	/** A decompressor told to stop at `maxBytes` reports the same overflow this way; make it ours. */
	const overflow = (err) => err instanceof BodyTooLarge || typeof err === "object" && err !== null && err.code === "ERR_BUFFER_TOO_LARGE";
	const capped = (out) => {
		if (out.length > maxBytes) throw new BodyTooLarge(maxBytes);
		return out;
	};
	const options = Number.isFinite(maxBytes) ? { maxOutputLength: maxBytes } : void 0;
	const run = (fn) => {
		try {
			return capped(fn());
		} catch (err) {
			if (overflow(err)) throw new BodyTooLarge(maxBytes);
			throw err;
		}
	};
	switch (coding) {
		case "gzip":
		case "x-gzip": return run(() => zlib.gunzipSync(body, options));
		case "deflate": try {
			return run(() => zlib.inflateSync(body, options));
		} catch (err) {
			if (err instanceof BodyTooLarge) throw err;
			return run(() => zlib.inflateRawSync(body, options));
		}
		case "br": return run(() => zlib.brotliDecompressSync(body, options));
		case "zstd": {
			const z = zlib;
			if (typeof z.zstdDecompressSync !== "function") throw new UnknownCoding(coding);
			return run(() => z.zstdDecompressSync(body, options));
		}
		default: throw new UnknownCoding(coding);
	}
}
/** `body` with every coding in `codings` taken off, the last applied first, and no step past `maxBytes`. */
function decodeBody(body, codings, maxBytes = Number.MAX_SAFE_INTEGER) {
	let out = body;
	for (let i = codings.length - 1; i >= 0; i--) out = decodeOnce(out, codings[i], maxBytes);
	return out;
}
// src/gateway/providers.ts
const current = new AsyncLocalStorage();
/**
* The excluded provider whose stream the caller runs in, if any. A context
* that is a model call names none: an empty or absent provider is never a
* bypass.
*/
function bypassedProvider() {
	const store = current.getStore();
	return store?.kind === "excluded" && store.provider !== "" ? store.provider : void 0;
}
/** The session the request being started belongs to, when it is one the host named (docs/adr/0020). */
function currentSession() {
	return current.getStore()?.session;
}
/**
* Whether the current async context is a model call (docs/adr/0032). An
* upgrade inside one is the provider's transport and is refused; one a plugin
* opens outside any call is its own connection and was let through. It answers
* "is this call", not "is masking on": a call an explicit bypass lets by is
* still one, and the dispatcher asks the bypass first.
*/
function inModelCall() {
	return current.getStore()?.kind === "masked";
}
/** `open`'s stream, with each step it takes (the request it starts, every chunk it reads) run in the context of `provider`. */
function bypassing(provider, open, session) {
	return within((f) => current.run({
		kind: "excluded",
		provider,
		...session ? { session } : {}
	}, f), open);
}
/**
* `open`'s stream as a model call: it leaves any excluded provider's context
* (a nested call to a provider that is masked is masked) and marks the stream
* as a call, so the gateway can refuse an upgrade the call opens
* (docs/adr/0032) and still name the session in its records.
*/
function asModelCall(open, session) {
	return within((f) => current.run({
		kind: "masked",
		...session ? { session } : {}
	}, f), open);
}
/**
* What the `llm/stream` listener hands on for a call to `provider`: the stream
* carries the provider (so an excluded one goes unmasked) and the session (so
* its records say where the call came from).
*/
function routeStream(provider, excluded, next, sessionId) {
	const session = typeof sessionId === "string" && sessionId !== "" ? sessionId : void 0;
	if (isExcluded(provider, excluded)) return bypassing(provider, next, session);
	return asModelCall(next, session);
}
function within(run, open) {
	return { [Symbol.asyncIterator]() {
		const it = run(() => open()[Symbol.asyncIterator]());
		return {
			next: (...args) => run(() => it.next(...args)),
			return: (value) => run(() => it.return ? it.return(value) : Promise.resolve({
				done: true,
				value
			})),
			throw: (err) => run(() => it.throw ? it.throw(err) : Promise.reject(err))
		};
	} };
}
/**
* The one place that decides whether an excluded provider is reported now: both
* halves ask the same announcer, so a provider is named once for the process
* even when the request passes one half's listener and the other half's
* dispatcher (docs/adr/0018). A set of the last 32 keeps it from growing.
*/
function excludedAnnouncer() {
	const said = /* @__PURE__ */ new Set();
	return (provider) => {
		const id = provider.toLowerCase();
		if (said.has(id)) return false;
		if (said.size >= 32) said.clear();
		said.add(id);
		return true;
	};
}
/** Whether `provider` (an id such as deepseek) is one of `excluded`: by id, in any case. */
function isExcluded(provider, excluded) {
	if (typeof provider !== "string" || provider === "" || excluded.length === 0) return false;
	const p = provider.toLowerCase();
	return excluded.some((e) => e.toLowerCase() === p);
}
/** Which half owns the model path, or that nothing does. */
function maskingOwner(sources) {
	return () => {
		const { enabled, intercept } = sources.now();
		return enabled ? intercept : "off";
	};
}
/**
* The dispatcher's `skip`: true only for a request one of the explicit
* bypasses names, masking turned off, a stream of an excluded provider
* (docs/adr/0018), or a session with masking off. An empty or absent provider
* or session is never one of them.
*/
function makeSkip(sources) {
	return () => sources.owner() !== "dispatcher" || bypassedProvider() !== void 0 || sources.sessionOff(currentSession());
}
// src/gateway/transport/wire.ts
/** Every header of `headers`, in any of the forms undici takes (a record, flat pairs, an array of pairs, an iterable), as [name, value] entries. */
function headerEntries(headers) {
	if (!headers) return [];
	if (Array.isArray(headers)) {
		if (headers.length > 0 && Array.isArray(headers[0])) return headers.map(([k, v]) => [String(k), v]);
		const out = [];
		for (let i = 0; i + 1 < headers.length; i += 2) out.push([String(headers[i]), headers[i + 1]]);
		return out;
	}
	if (typeof headers[Symbol.iterator] === "function") return [...headers].map(([k, v]) => [String(k), v]);
	return Object.entries(headers);
}
/** The value of header `name` in any of the forms undici takes, or undefined. */
function headerValue(headers, name) {
	const want = name.toLowerCase();
	for (const [k, v] of headerEntries(headers)) if (k.toLowerCase() === want && v != null) return Array.isArray(v) ? v.join(", ") : String(v);
}
/**
* `headers` with each header named (in lower case) in `set` given its value
* there, or taken out where that is null. A header in `set` the request lacks
* is added only when `add` names it. Nothing to change gives `headers` back
* as it was; a change gives flat [name, value, …] pairs, the one list form
* every undici version reads the same way.
*/
function editHeaders(headers, set, add = []) {
	const entries = headerEntries(headers);
	const has = (k) => Object.hasOwn(set, k);
	const present = new Set(entries.map(([k]) => k.toLowerCase()).filter(has));
	const added = add.filter((k) => has(k) && set[k] != null && !present.has(k));
	if (present.size === 0 && added.length === 0) return headers;
	const out = [];
	const done = /* @__PURE__ */ new Set();
	for (const [k, v] of entries) {
		const low = k.toLowerCase();
		if (has(low)) {
			const value = set[low];
			if (value == null || done.has(low)) continue;
			done.add(low);
			out.push(k, value);
		} else if (v != null) out.push(k, Array.isArray(v) ? v.map(String) : String(v));
	}
	for (const k of added) out.push(k, set[k]);
	return out;
}
/**
* Fails one request the way a dispatch handler expects: through its error
* callback, and never by throwing at the caller of `dispatch`.
*/
function failRequest(handler, err) {
	const controller = {
		aborted: false,
		paused: false,
		reason: null,
		abort() {},
		pause() {},
		resume() {}
	};
	try {
		handler.onResponseError?.(controller, err);
	} catch {}
}
// src/gateway/transport/target.ts
/** The host a request names, read the one way the egress configuration reads one (docs/adr/0042). */
function targetHost(opts) {
	try {
		return canonicalHost(new URL(opts.path, opts.origin).host);
	} catch {
		return;
	}
}
/** The host a CONNECT tunnel asks for, which lives in `path` rather than in the origin (the proxy). */
function connectTarget(opts) {
	if (String(opts.method).toUpperCase() !== "CONNECT") return void 0;
	return canonicalHost(String(opts.path ?? ""));
}
/** Headers a session id may come in (oc2dsh sends x-opencode-session). */
const SESSION_HEADERS = [
	"x-opencode-session",
	"x-session-id",
	"session_id"
];
/** What a record keeps about the request it names: its host, its path and the session it belongs to. */
function requestInfo(opts) {
	const t = targetHost(opts);
	let session;
	for (const name of SESSION_HEADERS) {
		session = headerValue(opts.headers, name);
		if (session) break;
	}
	session ||= currentSession();
	let path = String(opts.path ?? "");
	try {
		path = new URL(path, "http://x").pathname;
	} catch {}
	return {
		host: t?.host ?? "",
		path,
		...session ? { session: session.slice(0, 128) } : {}
	};
}
/** An upgrade (a WebSocket's handshake, undici's `upgrade()`) or a CONNECT tunnel: after it, the bytes go past the dispatcher. */
function isTunnel(opts) {
	return Boolean(opts.upgrade) || String(opts.method).toUpperCase() === "CONNECT";
}
// src/gateway/egress/intercept.ts
var EgressInterceptor = class {
	#ctx;
	/** Egress hosts a body that is not JSON was let through to: each said once. */
	#warned = /* @__PURE__ */ new Set();
	constructor(ctx) {
		this.#ctx = ctx;
	}
	/** The egress host `opts` leaves for, when the one-way path covers it and is on. */
	target(opts) {
		const rules = this.#ctx.options?.snapshot();
		if (rules === void 0 || !rules.active) return void 0;
		const hosts = rules.hosts;
		if (hosts.length === 0) return void 0;
		const target = connectTarget(opts) ?? targetHost(opts);
		if (target === void 0) return void 0;
		return hosts.includes(target.host) || hosts.includes(target.hostname) ? {
			host: target.host,
			rules
		} : void 0;
	}
	/**
	* Whether `opts` carries a body an egress host would receive. The method is
	* not consulted: a client that sends a body with `GET` still sends its
	* content to the store, and a body that is not there carries nothing out.
	*/
	carries(opts) {
		return opts.body != null;
	}
	/**
	* Reads, masks and sends one egress request. The body is buffered only up to
	* the configured size, and the reply is passed on as it comes: nothing here
	* is ever restored, because what went out is a marker the restorer does not
	* know. Whatever fails before dispatch fails the request instead, and no
	* error or log line quotes the body. The outcome comes back for the outbound
	* list, which must not report a body this path refused as one it masked
	* (docs/adr/0043).
	*/
	async intercept(opts, handler, hit) {
		const { host, rules } = hit;
		const limit = Math.max(1, Math.floor(rules.maxBytes));
		const buffered = new BufferedRequest(handler, opts.body);
		handler = buffered.handler;
		const codings = codingsOf(headerValue(opts.headers, "content-encoding"));
		let raw;
		let plain;
		try {
			raw = await buffered.read(limit);
			if (buffered.controller.aborted) return "refused";
			plain = codings.length > 0 ? decodeBody(raw, codings, limit) : raw;
		} catch (err) {
			if (err instanceof BodyTooLarge) this.#reject(handler, host, `past the ${limit}-byte limit`);
			else if (isCodingFailure(err)) this.#reject(handler, host, "in a content-coding this gateway cannot read");
			else if (err instanceof TypeError) this.#reject(handler, host, "in a body this gateway cannot read");
			else failRequest(handler, err instanceof Error ? err : new Error(String(err)));
			return "refused";
		}
		if (plain.length === 0) return this.#send(opts, buffered, handler, raw, false, "passed");
		let text;
		try {
			text = utf8$2.decode(plain);
		} catch {
			return this.#unreadable(opts, buffered, host, "not UTF-8", raw, rules);
		}
		const mask = this.#ctx.engine.maskEgress;
		if (mask === void 0) {
			this.#ctx.logger?.warn(`dsh-glassgate: egress masking is unavailable to ${host}, request not sent`);
			failRequest(buffered.handler, new PrivacyGatewayError("egress masking is unavailable, request not sent", void 0, EGRESS_CODE));
			return "refused";
		}
		let result;
		try {
			result = mask.call(this.#ctx.engine, text, {
				...requestInfo(opts),
				layer: "dispatcher"
			});
		} catch (err) {
			this.#ctx.logger?.warn(`dsh-glassgate: egress masking failed (${errorName(err)}), request not sent`);
			failRequest(handler, new PrivacyGatewayError("egress masking failed, request not sent", void 0, EGRESS_CODE));
			return "refused";
		}
		if (result === null) return this.#unreadable(opts, buffered, host, "not JSON", raw, rules);
		const body = result.text !== text || codings.length > 0 ? Buffer.from(result.text, "utf8") : raw;
		return this.#send(opts, buffered, handler, body, codings.length > 0, "egress");
	}
	/**
	* Fails one request bound for a store: nothing of it is sent, the caller gets
	* the code this path fails by, and the record says a body was kept here. The
	* message names the reason only, never the body (docs/adr/0008, 0042).
	*/
	#reject(handler, host, why) {
		this.#ctx.logger?.warn(`dsh-glassgate: an egress body to ${host} is ${why}, request not sent`);
		this.#ctx.engine.noteEgressRejected?.(host);
		failRequest(handler, new PrivacyGatewayError(`an egress body that is ${why} is not sent`, void 0, EGRESS_CODE));
		return "refused";
	}
	/**
	* Sends one egress body on: `body` with its length, and its coding dropped
	* when what is being sent is the decoded text. A dispatcher that throws here
	* fails the request rather than leaving its caller waiting.
	*/
	#send(opts, buffered, handler, body, dropEncoding, outcome) {
		const set = { "content-length": String(body.length) };
		if (dropEncoding) set["content-encoding"] = null;
		const next = this.#ctx.downstream();
		try {
			next.dispatch({
				...opts,
				body,
				headers: editHeaders(opts.headers, set),
				[this.#ctx.hop]: next
			}, buffered.bridge(handler));
			return outcome;
		} catch (err) {
			failRequest(handler, err instanceof Error ? err : new Error(String(err)));
			return "refused";
		}
	}
	/**
	* A body an egress host would receive that is not text this gateway can mask:
	* `block` keeps it here, `pass` sends it as it came and says so once for that
	* host. Masking nothing and sending it unmasked silently is the one outcome
	* this path does not have.
	*/
	#unreadable(opts, buffered, host, why, raw, rules) {
		if (rules.nonJson !== "pass") return this.#reject(buffered.handler, host, why);
		if (!this.#warned.has(host)) {
			if (this.#warned.size >= 32) this.#warned.clear();
			this.#warned.add(host);
			this.#ctx.logger?.warn(`dsh-glassgate: an egress body to ${host} is ${why} and went out unmasked (egressNonJson: pass)`);
		}
		return this.#send(opts, buffered, buffered.handler, raw, false, "passed");
	}
};
const utf8$2 = new TextDecoder("utf-8", { fatal: true });
/**
* Adds `at` to `v`'s places unless it is one already met, as long as the value
* has places to spare under MAX_RECORD_PLACES; the places past that only grow
* `elsewhereOmitted`, one a place, so neither a value sent over and over nor
* one echoed at the same place cannot lengthen the record without bound.
* `seen` holds every path met so far, the left-out ones too, so a repeat
* there is not counted twice (docs/adr/0028).
*/
function addPlace(v, at, seen) {
	const paths = seen.get(v.placeholder) ?? /* @__PURE__ */ new Set();
	seen.set(v.placeholder, paths);
	if (paths.has(at.path)) return;
	paths.add(at.path);
	const elsewhere = v.elsewhere ?? (v.elsewhere = []);
	if ((v.at ? 1 : 0) + elsewhere.length + 1 > 8) {
		v.elsewhereOmitted = (v.elsewhereOmitted ?? 0) + 1;
		return;
	}
	elsewhere.push(at);
}
/** The values of a request's hits, one per placeholder, in the order first found. */
function valuesOf(hits) {
	const by = /* @__PURE__ */ new Map();
	const seen = /* @__PURE__ */ new Map();
	for (const h of hits) {
		const v = by.get(h.placeholder);
		if (v) {
			v.n++;
			if (h.at) addPlace(v, h.at, seen);
		} else {
			by.set(h.placeholder, {
				placeholder: h.placeholder,
				kind: h.kind,
				finder: h.by,
				head: h.head,
				...h.tail ? { tail: h.tail } : {},
				len: h.len,
				n: 1,
				...h.action ? { action: h.action } : {},
				...h.before !== void 0 ? { before: h.before } : {},
				...h.after !== void 0 ? { after: h.after } : {},
				...h.at ? { at: h.at } : {}
			});
			if (h.at) seen.set(h.placeholder, /* @__PURE__ */ new Set([h.at.path]));
		}
	}
	return [...by.values()];
}
/** What a request goes as, by its path. */
function whatOf(path) {
	const p = path.toLowerCase();
	if (p.includes("count_tokens") || p.includes(":counttokens")) return "count";
	if (p.includes("embedding") || p.includes(":embedcontent") || p.includes(":batchembedcontents")) return "embeddings";
	if (/\/search(?:[/?]|$)/.test(p)) return "search";
	return "chat";
}
function emptyTotals() {
	return {
		requests: 0,
		masked: 0,
		n: 0,
		restored: 0,
		restoredInTools: 0,
		unmapped: 0,
		failed: 0,
		warned: 0,
		blocked: 0,
		exfil: 0,
		exfilBlocked: 0,
		tookMs: {
			sum: 0,
			max: 0
		},
		kinds: {},
		finders: {},
		hosts: {},
		models: {}
	};
}
function bump(m, k, by) {
	if (by <= 0) return;
	const value = (Object.hasOwn(m, k) ? m[k] ?? 0 : 0) + by;
	Object.defineProperty(m, k, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
function addRecord(t, r) {
	t.requests++;
	if (r.n > 0) t.masked++;
	t.n += r.n;
	t.restored += r.restored;
	t.restoredInTools += r.restoredInTools ?? 0;
	t.unmapped += r.unmapped;
	if (r.failed) t.failed++;
	t.warned += r.warned ?? 0;
	if (r.blocked) t.blocked++;
	t.exfil += r.exfil ?? 0;
	t.exfilBlocked += r.exfilBlocked ?? 0;
	t.tookMs.sum += r.tookMs;
	t.tookMs.max = Math.max(t.tookMs.max, r.tookMs);
	for (const v of r.values) {
		if (v.action) continue;
		bump(t.kinds, v.kind, v.n);
		bump(t.finders, v.finder, v.n);
	}
	bump(t.hosts, r.host, r.n);
	if (r.model) bump(t.models, r.model, r.n);
}
function addTotals(into, t) {
	into.requests += t.requests;
	into.masked += t.masked;
	into.n += t.n;
	into.restored += t.restored;
	into.restoredInTools += t.restoredInTools;
	into.unmapped += t.unmapped;
	into.failed += t.failed;
	into.warned += t.warned;
	into.blocked += t.blocked;
	into.exfil += t.exfil;
	into.exfilBlocked += t.exfilBlocked;
	into.tookMs.sum += t.tookMs.sum;
	into.tookMs.max = Math.max(into.tookMs.max, t.tookMs.max);
	for (const k of [
		"kinds",
		"finders",
		"hosts",
		"models"
	]) for (const [name, n] of Object.entries(t[k])) bump(into[k], name, n);
}
function objectOf(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function countOf(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
/** Every generated key must also be readable, with the endpoint reserved to report exhaustion. */
function keyOf$1(value) {
	return countOf(value) && value > 0 && value < Number.MAX_SAFE_INTEGER;
}
function stepOf$1(value) {
	const s = objectOf(value);
	return s && countOf(s.turn) && s.turn > 0 && countOf(s.step) && s.step > 0 ? {
		turn: s.turn,
		step: s.step
	} : void 0;
}
/** Copies only the display fields; unrecognized data must not reach the Remote response. */
function stringsInto(into, from, keys) {
	for (const k of keys) if (typeof from[k] === "string") Object.assign(into, { [k]: from[k] });
}
function placeOf$1(value) {
	const p = objectOf(value);
	if (!p || typeof p.path !== "string") return void 0;
	const out = { path: p.path };
	stringsInto(out, p, ["role", "type"]);
	return out;
}
/** A malformed value rejects its row; optional display metadata may be omitted independently. */
function valueOf(value) {
	const v = objectOf(value);
	if (!v || typeof v.placeholder !== "string" || v.placeholder === "" || typeof v.kind !== "string" || typeof v.head !== "string" || !countOf(v.len) || !countOf(v.n) || v.n < 1) return void 0;
	const finder = v.finder !== void 0 ? v.finder : v.by !== void 0 ? v.by : "";
	if (typeof finder !== "string") return void 0;
	if (v.elsewhereOmitted !== void 0 && !countOf(v.elsewhereOmitted)) return void 0;
	const out = {
		placeholder: v.placeholder,
		kind: v.kind,
		finder,
		head: v.head,
		len: v.len,
		n: v.n
	};
	stringsInto(out, v, [
		"tail",
		"before",
		"after"
	]);
	if (v.action === "warn" || v.action === "block") out.action = v.action;
	const first = stepOf$1(v.first);
	if (first) out.first = first;
	const at = placeOf$1(v.at);
	if (at) out.at = at;
	const seen = new Set(at ? [at.path] : []);
	const elsewhere = [];
	let omitted = v.elsewhereOmitted ?? 0;
	if (Array.isArray(v.elsewhere)) for (const value of v.elsewhere) {
		const p = placeOf$1(value);
		if (!p || seen.has(p.path)) continue;
		seen.add(p.path);
		if (elsewhere.length + (at ? 1 : 0) < 8) elsewhere.push(p);
		else omitted++;
	}
	if (!countOf(omitted)) return void 0;
	if (elsewhere.length > 0) out.elsewhere = elsewhere;
	if (omitted > 0) out.elsewhereOmitted = omitted;
	return out;
}
/** Validates each row independently and projects the complete downstream record contract. */
function decodeRecord(line) {
	try {
		const r = objectOf(JSON.parse(line));
		if (!r || typeof r.time !== "string" || !Number.isFinite(Date.parse(r.time)) || !countOf(r.n) || !Array.isArray(r.values)) return void 0;
		if (r.key !== void 0 && !keyOf$1(r.key)) return void 0;
		if (r.tookMs !== void 0 && (typeof r.tookMs !== "number" || !Number.isFinite(r.tookMs) || r.tookMs < 0 || r.tookMs > Number.MAX_SAFE_INTEGER)) return void 0;
		const counts = [
			"restored",
			"unmapped",
			"restoredInTools",
			"warned",
			"images",
			"exfil",
			"exfilBlocked",
			"valuesOmitted"
		];
		for (const k of counts) if (r[k] !== void 0 && !countOf(r[k])) return void 0;
		const values = [];
		for (const value of r.values) {
			const v = valueOf(value);
			if (!v) return void 0;
			if (values.length < 200) values.push(v);
		}
		const omitted = (r.valuesOmitted ?? 0) + r.values.length - values.length;
		if (!countOf(omitted)) return void 0;
		const out = {
			time: r.time,
			n: r.n,
			values,
			tookMs: r.tookMs ?? 0,
			what: r.what === "embeddings" || r.what === "count" || r.what === "search" || r.what === "egress" ? r.what : "chat",
			host: typeof r.host === "string" ? r.host : "",
			restored: r.restored ?? 0,
			unmapped: r.unmapped ?? 0
		};
		if (r.key !== void 0) out.key = r.key;
		for (const k of counts) if (r[k] !== void 0) out[k] = r[k];
		if (omitted > 0) out.valuesOmitted = omitted;
		stringsInto(out, r, [
			"model",
			"session",
			"title",
			"workspace"
		]);
		if (r.layer === "dispatcher" || r.layer === "stream") out.layer = r.layer;
		for (const k of [
			"relay",
			"blocked",
			"failed"
		]) if (r[k] === true) out[k] = true;
		if (Array.isArray(r.exfilHosts)) out.exfilHosts = r.exfilHosts.filter((h) => typeof h === "string");
		const detection = detectionOf(r.detection);
		if (detection) out.detection = detection;
		const unknown = unknownOf(r.unknown);
		if (unknown && unknown.length > 0) out.unknown = unknown;
		const at = stepOf$1(r);
		if (at) Object.assign(out, at);
		return out;
	} catch {
		return;
	}
}
/** The activity of one reply path, as the record keeps it; anything else is dropped. */
function activityOf(value) {
	const a = objectOf(value);
	if (!a || a.state !== "executed" && a.state !== "skipped" && a.state !== "partial" && a.state !== "unknown") return void 0;
	const reasons = Array.isArray(a.reasons) ? a.reasons.filter((r) => typeof r === "string").slice(0, 8) : [];
	return {
		state: a.state,
		...reasons.length > 0 ? { reasons } : {}
	};
}
/** The settings and the two reply paths, as the record keeps them (docs/adr/0039). */
function detectionOf(value) {
	const d = objectOf(value);
	const settings = objectOf(d?.settings);
	const restoreLog = settings?.restoreLog;
	const toolGuard = settings?.toolGuard;
	if (typeof restoreLog !== "boolean" || toolGuard !== "off" && toolGuard !== "warn" && toolGuard !== "block") return void 0;
	const unknown = activityOf(d?.unknown);
	const exfil = activityOf(d?.exfil);
	if (!unknown || !exfil) return void 0;
	return {
		settings: {
			restoreLog,
			toolGuard
		},
		unknown,
		exfil
	};
}
/** One anonymous unknown note; a row that names none of the shape is dropped. */
function unknownOf(value) {
	if (!Array.isArray(value)) return void 0;
	const out = [];
	for (const item of value) {
		const n = objectOf(item);
		if (!n || typeof n.id !== "string" || n.id === "" || typeof n.kind !== "string" || !countOf(n.n) || n.n < 1) continue;
		const at = placeOf$1(n.at);
		out.push({
			id: n.id,
			kind: n.kind,
			n: n.n,
			...at ? { at } : {},
			...n.tool === true ? { tool: true } : {}
		});
		if (out.length >= 16) break;
	}
	return out;
}
/** The local day of `d`, as its file is named. */
function dayOf(d) {
	const p = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
const DAY_FILE = /^(\d{4}-\d{2}-\d{2})\.jsonl$/;
const PRUNE_EVERY_MS = 36e5;
/** The last record key handed out, shared by every store in the process so no two records have one key. */
let lastKey = 0;
const WARN_EVERY_MS = 6e5;
/** The days the statistics go back. */
const STAT_DAYS = 30;
function isMissing(err) {
	return err?.code === "ENOENT";
}
/** Deletes `file`; one already gone is no error. */
async function unlinkIfThere(file) {
	try {
		await unlink(file);
	} catch (err) {
		if (!isMissing(err)) throw err;
	}
}
var RecordStore = class {
	#o;
	/** The days on disk have been read into the sums (they are read once: a second read would count them twice). */
	#diskRead = false;
	#now;
	#ring = [];
	/** Raw session ids are used only for in-memory lookup, never serialized as audit metadata. */
	#sessions = /* @__PURE__ */ new WeakMap();
	#days = /* @__PURE__ */ new Map();
	#queue = [];
	#timer;
	#writing = Promise.resolve();
	/**
	* The keys this store added while the disk was being read. Such a record is
	* in the sums already and may have been written before the read got to its
	* file, so the read skips exactly these; it does not compare keys with the
	* clock, which may have gone back since the records on disk were written.
	*/
	#addedWhileLoading;
	#failStreak = 0;
	#prunedAt = -Infinity;
	#dirReady = false;
	/** Day files made ready to append to: their mode set and a line a crash cut short ended. */
	#ready = /* @__PURE__ */ new Set();
	/** The bytes in each day file this store appends to. */
	#sizes = /* @__PURE__ */ new Map();
	/** Day files that reached keepBytes: nothing more is appended to them. */
	#full = /* @__PURE__ */ new Set();
	/** A reset going on: nothing is written until it is done. */
	#resetting;
	#warnedAt = /* @__PURE__ */ new Map();
	/**
	* Records this run added, as against ones read back from disk. A query puts
	* the live one first when both name the same key (docs/adr/0039).
	*/
	#live = /* @__PURE__ */ new WeakSet();
	/**
	* Where the disk rows kept in memory sit, as `file#offset`. A query skips
	* that row on disk and uses the memory copy, so one request is counted once
	* even when its line was written before the read that loaded it.
	*/
	#loadedAt = /* @__PURE__ */ new Set();
	/** Records that could not be written or were past keepBytes, by day (docs/adr/0039). */
	#dropped = /* @__PURE__ */ new Map();
	/** Settles once the days on disk are in the sums and the latest records. */
	loaded = Promise.resolve();
	constructor(options) {
		this.#o = { ...options };
		this.#now = options.now ?? (() => /* @__PURE__ */ new Date());
		if (options.dir) this.#readDisk(options.dir);
	}
	#readDisk(dir) {
		if (this.#diskRead) return;
		this.#diskRead = true;
		const added = /* @__PURE__ */ new Set();
		this.#addedWhileLoading = added;
		this.loaded = this.#load(dir, added).catch((err) => this.#warn("could not read the records on disk; the sums start from this run", err)).finally(() => {
			if (this.#addedWhileLoading === added) this.#addedWhileLoading = void 0;
		});
	}
	/**
	* Starts or stops writing to disk (config record) and sets the days kept
	* (config keepDays), from the next record on (docs/adr/0021). Turning
	* writing on reads the days already on disk into the sums, once.
	*/
	configure(options) {
		if (options.keepDays !== this.#o.keepDays) {
			this.#o.keepDays = options.keepDays;
			this.#prunedAt = -Infinity;
		}
		if (options.dir === this.#o.dir) return;
		if (options.dir) {
			this.#o.dir = options.dir;
			this.#readDisk(options.dir);
		} else {
			delete this.#o.dir;
			this.#queue = [];
		}
	}
	#nextKey() {
		const key = Math.max(this.#now().getTime() * 1e3, lastKey + 1);
		if (!keyOf$1(key)) throw new Error("record key space exhausted or clock outside the safe range");
		lastKey = key;
		return key;
	}
	#day(day) {
		let t = this.#days.get(day);
		if (!t) this.#days.set(day, t = emptyTotals());
		return t;
	}
	/** Keeps `r`, and has it written. */
	add(r, sourceSession) {
		const rec = {
			key: this.#nextKey(),
			...r
		};
		this.#live.add(rec);
		if (sourceSession !== void 0) this.#sessions.set(rec, sourceSession);
		if (rec.values.length > 200) {
			rec.valuesOmitted = (rec.valuesOmitted ?? 0) + rec.values.length - 200;
			rec.values = rec.values.slice(0, 200);
		}
		this.#addedWhileLoading?.add(rec.key);
		const day = dayOf(new Date(rec.time));
		addRecord(this.#day(day), rec);
		this.#ring.push(rec);
		if (this.#ring.length > this.#o.keepRecords) this.#ring.splice(0, this.#ring.length - this.#o.keepRecords);
		if (rec.what !== "egress") this.#failStreak = rec.failed ? this.#failStreak + 1 : 0;
		if (this.#o.dir) {
			this.#queue.push({
				day,
				line: JSON.stringify(rec)
			});
			this.#schedule();
		}
		return rec;
	}
	/** The latest records, newest first. */
	recent(limit = this.#o.keepRecords, session) {
		return (session === void 0 ? this.#ring : this.#ring.filter((r) => (this.#sessions.get(r) ?? r.session) === session)).slice(-limit).reverse();
	}
	/**
	* The records this run added, newest last. A history query puts these ahead
	* of any disk row with the same key, as the load does (docs/adr/0039).
	*/
	liveRecords() {
		return this.#ring.filter((r) => this.#live.has(r));
	}
	/**
	* Every row the memory holds, whether it was read back from disk at mount or
	* added this run, oldest first. A query counts these rows here and skips
	* their lines on disk, so one request is never counted twice (docs/adr/0039).
	*/
	memoryRecords() {
		return this.#ring;
	}
	/** The disk rows already kept in memory, as `day#offset`, so a query counts each once. */
	loadedLocations() {
		return this.#loadedAt;
	}
	/** Records that never reached disk, by day: a full file or a failed write (docs/adr/0039). */
	droppedCounts() {
		return this.#dropped;
	}
	/** The day files this store would read, newest first, as they are named on disk. */
	async dayFiles() {
		const dir = this.#o.dir;
		if (!dir) return [];
		try {
			return (await readdir(dir)).map((n) => DAY_FILE.exec(n)?.[1]).filter((d) => d !== void 0).sort().reverse();
		} catch (err) {
			if (isMissing(err)) return [];
			throw err;
		}
	}
	/** Records a day's own file holds, for the history query (docs/adr/0039). */
	dayPath(day) {
		const dir = this.#o.dir;
		return dir === void 0 || !DAY_FILE.test(`${day}.jsonl`) ? void 0 : join(dir, `${day}.jsonl`);
	}
	/**
	* Sums over some records. With `session`, over the records this run still
	* holds for that session: the per-day sums on disk are not per session, so a
	* session's view is bounded by memory (docs/adr/0021).
	*/
	stats(session) {
		const now = this.#now();
		const since = (days) => dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1)));
		const today = dayOf(now);
		const week = since(7);
		const month = since(STAT_DAYS);
		const out = {
			today: emptyTotals(),
			week: emptyTotals(),
			month: emptyTotals(),
			failStreak: this.#failStreak
		};
		if (session !== void 0) {
			for (const r of this.#ring) {
				if ((this.#sessions.get(r) ?? r.session) !== session) continue;
				const day = dayOf(new Date(r.time));
				if (day > today || day < month) continue;
				addRecord(out.month, r);
				if (day >= week) addRecord(out.week, r);
				if (day === today) addRecord(out.today, r);
			}
			return out;
		}
		for (const [day, t] of this.#days) {
			if (day > today || day < month) continue;
			addTotals(out.month, t);
			if (day >= week) addTotals(out.week, t);
			if (day === today) addTotals(out.today, t);
		}
		return out;
	}
	#schedule() {
		if (this.#timer) return;
		this.#timer = setTimeout(() => {
			this.#timer = void 0;
			this.flush();
		}, this.#o.flushDelayMs ?? 200);
		this.#timer.unref?.();
	}
	/** Writes what is waiting; never rejects. */
	flush() {
		if (this.#resetting) return this.#resetting.then(() => this.flush(), () => this.flush());
		if (this.#timer) {
			clearTimeout(this.#timer);
			this.#timer = void 0;
		}
		const batch = this.#queue;
		this.#queue = [];
		if (batch.length > 0 && this.#o.dir) {
			const dir = this.#o.dir;
			this.#writing = this.#writing.then(() => this.#write(dir, batch)).catch((err) => this.#warn("could not write the records; requests go on, unrecorded on disk", err));
		}
		return this.#writing;
	}
	async #write(dir, batch) {
		if (!this.#dirReady) {
			await mkdir(dir, {
				recursive: true,
				mode: 448
			});
			await chmod(dir, 448).catch(() => {});
			this.#dirReady = true;
		}
		const byDay = /* @__PURE__ */ new Map();
		for (const { day, line } of batch) {
			const lines = byDay.get(day);
			if (lines) lines.push(line);
			else byDay.set(day, [line]);
		}
		for (const [day, lines] of byDay) {
			const file = join(dir, `${day}.jsonl`);
			if (this.#full.has(file)) {
				this.#countDropped(day, lines.length);
				continue;
			}
			const h = await open(file, "a+", 384);
			try {
				let size = this.#sizes.get(file);
				if (size === void 0 || !this.#ready.has(file)) size = await this.#prepare(h);
				this.#ready.add(file);
				const keep = [];
				for (const line of lines) {
					const bytes = Buffer.byteLength(line) + 1;
					if (size + bytes > this.#o.keepBytes) {
						this.#full.add(file);
						this.#o.logger?.warn(`dsh-glassgate: the records of ${day} reached keepMegabytes; the rest of that day is kept in memory only`);
						break;
					}
					keep.push(line);
					size += bytes;
				}
				this.#countDropped(day, lines.length - keep.length);
				if (keep.length > 0) await h.appendFile(keep.join("\n") + "\n");
				this.#sizes.set(file, size);
			} finally {
				await h.close();
			}
		}
		if (this.#now().getTime() - this.#prunedAt >= PRUNE_EVERY_MS) await this.prune().catch((err) => this.#warn("could not delete old record files; records are still written", err));
	}
	/** Counts records that did not reach disk, for the day they belong to (docs/adr/0039). */
	#countDropped(day, n) {
		if (n <= 0) return;
		this.#dropped.set(day, (this.#dropped.get(day) ?? 0) + n);
	}
	/** Makes a day file private and ends a line a crash cut short, so the next record starts a line of its own; its size after. */
	async #prepare(h) {
		await h.chmod(384).catch(() => {});
		let { size } = await h.stat();
		if (size > 0) {
			const last = Buffer.alloc(1);
			await h.read(last, 0, 1, size - 1);
			if (last[0] !== 10) {
				await h.appendFile("\n");
				size++;
			}
		}
		return size;
	}
	/**
	* Deletes the days older than keepDays, then the oldest while there is more
	* than keepBytes; today's file stays. The sums and the latest records drop
	* the days deleted, so they are what a restart would read back.
	*/
	async prune() {
		const dir = this.#o.dir;
		if (!dir) return;
		this.#prunedAt = this.#now().getTime();
		const now = this.#now();
		const today = dayOf(now);
		const oldest = dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (this.#o.keepDays - 1)));
		const gone = /* @__PURE__ */ new Set();
		const drop = async (day, file) => {
			await unlinkIfThere(file);
			this.#forgetFile(file);
			this.#dropped.delete(day);
			gone.add(day);
		};
		const days = [];
		try {
			for (const name of await readdir(dir)) {
				const m = DAY_FILE.exec(name);
				if (!m) continue;
				const day = m[1];
				const file = join(dir, name);
				if (day < oldest) {
					await drop(day, file);
					continue;
				}
				try {
					days.push({
						day,
						file,
						size: (await stat(file)).size
					});
				} catch (err) {
					if (!isMissing(err)) throw err;
				}
			}
			days.sort((a, b) => a.day < b.day ? -1 : 1);
			let total = days.reduce((s, d) => s + d.size, 0);
			for (const d of days) {
				if (total <= this.#o.keepBytes || d.day === today) break;
				await drop(d.day, d.file);
				total -= d.size;
			}
		} finally {
			const statFrom = dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29));
			const kept = (day) => day >= statFrom && day >= oldest && !gone.has(day);
			for (const day of this.#days.keys()) if (!kept(day)) this.#days.delete(day);
			this.#ring = this.#ring.filter((r) => kept(dayOf(new Date(r.time))));
		}
	}
	#forgetFile(file) {
		this.#ready.delete(file);
		this.#sizes.delete(file);
		this.#full.delete(file);
	}
	/**
	* Clears the history (the reset button, docs/adr/0022): the records in
	* memory, the sums, what was waiting to be written, and each day file in
	* `dir` (other files there stay). Returns how many day files went. A record
	* added while it waits for the read and the writes going on is cleared too;
	* one added while the files are deleted is kept, and written after.
	*/
	async reset(dir = this.#o.dir) {
		while (this.#resetting) await this.#resetting.catch(() => {});
		const run = this.#reset(dir);
		this.#resetting = run;
		try {
			return await run;
		} finally {
			this.#resetting = void 0;
		}
	}
	async #reset(dir) {
		this.#diskRead = true;
		await this.loaded;
		if (this.#timer) {
			clearTimeout(this.#timer);
			this.#timer = void 0;
		}
		await this.#writing;
		this.#queue = [];
		this.#ring = [];
		this.#days.clear();
		this.#failStreak = 0;
		let files = 0;
		if (dir) {
			let names = [];
			try {
				names = await readdir(dir);
			} catch (err) {
				if (!isMissing(err)) throw err;
			}
			for (const name of names) {
				if (!DAY_FILE.test(name)) continue;
				await unlinkIfThere(join(dir, name));
				files++;
			}
		}
		this.#ready.clear();
		this.#sizes.clear();
		this.#full.clear();
		this.#dropped.clear();
		this.#loadedAt.clear();
		return { files };
	}
	/** Writes what is waiting and stops; records added later are kept in memory only. */
	async close() {
		await this.flush();
	}
	async #load(dir, added) {
		let names;
		try {
			names = await readdir(dir);
		} catch (err) {
			if (isMissing(err)) return;
			throw err;
		}
		const now = this.#now();
		const from = dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (Math.min(this.#o.keepDays, STAT_DAYS) - 1)));
		const days = names.map((n) => DAY_FILE.exec(n)?.[1]).filter((d) => d !== void 0 && d >= from).sort().reverse();
		let older = [];
		let maxKey = 0;
		const seen = /* @__PURE__ */ new Set();
		const places = /* @__PURE__ */ new Map();
		for (const day of days) {
			const t = emptyTotals();
			const need = this.#o.keepRecords - older.length;
			const tail = [];
			const lines = createInterface({
				input: createReadStream(join(dir, `${day}.jsonl`), { encoding: "utf8" }),
				crlfDelay: Infinity
			});
			let offset = 0;
			for await (const line of lines) {
				const at = `${day}#${offset}`;
				offset += Buffer.byteLength(line) + 1;
				const r = decodeRecord(line);
				if (!r || r.key !== void 0 && (added.has(r.key) || seen.has(r.key))) continue;
				if (r.key !== void 0) {
					seen.add(r.key);
					maxKey = Math.max(maxKey, r.key);
				}
				addRecord(t, r);
				if (need > 0) {
					places.set(r, at);
					tail.push(r);
					if (tail.length > need) {
						const gone = tail.shift();
						if (gone) places.delete(gone);
					}
				}
			}
			addTotals(this.#day(day), t);
			older = [...tail, ...older];
		}
		lastKey = Math.max(lastKey, maxKey);
		const kept = older.map((r) => ({
			row: {
				...r,
				key: r.key ?? this.#nextKey()
			},
			at: places.get(r)
		}));
		this.#ring = [...kept.map((k) => k.row), ...this.#ring].slice(-this.#o.keepRecords);
		const held = new Set(this.#ring);
		for (const k of kept) if (k.at !== void 0 && held.has(k.row)) this.#loadedAt.add(k.at);
	}
	#warn(message, err) {
		const at = this.#now().getTime();
		if (at - (this.#warnedAt.get(message) ?? -Infinity) < WARN_EVERY_MS) return;
		this.#warnedAt.set(message, at);
		this.#o.logger?.warn(`dsh-glassgate: ${message}`, err);
	}
};
// src/gateway/redact/ids.ts
/**
* What is found but not masked by where it sits (magpie ids.go, redact.go
* `noNumbers`): an id a backend made, and a number that is a piece of a
* decimal or a bare JSON number.
*/
/** The kinds of personal data (Options.personal); any other is a secret's. */
const PERSONAL_KINDS = /* @__PURE__ */ new Set([
	"EMAIL",
	"PHONE",
	"ID_CARD",
	"BANK_CARD",
	"IDENTITY"
]);
const UUID = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
const hexOrHyphen = (c) => c !== void 0 && /[-0-9a-fA-F]/.test(c);
/** A hash's hex digits short of 32: 16 to 31 in one case, letters and digits both (5d41402abc4b2a76). */
function digestShaped(v) {
	if (v.length < 16 || v.length >= 32) return false;
	let lower = 0;
	let upper = 0;
	let digits = 0;
	for (const c of v) if (c >= "0" && c <= "9") digits++;
	else if (c >= "a" && c <= "f") lower++;
	else if (c >= "A" && c <= "F") upper++;
	else return false;
	const min = Math.max(3, Math.floor(v.length / 8));
	return (lower === 0 || upper === 0) && lower + upper >= min && digits >= min;
}
function idShaped(v) {
	return UUID.test(v) || v.length >= 32 && !v.includes("-") || digestShaped(v);
}
function elementField(words) {
	return words.length === 2 && words[0] === "element" && words[1] === "token";
}
/** cua-driver's element token (s0000002a:14), or its snapshot's part as an element_token field's value. */
function elementToken(s, a, b, field) {
	if (b - a < 9 || s[a] !== "s" || a > 0 && isWordChar(s[a - 1])) return false;
	if (!/^[0-9a-f]{8}$/.test(s.slice(a + 1, a + 9))) return false;
	let end = a + 9;
	if (s[end] === ":") {
		let i = end + 1;
		while (i < s.length && s[i] >= "0" && s[i] <= "9") i++;
		if (i === end + 1) return false;
		end = i;
	}
	if (b !== a + 9 && b !== end || end < s.length && isWordChar(s[end])) return false;
	return end > a + 9 || elementField(field === void 0 ? fieldWords(s, a) : nameWords(field));
}
/** The id s[a:b] is in, or is: a UUID, 32 hex digits or more, a short digest, or an element token. */
function idAround(s, a, b, field) {
	if (elementToken(s, a, b, field)) return [a, b];
	let l = a;
	let r = b;
	while (l > 0 && hexOrHyphen(s[l - 1])) l--;
	while (r < s.length && hexOrHyphen(s[r])) r++;
	while (l < r && s[l] === "-") l++;
	while (r > l && s[r - 1] === "-") r--;
	const v = s.slice(l, r);
	if (a < l || b > r || !/^[-0-9a-fA-F]*$/.test(v) || !idShaped(v)) return void 0;
	if (digestShaped(v) && (l > 0 && isWordChar(s[l - 1]) || r < s.length && isWordChar(s[r]))) return void 0;
	return [l, r];
}
function keyPhrase(s, at) {
	let before = s.slice(Math.max(0, at - 24), at).toLowerCase();
	const i = before.lastIndexOf("key");
	if (i < 0) return false;
	before = before.slice(0, i).replace(/ +$/, "");
	return [
		"api",
		"access",
		"secret",
		"private",
		"signing",
		"license",
		"licence"
	].some((w) => before.endsWith(w) && (before.length === w.length || !isWordChar(before[before.length - w.length - 1])));
}
const NOT_CREDENTIAL = new Set("page next cursor continuation csrf xsrf trace request idempotency sync nonce hash digest checksum sha fingerprint etag cache commit object blob file content revision rev partition shard bucket dedup dedupe lookup row sort".split(" "));
/** The field whose value starts at s[at] is named for a credential (refresh_token, DB_PASSWORD), not an id, a cursor or a bare key. */
function credentialField(s, at, words = fieldWords(s, at)) {
	if (words.length === 1 && words[0] === "key" && keyPhrase(s, at)) return true;
	if (words.length < 2 && (words.length === 0 || words[0] === "key") || elementField(words)) return false;
	if ([
		"id",
		"ids",
		"uuid",
		"guid"
	].includes(words[words.length - 1])) return false;
	return !words.some((w) => NOT_CREDENTIAL.has(w));
}
/**
* `found` without what is in an id of s (a UUID, a commit, a request's id):
* a backend looks it up by every character, so a piece of one is never a
* value, and a whole one is masked only as a credential in a field named
* for one. What the user chose (their words) stays theirs.
*/
function noIDs(s, found) {
	return found.filter((f) => {
		if (f.by === "word" || f.by === "cookie") return true;
		const id = idAround(s, f.start, f.end, f.field);
		if (!id) return true;
		const [l, r] = id;
		if (f.start > l || f.end < r) return false;
		if (f.by === "known") return !elementToken(s, l, r);
		switch (f.kind) {
			case "PASSWORD":
			case "API_KEY":
			case "TOKEN":
			case "PRIVATE_KEY": return true;
			case "SECRET": {
				const words = f.field === void 0 ? fieldWords(s, l) : nameWords(f.field);
				if (digestShaped(s.slice(l, r)) && words.length === 0) return true;
				return credentialField(s, l, words);
			}
		}
		return false;
	});
}
/** s[a:b] starts with a decimal's fraction digit or ends with its whole part's (5.13800138000, 13800138000.5). */
function inDecimal(s, a, b) {
	const d = (i) => i >= 0 && i < s.length && "0123456789".includes(s[i]);
	return d(a) && a >= 2 && s[a - 1] === "." && d(a - 2) || d(b - 1) && b + 1 < s.length && s[b] === "." && d(b + 1);
}
/** s[a:b] is all of a bare JSON number ("timestamp": 17929036837): a count or a time, not a phone. */
function jsonNumber(s, a, b) {
	if (a >= b || !/^[0-9]+$/.test(s.slice(a, b))) return false;
	const space = (c) => c === " " || c === "	" || c === "\n" || c === "\r";
	let k = b;
	while (k < s.length && space(s[k])) k++;
	if (k < s.length && !",}]".includes(s[k])) return false;
	let i = a - 1;
	while (i >= 0 && space(s[i])) i--;
	if (i < 0) return false;
	if (s[i] === ":") {
		for (i--; i >= 0 && space(s[i]); i--);
		return i >= 0 && s[i] === "\"";
	}
	if (s[i] === "[" || s[i] === ",") for (; i >= 0; i--) {
		if (s[i] === "[") return true;
		if (!"0123456789,.-+eE".includes(s[i]) && !space(s[i])) return false;
	}
	return false;
}
/** `found` without personal data that is a piece of a decimal or a bare JSON number; a secret is masked wherever it is. */
function noNumbers(s, found) {
	return found.filter((f) => !(PERSONAL_KINDS.has(f.kind) && f.by !== "word" && (inDecimal(s, f.start, f.end) || jsonNumber(s, f.start, f.end))));
}
const MIN_RANDOM = 6;
/**
* The prefixes a vendor puts before its keys' random part, kept as they are:
* they say whose key it is and are the same in every key of the vendor, so
* they are no secret. Longer ones first, so sk-proj- is taken before sk-.
*/
const KEY_PREFIXES = [
	"sk-ant-api03-",
	"sk-ant-oat01-",
	"sk-ant-admin01-",
	"sk-proj-",
	"sk-svcacct-",
	"sk-admin-",
	"sk-or-v1-",
	"sk-ant-",
	"sk-or-",
	"sk_live_",
	"sk_test_",
	"rk_live_",
	"rk_test_",
	"github_pat_",
	"ghp_",
	"gho_",
	"ghu_",
	"ghs_",
	"ghr_",
	"glpat-",
	"xoxa-",
	"xoxb-",
	"xoxo-",
	"xoxp-",
	"xoxr-",
	"xoxs-",
	"dop_v1_",
	"whsec_",
	"pypi-",
	"gsk_",
	"xai-",
	"npm_",
	"hf_",
	"SG.",
	"AKIA",
	"ASIA",
	"AIza",
	"LTAI",
	"AKID",
	"sk-",
	"ark-",
	"cfut_",
	"cfat_",
	"cfk_",
	"cfoat_",
	"v1.0-"
].sort((a, b) => b.length - a.length);
/** A gateway's or a relay's own key prefix (oc_sk_, or_sk_), as the API_KEY rule finds them. */
const RELAY_PREFIX = /^[a-z]{2,4}_sk_/;
/**
* The kinds whose values are vendors' keys, so a known prefix at their start
* is the vendor's and not the value's own characters. A password or a named
* secret that happens to start with ghp_ keeps it hidden.
*/
const KEY_KINDS = /* @__PURE__ */ new Set(["API_KEY", "TOKEN"]);
/**
* The start of v that names its kind and stays: one of KEY_PREFIXES or a
* relay's prefix, nothing else. Letters before a - or _ in any other value
* are its own characters and stay hidden.
*/
function keyHead(v) {
	for (const p of KEY_PREFIXES) if (v.startsWith(p)) return p;
	return RELAY_PREFIX.exec(v)?.[0] ?? "";
}
/** keyHead for a value of `kind`: none unless the kind is a vendor's key. */
function publicHead(kind, v) {
	return KEY_KINDS.has(kind) ? keyHead(v) : "";
}
/** A name before = or : and the value after it. */
const NAMED_VALUE = /^[A-Za-z_][A-Za-z0-9_.-]*[ \t]*[=:][ \t]*/;
/** A value found with its name (OPENAI_API_KEY=sk-…): the name, which stays, and the key after it, which alone is made up. */
function splitName(v) {
	const m = NAMED_VALUE.exec(v);
	return m ? [m[0], v.slice(m[0].length)] : ["", v];
}
/** A character a made-up key may have. */
function shapeChar(c) {
	return c !== void 0 && /[A-Za-z0-9._-]/.test(c);
}
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGIT = "0123456789";
/** The made-up key `v` of `kind` goes as, or undefined where it goes as a placeholder. */
function shapeOf(key, kind, v) {
	if (PERSONAL_KINDS.has(kind) || kind === "TERM" || v.length < 8 || !/^[A-Za-z0-9._-]+$/.test(v)) return void 0;
	const head = publicHead(kind, v);
	const rest = v.slice(head.length);
	let hexLower = true;
	let hexUpper = true;
	for (const c of rest) {
		if (/[0-9._-]/.test(c)) continue;
		if (/[a-f]/.test(c)) hexUpper = false;
		else if (/[A-F]/.test(c)) hexLower = false;
		else hexLower = hexUpper = false;
	}
	const seed = createHmac("sha256", key).update(`shape\0${kind}\0${v}`, "utf8").digest();
	let stream = Buffer.alloc(0);
	let counter = 0;
	const next = (k) => {
		if (stream.length === 0) {
			const c = Buffer.alloc(8);
			c.writeBigUInt64BE(BigInt(counter++));
			stream = createHmac("sha256", seed).update(c).digest();
		}
		const b = stream[0];
		stream = stream.subarray(1);
		return b % k;
	};
	let out = head;
	let made = 0;
	for (const c of rest) {
		let set = "";
		if (c === "-" || c === "_" || c === ".") set = "";
		else if (hexLower) set = DIGIT + "abcdef";
		else if (hexUpper) set = DIGIT + "ABCDEF";
		else if (/[A-Z]/.test(c)) set = UPPER;
		else if (/[a-z]/.test(c)) set = LOWER;
		else set = DIGIT;
		if (set === "") {
			out += c;
			continue;
		}
		made++;
		out += set[next(set.length)];
	}
	if (made < MIN_RANDOM || out === v) return void 0;
	return out;
}
/** The lengths the known index keys its buckets by, longest first: a shared prefix stays a small bucket. */
const INDEX_LENGTHS = [
	24,
	16,
	8
];
/** The longest index key a value of `v.length` characters can have. */
function indexLen(v) {
	for (const n of INDEX_LENGTHS) if (v.length >= n) return n;
	return 8;
}
const BITS = 1 << 20;
/** A 20-bit hash of the four characters at s[i]. */
function gram$1(s, i) {
	const g = (s.charCodeAt(i) ^ s.charCodeAt(i + 1) << 7 ^ s.charCodeAt(i + 2) << 14 ^ s.charCodeAt(i + 3) << 21) >>> 0;
	return Math.imul(g, 2654435761) >>> 12;
}
/**
* s[a:b] is the known value itself, not a piece of a longer one: a number
* with no letter or digit beside it, an email not part of a longer address
* (a full stop may end the sentence after it), a secret with no letter or
* digit against it.
*/
function standsAlone(kind, s, a, b) {
	const before = a > 0 ? s[a - 1] : "";
	const after = b < s.length ? s[b] : "";
	const is = (c, set) => c !== "" && set.includes(c);
	switch (kind) {
		case "PHONE":
		case "BANK_CARD":
		case "ID_CARD": return !is(before, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789") && !is(after, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789");
		case "EMAIL":
			if (is(before, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._%+-") || is(after, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_%+")) return false;
			return !is(after, ".-") || b + 1 >= s.length || !is(s[b + 1], "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789");
	}
	return !(is(before, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789") && is(s[a], "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789")) && !(is(after, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789") && is(s[b - 1], "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"));
}
var ValueTable = class {
	maxValues;
	/** placeholder → value, the least recently used first. */
	#values = /* @__PURE__ */ new Map();
	#kinds = /* @__PURE__ */ new Set();
	/** The first `indexLen(v)` characters of a value → its bucket, one entry per value. */
	#known = /* @__PURE__ */ new Map();
	/** value → the entry in its bucket, so remembering one twice does not walk the bucket. */
	#byValue = /* @__PURE__ */ new Map();
	#bits = new Uint32Array(BITS / 32);
	/** made-up key → its kind (docs/adr/0015); their values are in #values with the placeholders'. */
	#shapes = /* @__PURE__ */ new Map();
	/** The made-up keys by their first MIN_KNOWN characters, and the gram filter over them. */
	#shapeHeads = /* @__PURE__ */ new Map();
	#shapeBits = new Uint32Array(BITS / 32);
	/** The made-up keys in order, for the stream's tail; undefined until asked for after a change. */
	#shapeSorted;
	constructor(maxValues) {
		this.maxValues = maxValues;
	}
	get size() {
		return this.#values.size;
	}
	/** Remembers `value` behind `placeholder`, or marks it used now. */
	put(placeholder, kind, value) {
		const have = this.#values.get(placeholder);
		if (have !== void 0) {
			if (have !== value) throw new Error(`dsh-glassgate: placeholder collision at ${placeholder}`);
			this.#values.delete(placeholder);
			this.#values.set(placeholder, value);
			return;
		}
		this.#makeRoom();
		this.#values.set(placeholder, value);
		this.#kinds.add(kind);
		this.#addKnown(placeholder, kind, value);
	}
	/**
	* Remembers `value` behind the made-up key `shape`, or marks it used now.
	* False where `shape` stands for another value already, which no made-up
	* key does by chance: the value goes as its placeholder then.
	*/
	putShape(shape, kind, value) {
		const have = this.#values.get(shape);
		if (have !== void 0) {
			if (have !== value || !this.#shapes.has(shape)) return false;
			this.#values.delete(shape);
			this.#values.set(shape, value);
			return true;
		}
		this.#makeRoom();
		this.#values.set(shape, value);
		this.#kinds.add(kind);
		this.#addShape(shape, kind);
		this.#addKnown(shape, kind, value);
		return true;
	}
	/** How many made-up keys the table has. */
	get shapes() {
		return this.#shapes.size;
	}
	/** The kind the made-up key `shape` stands for, where it is one. */
	shapeKind(shape) {
		return this.#shapes.get(shape);
	}
	/** Where s has a made-up key, left to right, none overlapping. */
	shapeSpans(s) {
		if (this.#shapes.size === 0 || s.length < 8) return [];
		const out = [];
		for (let i = 0; i + 8 <= s.length; i++) {
			const g = gram$1(s, i);
			if ((this.#shapeBits[g >>> 5] >>> (g & 31) & 1) === 0) continue;
			const bucket = this.#shapeHeads.get(s.slice(i, i + 8));
			if (!bucket) continue;
			let best;
			for (const f of bucket) if ((!best || f.length > best.length) && s.startsWith(f, i)) best = f;
			if (best) {
				out.push({
					start: i,
					end: i + best.length,
					shape: best
				});
				i += best.length - 1;
			}
		}
		return out;
	}
	/**
	* How much of the end of s may be the start of a made-up key the next piece
	* of a stream goes on with: the characters a key may have at the end of s,
	* where some key starts with them and is longer.
	*/
	shapeTail(s) {
		if (this.#shapes.size === 0) return 0;
		let i = s.length;
		while (i > 0 && shapeChar(s[i - 1])) i--;
		const w = s.slice(i);
		if (w === "") return 0;
		const sorted = this.#shapeSorted ??= [...this.#shapes.keys()].sort();
		let lo = 0;
		let hi = sorted.length;
		while (lo < hi) {
			const mid = lo + hi >>> 1;
			if (sorted[mid] < w) lo = mid + 1;
			else hi = mid;
		}
		for (let j = lo; j < sorted.length && sorted[j].startsWith(w); j++) if (sorted[j].length > w.length) return w.length;
		return 0;
	}
	#addShape(shape, kind) {
		this.#shapes.set(shape, kind);
		this.#shapeSorted = void 0;
		const head = shape.slice(0, 8);
		const bucket = this.#shapeHeads.get(head);
		if (bucket) bucket.push(shape);
		else this.#shapeHeads.set(head, [shape]);
		const g = gram$1(shape, 0);
		this.#shapeBits[g >>> 5] = (this.#shapeBits[g >>> 5] | 1 << (g & 31)) >>> 0;
	}
	get(placeholder) {
		return this.#values.get(placeholder);
	}
	/** An in-memory audit snapshot, never a record or Remote payload. Strings are shared, not copied. */
	trueforms() {
		return [...this.#values].map(([placeholder, value]) => [value, placeholder]);
	}
	/** The kinds a placeholder has been made for. */
	kinds() {
		return this.#kinds;
	}
	/** Where s has a known value whose kind `covers` takes; where two start at one place, the longer. */
	knownSpans(s, covers) {
		if (this.#known.size === 0 || s.length < 8) return [];
		const out = [];
		for (let i = 0; i + 8 <= s.length; i++) {
			const g = gram$1(s, i);
			if ((this.#bits[g >>> 5] >>> (g & 31) & 1) === 0) continue;
			let best;
			for (const len of INDEX_LENGTHS) {
				if (i + len > s.length) continue;
				const bucket = this.#known.get(s.slice(i, i + len));
				if (!bucket) continue;
				for (const k of bucket) {
					if (!covers(k.kind)) continue;
					if (best && k.v.length <= best.v.length || !s.startsWith(k.v, i) || !standsAlone(k.kind, s, i, i + k.v.length)) continue;
					best = k;
				}
			}
			if (best) {
				out.push({
					start: i,
					end: i + best.v.length,
					kind: best.kind
				});
				i += best.v.length - 1;
			}
		}
		return out;
	}
	#addKnown(p, kind, v) {
		if (kind === "TERM" || v.length < 8) return;
		const have = this.#byValue.get(v);
		if (have !== void 0) {
			if (p < have.p) {
				have.p = p;
				have.kind = kind;
			}
			return;
		}
		const k = {
			v,
			p,
			kind
		};
		this.#byValue.set(v, k);
		const head = v.slice(0, indexLen(v));
		const bucket = this.#known.get(head);
		if (bucket) bucket.push(k);
		else this.#known.set(head, [k]);
		const g = gram$1(v, 0);
		this.#bits[g >>> 5] = (this.#bits[g >>> 5] | 1 << (g & 31)) >>> 0;
	}
	#makeRoom() {
		if (this.#values.size < this.maxValues) return;
		let drop = Math.floor(this.#values.size / 2);
		for (const k of this.#values.keys()) {
			if (drop-- <= 0) break;
			this.#values.delete(k);
		}
		this.#known = /* @__PURE__ */ new Map();
		this.#byValue = /* @__PURE__ */ new Map();
		this.#bits.fill(0);
		const shapes = this.#shapes;
		this.#shapes = /* @__PURE__ */ new Map();
		this.#shapeHeads = /* @__PURE__ */ new Map();
		this.#shapeBits.fill(0);
		this.#shapeSorted = void 0;
		for (const [p, v] of this.#values) {
			const shapeKind = shapes.get(p);
			if (shapeKind !== void 0) this.#addShape(p, shapeKind);
			this.#addKnown(p, shapeKind ?? kindOf(p), v);
		}
	}
};
// src/gateway/redact/cookie.ts
/** The shortest value masked, as for a known value (MIN_KNOWN): lang=zh and _gat=1 stay. */
const MIN_VALUE = 8;
/** High-value cookies, masked wherever NAME=value is written (dsh_auth: dsh-auth-gateway's login cookie). */
const COOKIE_NAMES = [
	"BDUSS",
	"BDUSS_BFESS",
	"STOKEN",
	"PTOKEN",
	"JSESSIONID",
	"PHPSESSID",
	"ASP.NET_SessionId",
	"connect.sid",
	"sessionid",
	"laravel_session",
	"_session_id",
	"dsh_auth"
];
const DEFAULT_COOKIE_KEEP = [
	"lang",
	"locale",
	"theme",
	"tz"
];
const TOKEN$1 = /[!#$%&'*+.^_`|~0-9A-Za-z-]/;
/** Where a value ends: a pair's ;, a space, a quote, a backslash (an escaped quote in JSON text). */
const VALUE_END = ";	\n\r \"'`\\";
/** Where an unquoted cookie string ends: its line's end or a quote around it. */
const REGION_END = "\n\r\"'`\\";
/** Where a named cookie's value ends: as a pair's does, or at a query's & or markup. */
const NAMED_END = ";	\n\r \"'`\\&<>,";
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/**
* Where the next of some characters is in one string, remembered: asked again
* from a later place that is not past the one found, the answer is the same.
* A text with a cookie field on every line asks from each of them, and
* scanning to the end each time was quadratic.
*/
var Next = class {
	#s;
	#memo = /* @__PURE__ */ new Map();
	constructor(s) {
		this.#s = s;
	}
	/** s.indexOf(needle, i), or s.length where there is none. */
	index(needle, i) {
		return this.#find(`=${needle}`, i, () => {
			const at = this.#s.indexOf(needle, i);
			return at < 0 ? this.#s.length : at;
		});
	}
	/** The first place at or after i whose character is one of `set`, or s.length. */
	any(set, i) {
		return this.#find(`[${set}`, i, () => {
			let k = i;
			while (k < this.#s.length && !set.includes(this.#s[k])) k++;
			return k;
		});
	}
	#find(key, i, scan) {
		const m = this.#memo.get(key);
		if (m && i >= m[0] && i <= m[1]) return m[1];
		const at = scan();
		this.#memo.set(key, [i, at]);
		return at;
	}
};
/** The value s[a:b] of cookie `name`, masked unless kept or short; an outer pair of double quotes stays. */
function value(c, name, a, b) {
	if (c.s[a] === "\"" && b - a >= 2 && c.s[b - 1] === "\"") {
		a++;
		b--;
	}
	if (b - a < MIN_VALUE || c.keep.has(name.toLowerCase())) return;
	c.out.push({
		start: a,
		end: b,
		kind: "COOKIE",
		by: "cookie",
		head: name
	});
}
/**
* The first place at or after `i` that ends a value: a character of `set`, or
* a backslash only where it escapes a quote. A backslash before anything else
* (a JSON escape the text kept, \u003c) is part of the value, not its end.
*/
function endsAt(c, set, i) {
	let at = c.next.any(set, i);
	while (at < c.s.length && c.s[at] === "\\") {
		if (c.s[at + 1] === "\"" || c.s[at + 1] === "'") return at;
		at = c.next.any(set, at + 1);
	}
	return at;
}
/**
* The pairs of a cookie string in s[from:to] (a Cookie: header's, curl -b's):
* name=value; name=value … until a piece that is no pair (the prose after
* it). `first` takes only the first, as Set-Cookie's attributes are no
* cookies. Where it stopped reading.
*/
function pairs(c, from, to, first) {
	const s = c.s;
	let i = from;
	while (i < to) {
		while (i < to && (s[i] === " " || s[i] === "	" || s[i] === ";")) i++;
		const ns = i;
		while (i < to && TOKEN$1.test(s[i]) && s[i] !== "'") i++;
		if (i === ns || s[i] !== "=") break;
		const name = s.slice(ns, i);
		const vs = ++i;
		if (s[i] === "\"") {
			const q = c.next.index("\"", i + 1);
			i = q < to ? q + 1 : to;
		} else i = Math.min(endsAt(c, VALUE_END, i), to);
		value(c, name, vs, i);
		if (first) break;
	}
	return i;
}
/** The end of an unquoted cookie string that starts at s[i]. */
function regionEnd(c, i) {
	return endsAt(c, REGION_END, i);
}
/** The end of the quoted string whose opening quote ends at s[i-1]: its closing quote (`quote`, \" for \"), or the line's end. */
function quotedEnd(c, i, quote) {
	return Math.min(c.next.index(quote, i), c.next.index("\n", i));
}
/**
* The end of the object whose `{` is s[i]: the `}` that matches it, or -1 where
* it is not closed within the cap. A `}` inside a quoted value is no end, and a
* quote may be written escaped (\"…\", a JSON string holding JSON).
*
* A slice cut at the cap is no object: a diff's hunk often opens a `{` whose
* `}` is not in the text, and the slice then runs through the code after it.
* Reading that code's `'name' : 'value'` pairs as cookies put its strings in
* the value table, which masked them as cookie values in every request after
* (docs/adr/0010).
*/
function objectEnd(c, i) {
	const s = c.s;
	const cap = Math.min(s.length, i + 4096);
	let depth = 0;
	let k = i;
	while (k < cap) {
		const ch = s[k];
		if (ch === "\"" || ch === "'") {
			const q = c.next.index(ch, k + 1);
			k = q < cap ? q + 1 : cap;
			continue;
		}
		if (ch === "{") depth++;
		else if (ch === "}" && --depth === 0) return k;
		k++;
	}
	return -1;
}
/**
* A name starts where a run of name characters does, and is at most 64 of
* them on each side of cookie: tried from every place in a long run, the
* pattern read the rest of it each time.
*/
const NAMED_FIELD = /(?<![A-Za-z0-9_.$-])([A-Za-z0-9_.$-]{0,64}cookies?[A-Za-z0-9_$-]{0,64})(\\?["'])?[ \t]*[:=][ \t]*/gi;
const DICT_PAIR = /\\?["']([^"'\\\n]{1,128})\\?["'][ \t]*:[ \t]*\\?["']([^"'\\\n]*)\\?["']/dg;
/** A field whose name has cookie in it: Cookie: …, Set-Cookie: …, "cookie": "…", BAIDU_COOKIE=…, document.cookie = "…", cookies={"BDUSS": "…"}. */
function namedFields(c) {
	const s = c.s;
	let read = 0;
	for (const m of s.matchAll(NAMED_FIELD)) {
		if (m.index < read) continue;
		const first = m[1].toLowerCase().endsWith("set-cookie");
		let i = m.index + m[0].length;
		if (s[i] === "{") {
			const end = objectEnd(c, i);
			if (end < 0) {
				read = i + 1;
				continue;
			}
			const body = s.slice(i, end);
			if (isCookieObject(body)) cookieObject(c, body, i, true);
			else for (const d of body.matchAll(DICT_PAIR)) {
				const g = d.indices[2];
				value(c, d[1], i + g[0], i + g[1]);
			}
			read = end;
			continue;
		}
		let quote = "";
		if (s[i] === "\\" && (s[i + 1] === "\"" || s[i + 1] === "'")) quote = s.slice(i, i + 2);
		else if (s[i] === "\"" || s[i] === "'" || s[i] === "`") quote = s[i];
		i += quote.length;
		read = pairs(c, i, quote ? quotedEnd(c, i, quote) : regionEnd(c, i), first);
	}
}
const CURL_COOKIE = /(?:^|\s)(?:-b|--cookie)(?:[ \t]+|=)(\\?["'])?/g;
/** curl -b 'a=…; b=…' and --cookie '…'; an argument with no = is a cookie file's name. */
function curlCookies(c) {
	const s = c.s;
	for (const m of s.matchAll(CURL_COOKIE)) {
		const quote = m[1] ?? "";
		const i = m.index + m[0].length;
		const end = quote ? quotedEnd(c, i, quote) : (() => {
			let k = i;
			while (k < s.length && !/\s/.test(s[k])) k++;
			return k;
		})();
		if (!s.slice(i, end).includes("=")) continue;
		pairs(c, i, end, false);
	}
}
const COOKIES_TXT = /^(?:#HttpOnly_)?[^\t\n#][^\t\n]*\t(?:TRUE|FALSE)\t[^\t\n]*\t(?:TRUE|FALSE)\t\d+\t([^\t\n]+)\t([^\t\r\n]*)/gm;
/** A Netscape cookies.txt line: seven columns split by tabs, the seventh the value. */
function cookiesTxt(c) {
	for (const m of c.s.matchAll(COOKIES_TXT)) {
		const v = m[2];
		const end = m.index + m[0].length;
		value(c, m[1], end - v.length, end);
	}
}
const FLAT_OBJECT = /\{[^{}]{1,4000}\}/g;
const OBJ_FIELD = /\\?"(name|value|domain|httpOnly)\\?"[ \t]*:[ \t]*(\\?"([^"\\\n]*)\\?"|true|false)/dgi;
/** A cookie object's own fields, by the names they have whether or not their value is a literal ({\"name\":name). */
const OBJ_NAME = /\\?["']name\\?["'][ \t]*:/i;
const OBJ_VALUE = /\\?["']value\\?["'][ \t]*:/i;
/**
* Whether a text reads as a cookie object (Playwright storageState, HAR, a
* browser extension's) and not as a dict of cookies by name: it has a name and
* a value field, and those are the object's own, no cookie's (docs/adr/0010).
*/
function isCookieObject(text) {
	return OBJ_NAME.test(text) && OBJ_VALUE.test(text);
}
/**
* Masks what an object writes of its cookie: the `value`, and nothing else —
* a `domain`, `path` or `expires` is no cookie and stays (docs/adr/0010). A
* HAR header object {"name": "Cookie", "value": "…"} is a Cookie: line, and one
* named Set-Cookie is a Set-Cookie: line. `named` says the object was found
* under a cookie's name, where a name and a value alone are enough. False where
* the object writes no value this can mask.
*/
function cookieObject(c, text, base, named = false) {
	let name;
	let val;
	let cookieish = false;
	for (const f of text.matchAll(OBJ_FIELD)) {
		const key = f[1].toLowerCase();
		if (key === "domain" || key === "httponly") cookieish = true;
		if (f[3] === void 0) continue;
		if (key === "name") name = f[3];
		if (key === "value") {
			const g = f.indices[3];
			val = [base + g[0], base + g[1]];
		}
	}
	if (name === void 0 || !val) return false;
	const lower = name.toLowerCase();
	if (lower === "cookie" || lower === "set-cookie") pairs(c, val[0], val[1], lower === "set-cookie");
	else if (cookieish || named) value(c, name, val[0], val[1]);
	else return false;
	return true;
}
/**
* A cookie as an export writes it (Playwright storageState, HAR, a browser
* extension's): an object with name and value, and domain or httpOnly. A
* HAR header object {"name": "Cookie", "value": "…"} is a Cookie: line.
*/
function cookieObjects(c) {
	for (const o of c.s.matchAll(FLAT_OBJECT)) if (isCookieObject(o[0])) cookieObject(c, o[0], o.index);
}
function namedCookies(c, plan) {
	const s = c.s;
	let read = 0;
	for (const m of s.matchAll(plan.named)) {
		if (m.index < read) continue;
		const vs = m.index + m[0].length;
		let i = vs;
		if (m[0].endsWith("=") && s[i] === "\"") i = Math.min(c.next.index("\"", i + 1) + 1, s.length);
		else i = endsAt(c, NAMED_END, i);
		value(c, m[1], vs, i);
		read = i;
	}
}
const planFor = (options) => {
	const names = [...COOKIE_NAMES, ...(options?.names ?? []).map((n) => n.trim()).filter((n) => n !== "")];
	return {
		names,
		keep: new Set((options?.keep ?? DEFAULT_COOKIE_KEEP).map((n) => n.trim().toLowerCase())),
		named: new RegExp(`(?:^|[^A-Za-z0-9_.-])(${names.map(escapeRe).join("|")}|__Secure-[A-Za-z0-9_.-]+|__Host-[A-Za-z0-9_.-]+)(?:=|\\\\?["'][ \\t]*:[ \\t]*\\\\?["'])`, "g")
	};
};
/** Plans by the options they were made for: a masker keeps one set for its whole run. */
const plans = /* @__PURE__ */ new WeakMap();
const planless = planFor(void 0);
function planOf(options) {
	if (options === void 0) return planless;
	let plan = plans.get(options);
	if (plan === void 0) {
		plan = planFor(options);
		plans.set(options, plan);
	}
	return plan;
}
/** Where `s` has a cookie's value: by its context, then by its name. */
function cookieSpans(s, options, lower) {
	const plan = planOf(options);
	const names = plan.names;
	const c = {
		s,
		keep: plan.keep,
		out: [],
		next: new Next(s)
	};
	const l = lower();
	if (l.includes("cookie")) {
		namedFields(c);
		if (/(?:-b|--cookie)/.test(s)) curlCookies(c);
	} else if (/\s-b[ \t=]/.test(s)) curlCookies(c);
	if (s.includes("	TRUE	") || s.includes("	FALSE	")) cookiesTxt(c);
	if (l.includes("\"value") || l.includes("\\\"value")) cookieObjects(c);
	if (names.some((n) => s.includes(n)) || s.includes("__Secure-") || s.includes("__Host-")) namedCookies(c, plan);
	return c.out;
}
// src/gateway/redact/find.ts
/**
* Finding values in one string (magpie redact.go `mask`, before `apply`):
* the rules, the user's words, the values known from before, and the
* checks that drop a find by where it sits.
*/
/**
* How much of a value a hint keeps, so a human can tell which one it was and
* check the masking against the value: by the length of what follows any
* public prefix, a few characters at the start and, once it is long enough
* to spare them, a couple at the end. Never more than `hintMax` allows.
*/
function hintSpan(len) {
	if (len < 6) return {
		keep: 1,
		tail: 0
	};
	if (len < 10) return {
		keep: 2,
		tail: 0
	};
	if (len < 16) return {
		keep: 3,
		tail: 1
	};
	return {
		keep: 4,
		tail: 2
	};
}
/**
* The most characters of `len` (after any public prefix) a hint may show: at
* least max(4, half of them) stay hidden, so a short value is never shown
* whole or nearly whole (docs/adr/0019).
*/
function hintMax(len) {
	return Math.max(0, len - Math.max(4, Math.ceil(len / 2)));
}
/** s with its ASCII letters in lower case, as long as s, so a place in one is the same place in the other. */
function lowerASCII(s) {
	return s.replace(/[A-Z]+/g, (c) => c.toLowerCase());
}
/**
* Whether r's value at s[a:b] is one it masks: nothing it may not touch
* beside it, and its checks pass. The span and the value checks (length,
* template, algorithm, `r.ok`) read `s`, the rule view; only `r.at` reads
* `context`, which is the decoded text when `push` trimmed an escaped opening
* quote and `s` otherwise. When they differ they are equal in length and
* position, so an offset in one names the same place in the other.
*/
function takes(r, s, a, b, context) {
	if (b <= a) return false;
	if (r.bound && (a > 0 && r.bound.includes(s[a - 1]) || b < s.length && r.bound.includes(s[b]))) return false;
	if (r.cat === "secret") {
		const v = s.slice(a, b);
		if (v.length < 8 || !notATemplate(v) || algorithmValue(v)) return false;
	}
	if (r.ok && !r.ok(s.slice(a, b))) return false;
	return !r.at || r.at(context, a, b);
}
function push(r, s, m, out, view) {
	const g = m.length > 1 ? m.indices?.[1] : void 0;
	let a = g ? g[0] : m.index;
	let b = g ? g[1] : m.index + m[0].length;
	const prefix = s.slice(m.index, a);
	const prose = r.field === "credential" && /\b(?:is|equals)(?:[ \t]+|[ \t]*[:：][ \t]*)["']?$/i.test(prefix);
	const assignment = /[:=][ \t]*$/.test(prefix) || prose;
	const opening = view && s[a] === IN_VALUE && view.text[a] === "\"" && assignment;
	if (opening) {
		a++;
		let closed = false;
		for (let i = a; i < b; i++) {
			if (view.text[i] === "\\") {
				i++;
				continue;
			}
			if (view.text[i] === "\"") {
				b = i;
				closed = true;
				break;
			}
		}
		if (!closed && view.text[b] !== "\"") return;
	} else if (prose && /["']$/.test(prefix) && s[b] !== prefix.at(-1)) return;
	if (takes(r, s, a, b, opening ? view.text : s)) out.push({
		start: a,
		end: b,
		kind: r.kind,
		by: "rule",
		...r.field ? { field: r.field } : {}
	});
}
/** The values r finds in s; `lower` is lowerASCII(s), made once for all the rules. */
function ruleSpans(r, s, lower, view) {
	if (r.markers && !r.markers.some((m) => s.includes(m))) return [];
	const out = [];
	if (r.fold) {
		const l = lower();
		if (!r.fold.some((m) => l.includes(m))) return [];
		if (r.anchor) {
			const tried = /* @__PURE__ */ new Set();
			for (const f of r.fold) for (let at = l.indexOf(f); at >= 0; at = l.indexOf(f, at + 1)) {
				const from = r.anchor(s, at);
				if (from < 0 || tried.has(from)) continue;
				tried.add(from);
				r.re.lastIndex = from;
				const m = r.re.exec(s);
				if (m) push(r, s, m, out, view);
			}
			return out;
		}
	}
	for (const m of s.matchAll(r.re)) push(r, s, m, out, view);
	return out;
}
/** Separators a word is written with: 星海 支付 / 星海-支付 / XinghaiPay / xinghai_pay are one word. */
const WORD_GAP = /[\s\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\-_./\\·・•]/;
/** Fold `s` for word matching: drop gap characters, NFKC and lower-case; keep where each folded code point came from. */
function foldTerm(s) {
	const chars = [];
	const from = [];
	const to = [];
	let i = 0;
	for (const cp of s) {
		const start = i;
		i += cp.length;
		if (WORD_GAP.test(cp)) continue;
		for (const ch of cp.normalize("NFKC").toLowerCase()) {
			chars.push(ch);
			from.push(start);
			to.push(i);
		}
	}
	return {
		text: chars.join(""),
		from,
		to
	};
}
/**
* Where s has one of the user's words: case-folded (NFKC) and across the
* separators it is written with, so 星海-支付, 星海 支付, XinghaiPay and
* xinghai_pay all match the word 星海支付 / Xinghai Pay. Still a literal match
* with no word boundary. A variant carries `term` (the dictionary word) so it
* gets that word's placeholder and comes back as the word as written.
*/
function wordSpans(s, words) {
	const out = [];
	let folded;
	for (const raw of words) {
		const w = raw.trim();
		const word = foldTerm(w);
		if (word.text.length < 2) continue;
		folded ??= foldTerm(s);
		if (folded.text.length === 0) continue;
		for (let at = folded.text.indexOf(word.text); at >= 0; at = folded.text.indexOf(word.text, at + word.text.length)) out.push({
			start: folded.from[at],
			end: folded.to[at + word.text.length - 1],
			kind: "TERM",
			by: "word",
			term: w
		});
	}
	return out;
}
/** What a named secret's value has, beside the quote and the backslash an escape wrote in JSON text. */
const VALUE_CH = /[A-Za-z0-9_\-./+=~!@#%^&*]/;
const ESCAPED = {
	"\"": "\"",
	"\\": "\\",
	"/": "/",
	b: "\b",
	f: "\f",
	n: "\n",
	r: "\r",
	t: "	"
};
/** What an escaped quote or backslash reads as where the rules are read, so one inside a value does not end it. */
const IN_VALUE = "~";
/**
* `raw`, JSON text (a tool call's arguments), with its escapes read: \/ as /,
* \u0026 as &, \n as a line break. The finders read a value as the tool will
* get it, so a key, a known value or a word written with escapes is found
* whole, and none starts or ends inside an escape. An escape JSON has not is
* left as written.
*/
function decodedView(raw) {
	const text = [];
	const match = [];
	const at = [];
	let last = 0;
	let i = raw.indexOf("\\");
	while (i >= 0 && i + 1 < raw.length) {
		const c = raw[i + 1];
		let d = ESCAPED[c];
		let n = 2;
		if (c === "u" && /^[0-9a-fA-F]{4}$/.test(raw.slice(i + 2, i + 6))) {
			d = String.fromCharCode(parseInt(raw.slice(i + 2, i + 6), 16));
			n = 6;
		}
		if (d === void 0) {
			i = raw.indexOf("\\", i + 2);
			continue;
		}
		const literal = raw.slice(last, i);
		text.push(literal, d);
		match.push(literal, (d === "\"" || d === "\\") && VALUE_CH.test(raw[i + n] ?? "") ? IN_VALUE : d);
		for (let k = last; k <= i; k++) at.push(k);
		last = i + n;
		i = raw.indexOf("\\", last);
	}
	const tail = raw.slice(last);
	text.push(tail);
	match.push(tail);
	for (let k = last; k <= raw.length; k++) at.push(k);
	return {
		text: text.join(""),
		match: match.join(""),
		at: Int32Array.from(at)
	};
}
/**
* `found` in the decoded view, as places in the raw text. A match that opens
* on a quote an escape wrote leaves that quote outside it: the quote belongs
* to the text, not to the value.
*/
function inRaw(raw, view, found) {
	return found.map((f) => {
		let start = view.at[f.start];
		if (raw[start] === "\\" && raw[start + 1] === "\"" && VALUE_CH.test(raw[start + 2] ?? "")) start = view.at[f.start + 1] ?? start;
		return {
			...f,
			start,
			end: view.at[f.end]
		};
	});
}
function isSpace(c) {
	return c === " " || c === "	" || c === "\n" || c === "\r";
}
/** s[a:b], JSON text outside its strings, is all of one bare value, with the , } or ] that ends it after it. */
function bareValue(s, a, b) {
	if (a >= b || /[ \t\r\n{}[\]",:]/.test(s.slice(a, b))) return false;
	let i = a - 1;
	while (i >= 0 && isSpace(s[i])) i--;
	let k = b;
	while (k < s.length && isSpace(s[k])) k++;
	return i >= 0 && ":[,".includes(s[i]) && (k === s.length || ",}]".includes(s[k]));
}
/**
* `found`, for s JSON text (a tool call's arguments), with each value inside
* the one string it starts in, so the arguments stay JSON: masked over a
* quote, a vendor turns away every turn that replays the call (magpie
* `inStrings`). A whole bare value is kept and goes in quoted.
*/
function inStrings(s, found) {
	if (found.length === 0) return found;
	try {
		JSON.parse(s);
	} catch {
		return found;
	}
	const where = new Int32Array(s.length);
	let n = 0;
	for (let i = 0; i < s.length; i++) {
		if (s[i] !== "\"") continue;
		n++;
		let j = i + 1;
		for (; j < s.length && s[j] !== "\""; j++) {
			where[j] = n;
			if (s[j] === "\\" && j + 1 < s.length) where[++j] = n;
		}
		i = j;
	}
	const out = [];
	for (const f of found) {
		if (f.kind === "PRIVATE_KEY" && s[f.start] === "[" && s[f.end - 1] === "]") {
			const membership = where[f.start];
			let same = true;
			for (let i = f.start; i < f.end; i++) if (where[i] !== membership) {
				same = false;
				break;
			}
			if (same) out.push({
				...f,
				bare: membership === 0
			});
			continue;
		}
		let a = f.start;
		while (a < f.end && where[a] === 0) a++;
		if (a === f.end) {
			if (bareValue(s, f.start, f.end)) out.push({
				...f,
				bare: true
			});
			continue;
		}
		let b = a;
		while (b < f.end && where[b] === where[a]) b++;
		out.push({
			...f,
			start: a,
			end: b
		});
	}
	return out;
}
/**
* A text sent before goes again as it went (magpie known.go `sentSpans`):
* the known values found in it the first time it was masked for a host are
* the ones masked in it there from then on. An agent sends its whole
* conversation every turn and a vendor caches it by its bytes; a value that
* became known later, masked again in every earlier message, changed the
* prefix and the cache was written whole instead of read. Masking it there
* keeps nothing from the vendor: the text went to it as written. What is
* remembered is a hash of the host, the options and the text, and the
* places; nothing of a value.
*/
var SentMemo = class SentMemo {
	static ENTRIES = 65536;
	#cur = /* @__PURE__ */ new Map();
	#old = /* @__PURE__ */ new Map();
	spans(route, options, s, find) {
		const k = createHash("sha256").update(route).update("\0").update(options).update("\0").update(s).digest("base64");
		let sp = this.#cur.get(k);
		if (!sp) {
			sp = this.#old.get(k);
			if (sp) this.#add(k, sp);
		}
		if (sp) return sp;
		sp = find();
		this.#add(k, sp);
		return sp;
	}
	#add(k, sp) {
		if (this.#cur.size >= SentMemo.ENTRIES) {
			this.#old = this.#cur;
			this.#cur = /* @__PURE__ */ new Map();
		}
		this.#cur.set(k, sp);
	}
};
/**
* As much of a value as a record may keep (magpie `Hint`, widened in
* docs/adr/0019): a vendor key's prefix (sk-, ghp_, AKIA) and a few
* characters after it, a couple of characters at the end once the value is
* long enough, and how many characters it has. Two keys of one kind are told
* apart, and a masked value is recognizable as the one that was there
* (sk-proj-g6sx…3QaZ), while most of it never leaves the mask: of what follows
* the prefix, at least max(4, half) characters stay hidden.
*/
function hint(kind, v, personal) {
	const chars = [...v];
	const len = chars.length;
	if (len < 2) return {
		head: "",
		len
	};
	if (personal || kind === "TERM") return {
		head: hintMax(len) >= 1 ? chars[0] : "",
		len
	};
	const prefix = [...publicHead(kind, v)].length;
	const rest = len - prefix;
	let { keep, tail } = hintSpan(rest);
	const max = hintMax(rest);
	if (keep + tail > max) tail = Math.max(0, max - keep);
	if (keep > max) keep = max;
	const head = chars.slice(0, prefix + keep).join("");
	return tail > 0 ? {
		head,
		tail: chars.slice(-tail).join(""),
		len
	} : {
		head,
		len
	};
}
// src/gateway/redact/personal.ts
/**
* Checks for the PASSWORD rule's URLs and for personal data (EMAIL, PHONE,
* ID_CARD, BANK_CARD), by magpie's semantics (redact.go, phone.go).
*/
const isAlpha = (c) => c !== void 0 && /[A-Za-z]/.test(c);
const isAlnum = (c) => c !== void 0 && /[A-Za-z0-9]/.test(c);
/**
* The password at s[a:b], in a URL's user:password@, is hidden by masking
* it: it is not also written elsewhere in the same URL, as its user name or
* a part of its host or path (postgres:postgres@…, a test database whose
* one word is the user, the password and the database). Masked, that word
* became known and went masked everywhere else for the rest of the run.
*/
function hiddenInURL(s, a, b) {
	const pw = s.slice(a, b);
	const i = s.lastIndexOf("//", a);
	if (i < 0 || s[a - 1] !== ":") return true;
	if (s.slice(i + 2, a - 1) === pw) return false;
	let end = b + 1;
	while (end < s.length && !" 	\r\n\"'<>`\\)]}".includes(s[end])) end++;
	if (b + 1 > end) return true;
	return !s.slice(b + 1, end).split(/[/:.?#&=;,@]/).some((part) => part === pw);
}
/** s[a] is inside a URL's authority, after its scheme:// and before the host. */
function inUserinfo(s, a) {
	let i = a;
	while (i > 0 && !" 	\r\n/?#\"'<>@`".includes(s[i - 1])) i--;
	if (i < 3 || s[i - 1] !== "/" || s[i - 2] !== "/" || s[i - 3] !== ":") return false;
	const j = i - 3;
	let k = j;
	while (k > 0 && (isAlnum(s[k - 1]) || "+.-".includes(s[k - 1]))) k--;
	while (k < j && !isAlpha(s[k])) k++;
	return k < j;
}
/** Where an email can be: not in a URL's userinfo, and with no dot touching it that makes it part of a longer name. */
function emailAt(s, a, b) {
	if (a > 0 && s[a - 1] === ".") return false;
	if (b + 1 < s.length && s[b] === "." && "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-".includes(s[b + 1])) return false;
	return !inUserinfo(s, a);
}
const LINKER_WORDS = /* @__PURE__ */ new Set([
	"plt",
	"got",
	"sec",
	"iplt",
	"igot"
]);
const DOC_FILES = new Set("agents.md claude.md gemini.md readme.md skill.md changelog.md contributing.md license.md lessons.md todo.md copilot-instructions.md crush.md qwen.md iflow.md warp.md".split(" "));
const LOCAL_TLDS = /* @__PURE__ */ new Set([
	"local",
	"internal",
	"lan",
	"corp",
	"home",
	"intranet",
	"localdomain"
]);
/**
* Generic top-level domains mail is commonly sent to. magpie asks the public
* suffix list; this gateway carries no copy of it, so a two-letter country
* code, one of these, or a label in another script counts. A module's
* attribute after a name (x@pytest.fixture) ends in none of them.
*/
const MAIL_TLDS = new Set("com net org edu gov mil int info biz name pro mobi asia tel travel jobs museum coop aero cat io ai dev app co me tv cc xyz top site online tech cloud email mail store shop blog live news life world today space website club vip work ltd group team company network page link digital agency studio design media global solutions services center zone one fun icu wang ren art bot inc law llc gmbh family games".split(" "));
const FILE_EXT = new Set("jpg jpeg png gif webp svg heic heif avif bmp tif tiff ico icns pdf svgz apng jxl psd eps lottie mp4 m4v webm mkv avi mp3 m4a wav ogg flac aac ttf otf woff woff2 eot json yaml yml toml xml txt csv tsv log html htm css scss less js mjs cjs jsx ts tsx doc docx xls xlsx ppt pptx gz tgz tar rar 7z dmg".split(" "));
const SCALE_EXT = /* @__PURE__ */ new Set([
	"zip",
	"mov",
	"md",
	"map"
]);
function mailTLD(tld) {
	if (LOCAL_TLDS.has(tld) || MAIL_TLDS.has(tld)) return true;
	if (/^[a-z]{2}$/.test(tld)) return true;
	return /[^\x00-\x7f]/.test(tld);
}
function mailHost(local, host) {
	if (local.endsWith("@") || !host.includes(".") || host.replace(/^\.+|\.+$/g, "") !== host) return false;
	let linker = true;
	for (const l of host.split(".")) {
		if (l === "" || /[\x00-\x2c\x2e-\x2f\x3a-\x60\x7b-\x7f]/.test(l)) return false;
		if (!LINKER_WORDS.has(l)) linker = false;
	}
	return !linker;
}
function fileHost(host) {
	const dot = host.lastIndexOf(".");
	const ext = host.slice(dot + 1);
	return FILE_EXT.has(ext) || dot > 0 && SCALE_EXT.has(ext) && /^[0-9]+(?:\.[0-9]+)?x$/.test(host.slice(0, dot));
}
/** Whether v, matched as an address, is someone's: not git@ (a host's SSH user), a file (icon@2x.png), a doc's name or an example domain. */
function realEmail(v) {
	const at = v.lastIndexOf("@");
	if (v.slice(0, at).toLowerCase() === "git") return false;
	const host = v.slice(at + 1).toLowerCase();
	if (!mailHost(v.slice(0, at), host)) return false;
	if (fileHost(host) || DOC_FILES.has(host) || !mailTLD(host.slice(host.lastIndexOf(".") + 1))) return false;
	for (const fake of [
		"example.com",
		"example.org",
		"example.net",
		"localhost",
		".test",
		".invalid",
		".example"
	]) if (host === fake.replace(/^\./, "") || host.endsWith(fake)) return false;
	return !host.startsWith("noreply") && !v.includes("noreply@");
}
/** A mainland resident ID's check digit. */
function chineseID(v) {
	const w = [
		7,
		9,
		10,
		5,
		8,
		4,
		2,
		1,
		6,
		3,
		7,
		9,
		10,
		5,
		8,
		4,
		2
	];
	let sum = 0;
	for (let i = 0; i < 17; i++) sum += (v.charCodeAt(i) - 48) * w[i];
	return v.slice(17).toUpperCase() === "10X98765432"[sum % 11];
}
/** A card number's Luhn check, over 15 to 19 digits. */
function luhn(v) {
	const ds = [...v].filter((c) => c >= "0" && c <= "9").map(Number);
	if (ds.length < 15 || ds.length > 19) return false;
	let sum = 0;
	for (let i = 0; i < ds.length; i++) {
		let d = ds[ds.length - 1 - i];
		if (i % 2 === 1) {
			d *= 2;
			if (d > 9) d -= 9;
		}
		sum += d;
	}
	return sum % 10 === 0;
}
const PHONE_WORDS$1 = /* @__PURE__ */ new Set([
	"phone",
	"phones",
	"mobile",
	"mobiles",
	"tel",
	"telephone",
	"cell",
	"cellphone",
	"contact",
	"contacts",
	"whatsapp",
	"sms",
	"msisdn",
	"fax"
]);
const PHONE_MARKS$1 = [
	"手机",
	"电话",
	"電話",
	"联系",
	"聯繫",
	"联络"
];
const ID_WORDS = [
	"order",
	"id",
	"uid",
	"no",
	"no.",
	"#",
	"number",
	"ticket",
	"invoice",
	"订单",
	"订单号",
	"单号",
	"编号",
	"流水号",
	"工单",
	"工单号",
	"运单号",
	"快递单号",
	"订单编号",
	"交易号",
	"序号",
	"账单号",
	"id号"
];
const isCJK = (c) => c >= "一" && c <= "鿿";
function nameStart(s, i) {
	let j = i;
	while (j > 0) {
		const c = s[j - 1];
		if (!("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.-".includes(c) || isCJK(c))) break;
		j--;
	}
	return j;
}
function phoneName(name) {
	return nameWords(name).some((w) => PHONE_WORDS$1.has(w)) || PHONE_MARKS$1.some((m) => name.includes(m));
}
/** The name of the field whose value starts at s[a] (JSON, k=v, YAML, SQL, an XML element), and the word before it. */
function fieldName(s, a) {
	let i = a;
	while (i > 0 && " 	\"'".includes(s[i - 1])) i--;
	if (i > 0 && s[i - 1] === ">") {
		const from = Math.max(0, i - 65);
		const k = s.slice(from, i - 1).lastIndexOf("<");
		if (k < 0) return void 0;
		let tag = s.slice(from + k + 1, i - 1);
		const sp = tag.search(/[ \t]/);
		if (sp >= 0) tag = tag.slice(0, sp);
		if (tag === "" || [...tag].some((c) => !"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.:-".includes(c))) return void 0;
		return {
			name: tag,
			prev: ""
		};
	}
	if (i > 0 && (s[i - 1] === ":" || s[i - 1] === "=" || s[i - 1] === "：")) i--;
	else return void 0;
	while (i > 0 && " 	\"'".includes(s[i - 1])) i--;
	const j = nameStart(s, i);
	if (j === i) return void 0;
	let name = s.slice(j, i);
	const chars = [...name];
	if (chars.length > 6 && chars.some(isCJK)) name = chars.slice(-6).join("");
	let prev = "";
	if (j >= 2 && s[j - 1] === " " && s[j - 2] !== " ") prev = s.slice(nameStart(s, j - 1), j - 1);
	return {
		name,
		prev
	};
}
/**
* The PHONE rule's s[a:b] is a phone, not an id of the same form (order_id
* 13800138000, 订单号 13912345678): with +86 it is one anywhere; as a field's
* value only under a phone's name; in prose unless an id's word is right
* before it.
*/
function phoneAt(s, a, b) {
	if (b - a > 11) return true;
	const f = fieldName(s, a);
	if (f) return phoneName(f.name) || f.prev !== "" && phoneName(f.prev) || f.name.toLowerCase() === "number";
	if (a > 0 && s[a - 1] === "#") return false;
	let before = trimEnd(s.slice(Math.max(0, a - 32), a), " 	(\"'“「").toLowerCase();
	for (const c of [
		"是",
		"为",
		"為"
	]) if (before.endsWith(c)) before = trimEnd(before.slice(0, -c.length), " 	");
	for (const w of ID_WORDS) {
		if (!before.endsWith(w)) continue;
		let rest = before.slice(0, before.length - w.length);
		if (rest !== "" && w.charCodeAt(0) < 128 && /[a-z0-9_]/.test(rest[rest.length - 1])) continue;
		if (w === "no" || w === "no." || w === "number") {
			rest = trimEnd(rest, " ");
			if (phoneName(rest.slice(nameStart(rest, rest.length)))) return true;
		}
		return false;
	}
	return true;
}
// src/gateway/redact/credentials.ts
const NON_SECRET_KEYS = new Set("public pub address hash digest checksum fingerprint id ids sort cache lookup request trace nonce file path url uri name label header headers project repo repository tenant primary foreign order index partition group shard".split(" "));
/** An upper-case env key is credential context unless its words name public data or bookkeeping. */
function upperCredentialAt(s, a, b) {
	if (!namedAt(s, a, b)) return false;
	const subject = fieldWords(s, a).at(-2);
	return subject === void 0 || !NON_SECRET_KEYS.has(subject);
}
/** A tunnel credential proves its narrow JSON shape; arbitrary base64 JSON is not a token. */
function tunnelValue(value) {
	if (value.length > 1024 || !/^[A-Za-z0-9+/_-]+={0,2}$/.test(value)) return false;
	try {
		const decoded = Buffer.from(value, "base64").toString("utf8");
		const body = JSON.parse(decoded);
		if (typeof body !== "object" || body === null || Array.isArray(body)) return false;
		const o = body;
		if (typeof o.a !== "string" || !/^[a-f0-9]{32}$/i.test(o.a)) return false;
		if (typeof o.t !== "string" || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(o.t)) return false;
		if (typeof o.s !== "string" || !/^[A-Za-z0-9+/]+={0,2}$/.test(o.s)) return false;
		const secret = Buffer.from(o.s, "base64");
		return secret.length >= 8 && secret.toString("base64").replace(/=+$/, "") === o.s.replace(/=+$/, "");
	} catch (err) {
		if (err instanceof SyntaxError) return false;
		throw err;
	}
}
// src/gateway/redact/phones.ts
/** Complementary phone detection with bounded formatting and local evidence. */
const COUNTRIES = {
	"1": [10, 10],
	"7": [10, 10],
	"20": [9, 10],
	"27": [9, 9],
	"30": [10, 10],
	"31": [9, 9],
	"32": [8, 9],
	"33": [9, 9],
	"34": [9, 9],
	"39": [6, 11],
	"41": [9, 9],
	"43": [7, 13],
	"44": [10, 10],
	"45": [8, 8],
	"46": [7, 10],
	"47": [8, 8],
	"48": [9, 9],
	"49": [7, 11],
	"52": [10, 10],
	"55": [10, 11],
	"60": [8, 10],
	"61": [9, 9],
	"62": [8, 12],
	"63": [10, 10],
	"64": [8, 10],
	"65": [8, 8],
	"66": [8, 9],
	"81": [9, 10],
	"82": [8, 10],
	"84": [9, 10],
	"86": [10, 11],
	"90": [10, 10],
	"91": [10, 10],
	"351": [9, 9],
	"353": [7, 9],
	"358": [7, 10],
	"380": [9, 9],
	"420": [9, 9],
	"852": [8, 8],
	"853": [8, 8],
	"886": [8, 9],
	"971": [8, 9],
	"972": [8, 9]
};
const PHONE_WORDS = new Set("phone phones mobile mobiles tel telephone cell cellphone call contact contacts fax sms whatsapp msisdn".split(" "));
const OTHER_WORDS = new Set("id ids uid uuid guid identifier order invoice ticket transaction run trace request session job batch tracking serial reference ref account acct iban card payment receipt bill version build model timestamp date time price cost amount balance total quantity count usd eur gbp cny rmb jpy ext extension".split(" "));
const PHONE_MARKS = [
	"手机",
	"電話",
	"电话",
	"联系",
	"聯繫",
	"联络",
	"聯絡",
	"传真",
	"傳真"
];
const OTHER_MARKS = [
	"订单",
	"訂單",
	"编号",
	"編號",
	"单号",
	"單號",
	"流水",
	"工单",
	"运单",
	"账单",
	"账号",
	"帐号",
	"账户",
	"发票",
	"版本",
	"时间",
	"日期",
	"金额",
	"价格",
	"余额"
];
const digit = (c) => c !== void 0 && c >= "0" && c <= "9";
const formatChar = (c) => digit(c) || " -()	\xA0".includes(c);
/** The nearest field or prose cue wins; a distant phone label cannot bless an ID. */
function evidence(text, start) {
	const before = text.slice(Math.max(0, start - 64), start).split(/[\r\n,;{}]/).at(-1);
	let phone = -1;
	let other = -1;
	for (const m of before.matchAll(/(?<![A-Za-z0-9_.-])[A-Za-z][A-Za-z0-9_.-]{0,63}|[\u4e00-\u9fff]{1,16}|[#$€£¥￥]/g)) {
		const words = nameWords(m[0]);
		if (words.some((w) => PHONE_WORDS.has(w)) || PHONE_MARKS.some((w) => m[0].includes(w))) phone = m.index + m[0].length;
		if (words.some((w) => OTHER_WORDS.has(w)) || OTHER_MARKS.some((w) => m[0].includes(w)) || /^[#$€£¥￥]$/.test(m[0])) other = m.index + m[0].length;
		if (words.some((w) => [
			"no",
			"number",
			"num"
		].includes(w)) && (phone < 0 || m.index - phone > 24)) other = m.index + m[0].length;
	}
	if (/(?:\bx|分机|分機|转)[ \t:=.]{0,8}$/i.test(before)) other = before.length;
	return {
		phone: phone >= 0 && before.length - phone <= 24 && phone > other,
		other: other >= 0 && other >= phone
	};
}
/** Parentheses may enclose one area-code group, never an arbitrary expression. */
function groups(raw) {
	const body = raw.startsWith("+") ? raw.slice(1) : raw;
	if (!digit(body[0]) && body[0] !== "(") return void 0;
	const paren = body.match(/\([0-9]{2,4}\)/g);
	if ((body.includes("(") || body.includes(")")) && (paren?.length !== 1 || /[()]/.test(body.replace(paren[0], "")))) return void 0;
	if (/-[ \t\u00a0]*-|-[ \t\u00a0]*$|\([ \t\u00a0]|[ \t\u00a0]\)/.test(body)) return void 0;
	return body.split(/[ ()\t\u00a0-]+/).filter(Boolean);
}
function international(ds) {
	for (let n = 1; n <= 3; n++) {
		const code = ds.slice(0, n);
		const limits = COUNTRIES[code];
		if (!limits) continue;
		const national = ds.slice(n);
		if (national.length < limits[0] || national.length > limits[1] || code !== "39" && national[0] === "0") return false;
		if (code === "1") return /^[2-9]\d{2}[2-9]\d{6}$/.test(national);
		if (code === "86") return /^1[3-9]\d{9}$/.test(national) || /^[2-9]\d{9,10}$/.test(national);
		return true;
	}
	return false;
}
/** Without a country code, only familiar groupings with a nearby label qualify. */
function domestic(parts, ds) {
	const lens = parts.map((p) => p.length).join("-");
	if (/^1[3-9]\d{9}$/.test(ds)) return [
		"11",
		"3-4-4",
		"3-8"
	].includes(lens);
	if (/^0(?:10|2\d|[3-9]\d{2})[2-9]\d{6,7}$/.test(ds)) {
		const area = ds.startsWith("010") || /^02/.test(ds) ? 3 : 4;
		if (parts.length === 1 || parts[0]?.length === area) return true;
	}
	if (/^[2-9]\d{2}[2-9]\d{6}$/.test(ds) && ["3-3-4", "3-7"].includes(lens)) return true;
	if (/^0[1-9]\d{8}$/.test(ds) && lens === "2-2-2-2-2") return true;
	if (!/^0[1-9]\d{6,10}$/.test(ds) || parts.length < 2 || parts.length > 3) return false;
	const area = parts[0]?.length ?? 0;
	const subscriber = ds.length - area;
	return area >= 2 && area <= 5 && subscriber >= 6 && subscriber <= 8 && parts.slice(1).every((p) => p.length >= 3);
}
const EXTENSION_MARK = /^[ \t\u00a0]{0,8}(?:ext(?:ension)?\.?|x|分机|分機|转)(?=[ \t:=.0-9]|$)/i;
const EXTENSION_VALUE = /^[ \t\u00a0]{0,8}(?:ext(?:ension)?\.?|x|分机|分機|转)[ \t]{0,4}[:=.]?[ \t]{0,4}[0-9]{1,6}[A-Za-z]?(?![A-Za-z0-9_-])/i;
const EXTENSION_DIGITS = /^[ \t\u00a0]{0,8}(?:ext(?:ension)?\.?|x|分机|分機|转)[ \t]{0,4}[:=.]?[ \t]{0,4}[0-9]/i;
/** Extensions require an explicit marker and at most six digits. */
function extension(text, end) {
	const after = text.slice(end, end + 40);
	if (!EXTENSION_MARK.test(after)) return end;
	const match = EXTENSION_VALUE.exec(after);
	if (match) return end + match[0].length;
	if (!EXTENSION_DIGITS.test(after)) return end;
	return -1;
}
function edges(text, start, end, rejectCurrency) {
	if (/[A-Za-z0-9_+./#@$€£¥￥-]/.test(text[start - 1] ?? "") || /[A-Za-z0-9_+/@=$€£¥￥%-]/.test(text[end] ?? "")) return false;
	if ((text[end] === "." || text[end] === ":") && /[A-Za-z0-9_]/.test(text[end + 1] ?? "")) return false;
	const after = text.slice(end, end + 24);
	if (/^[ \t\u00a0]{0,8}(?:%|ms|milliseconds?|seconds?|minutes?|hours?|days?)(?![A-Za-z])/i.test(after)) return false;
	return !rejectCurrency || !/^[ \t\u00a0]{0,8}(?:USD|EUR|GBP|CNY|RMB|JPY|元|美元|欧元|円)(?![A-Za-z])/i.test(after);
}
/** A legacy match must not be a piece of a larger numeric-format run. */
function numericNeighbor(text, start, end) {
	if (digit(text[start - 1]) || digit(text[end])) return true;
	let at = start - 1;
	let count = 0;
	while (count < 64 && at >= 0 && (text[at] === " " || text[at] === "\xA0")) {
		at--;
		count++;
	}
	if (count >= 64) return true;
	if (count > 0 && digit(text[at])) return true;
	count = 0;
	at = end;
	while (count < 64 && at < text.length && (text[at] === " " || text[at] === "\xA0")) {
		at++;
		count++;
	}
	if (count >= 64) return true;
	return text[at] === "(" && digit(text[at + 1]);
}
/** Legacy formats keep no-cue coverage, but cannot revive rejected runs or extensions. */
function phoneContextAllowed(text, start, end) {
	const extended = extension(text, end);
	return extended >= 0 && !evidence(text, start).other && !numericNeighbor(text, start, extended) && !trailingFragment(text, extended) && edges(text, start, extended, true);
}
/**
* A phone-length digit run right after spaces is the same number written with
* separators, unless it is a complete phone of its own. A tab or newline is a
* field boundary, not a grouping separator.
*/
function trailingFragment(text, end) {
	let at = end;
	while (at < text.length && (text[at] === " " || text[at] === "\xA0")) at++;
	if (at >= text.length) return false;
	if (text[at] === "(") return digit(text[at + 1]);
	if (at === end || !digit(text[at])) return false;
	let run = "";
	while (at < text.length && digit(text[at])) {
		run += text[at];
		at++;
	}
	if (run.length < 6) return false;
	return !/^1[3-9]\d{9}$/.test(run);
}
/** Whether text[start:end] already is one complete number: a space after it starts the next one. */
function completeRun(text, start, end) {
	if (end <= start) return false;
	const raw = text.slice(start, end);
	const parts = groups(raw);
	if (!parts) return false;
	const ds = parts.join("");
	if (ds.length < 6 || ds.length > 15) return false;
	return raw.startsWith("+") ? international(ds) : domestic(parts, ds);
}
/** All spans refer to original UTF-16 offsets, including the plus and grouping. */
function phoneSpans(text) {
	if (!/[0-9]/.test(text)) return [];
	const out = [];
	for (let i = 0; i < text.length;) {
		if (!digit(text[i]) && text[i] !== "+" && !(text[i] === "(" && digit(text[i + 1]))) {
			i++;
			continue;
		}
		const start = i;
		if (text[i] === "+") i++;
		let end = i;
		let depth = 0;
		let digits = 0;
		while (i < text.length && formatChar(text[i])) {
			if (text[i] === ")" && depth === 0) break;
			if ((text[i] === " " || text[i] === "	" || text[i] === "\xA0") && digits >= 6 && digits <= 15 && completeRun(text, start, end)) break;
			if (text[i] === "(") depth++;
			if (text[i] === ")") depth--;
			if (digit(text[i])) digits++;
			if (digit(text[i]) || text[i] === ")") end = i + 1;
			i++;
		}
		if (i === start) i++;
		if (end - start > 64 || end <= start) continue;
		const raw = text.slice(start, end);
		const parts = groups(raw);
		if (!parts) continue;
		const ds = parts.join("");
		if (ds.length < 6) continue;
		if (!raw.startsWith("+") && !/^(?:1[3-9]\d{9}|0(?:10|2\d|[3-9]\d{2})[2-9]\d{6,7}|[2-9]\d{2}[2-9]\d{6}|0[1-9]\d{6,10})$/.test(ds)) continue;
		const cue = evidence(text, start);
		if (ds.length > 15 || cue.other) continue;
		if (raw.startsWith("+") ? !international(ds) : !cue.phone || !domestic(parts, ds)) continue;
		if (/^\d+$/.test(raw) && /(?:"[ \t]*:|\[)[ \t]*$/.test(text.slice(Math.max(0, start - 64), start))) continue;
		end = extension(text, end);
		if (end < 0 || trailingFragment(text, end) || !edges(text, start, end, raw.startsWith("+") || !/^1[3-9]\d{9}$/.test(ds))) continue;
		i = Math.max(i, end);
		out.push({
			start,
			end,
			kind: "PHONE",
			by: "rule"
		});
	}
	return out;
}
// src/gateway/redact/rules.ts
/**
* The rules that find secrets and personal data in a text, by magpie's
* (internal/redact/redact.go `rules`) semantics, with the prefixes the
* host's display mask knows added (design §5.1). A rule's value is its
* pattern's group 1 when it has one, else all of what it matches.
*/
const s = (r) => ({
	...r,
	cat: "secret"
});
const p = (r) => ({
	...r,
	cat: "personal"
});
/** A field's or a value's quote, if it has one: " or ', or \" in JSON written inside a string. */
const QUOTE = `(?:\\\\?["'])?`;
/** The characters of a secret's value. */
const SECRET_CH = `[A-Za-z0-9_\\-./+=~!@#%^&*]`;
/**
* The most of them a value after a name is read to: = is one of them, so in
* token=token=… the value from every name ran to the end of the text.
*/
const MAX_SECRET = 1024;
/** What a field holding a secret has in its name: DB_PASSWORD, apiKey, x-api-key, client_secret. */
const SECRET_NAMES = [
	"password",
	"passwd",
	"pwd",
	"secret",
	"token",
	"api[_-]?key",
	"access[_-]?key",
	"private[_-]?key",
	"credential"
];
const CJK_PASSWORD_NAMES = [
	"密码",
	"密碼",
	"口令",
	"PIN码",
	"PIN碼",
	"PIN 码",
	"安全码",
	"安全碼",
	"パスワード",
	"暗証番号",
	"비밀번호",
	"암호",
	"비번"
];
const CJK_KEY_NAMES = [
	"密钥",
	"密鑰",
	"秘钥",
	"秘鑰",
	"私钥",
	"私鑰",
	"金钥",
	"金鑰",
	"令牌",
	"权杖",
	"權杖",
	"授权码",
	"授權碼",
	"秘密鍵",
	"トークン",
	"シークレット",
	"APIキー",
	"アクセスキー",
	"토큰",
	"비밀키",
	"API 키",
	"API키"
];
/** A value after one of names: after ：, :, =, 为, 為, 是, は or 는, quoted or not, or after nothing but a space. */
function cjkNamed(names) {
	return new RegExp(`(?:${names.join("|")})[ \\t]*(?:[:：=][ \\t]*|[为為是][ \\t]*[:：]?[ \\t]*|は[ \\t]*|는[ \\t]*)?(?:\\\\?["'“「])?(${SECRET_CH}{3,63}[A-Za-z0-9_\\-/+=~!@#%^&*])`, "yid");
}
const lower = (xs) => xs.map((x) => x.toLowerCase());
const NAME_CH = /[A-Za-z0-9_.-]/;
const at = (_s, i) => i;
const wordAt = (s, i) => i === 0 || !NAME_CH.test(s[i - 1]) ? i : -1;
/** Read a bounded whole env-field name, not an arbitrary suffix of a long identifier. */
const envField = (s, i) => {
	let from = i;
	while (from > 0 && i - from < 128 && NAME_CH.test(s[from - 1])) from--;
	return from === 0 || !NAME_CH.test(s[from - 1]) ? from : -1;
};
/** key alone: before its quote, if it has one, the text starts or a character no name has. */
const bareKey = (s, i) => {
	let k = i;
	if (s[k - 1] === "\"" || s[k - 1] === "'") k--;
	if (s[k - 1] === "\\") k--;
	return k === 0 || !NAME_CH.test(s[k - 1]) ? k : -1;
};
/** The scheme before :// (a letter, then letters, digits, +, . and -), where the URL starts. */
const scheme = (s, i) => {
	let k = i;
	while (k > 0 && i - k < 32 && /[A-Za-z0-9+.-]/.test(s[k - 1])) k--;
	while (k < i && !/[A-Za-z]/.test(s[k])) k++;
	return k < i ? k : -1;
};
/** An address's local part, back from its @. */
const localPart = (s, i) => {
	let k = i;
	while (k > 0 && i - k <= 64 && /[A-Za-z0-9._%+-]/.test(s[k - 1])) k--;
	return k < i ? k : -1;
};
const SECRET_STARTS = [
	"pass",
	"pwd",
	"secret",
	"token",
	"api",
	"access",
	"private",
	"credential"
];
const DASHES = "-----";
const PEM_LABEL = "(?:[A-Z0-9]+ )*PRIVATE KEY(?: BLOCK)?";
const PEM_BEGIN = `${DASHES}BEGIN ${PEM_LABEL}${DASHES}`;
const PEM_HEADER = "(?:Proc-Type|DEK-Info):[^\\n\\r\\\\]{0,200}";
const rules = [
	s({
		kind: "PRIVATE_KEY",
		re: new RegExp(`${PEM_BEGIN}${`(?:${PEM_HEADER}|\\\\[nrt/]|[A-Za-z0-9+/=\\s])`}{1,16384}${DASHES}END ${PEM_LABEL}${DASHES}`, "g"),
		markers: ["PRIVATE KEY"]
	}),
	s({
		kind: "PRIVATE_KEY",
		re: new RegExp(`${PEM_BEGIN}(?:[ \\t]*(?:\\r?\\n|(?:\\\\r)?\\\\n)(?:[ \\t\\r\\n]|\\\\[rn])*(?:${PEM_HEADER}|[A-Za-z0-9+/=]{4,128}(?=[ \\t]*(?:[\\r\\n"'\`]|\\\\[rn"]|\$)))){1,256}`, "g"),
		markers: ["PRIVATE KEY"],
		ok: pemBody
	}),
	s({
		kind: "API_KEY",
		re: /sk-(?:ant-|proj-|or-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}/g,
		markers: ["sk-"],
		bound: TOKEN_CH,
		ok: notASlug
	}),
	s({
		kind: "API_KEY",
		re: /[a-z]{2,4}_sk_[A-Za-z0-9_-]{20,}/g,
		markers: ["_sk_"],
		bound: TOKEN_CH,
		ok: secretValue
	}),
	s({
		kind: "API_KEY",
		re: /ark-[A-Za-z0-9][A-Za-z0-9_-]{15,1023}/g,
		markers: ["ark-"],
		bound: TOKEN_CH,
		ok: secretValue
	}),
	s({
		kind: "API_KEY",
		re: /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|glpat-[A-Za-z0-9_-]{20,})/g,
		markers: [
			"gh",
			"github_pat_",
			"glpat-"
		],
		bound: TOKEN_CH
	}),
	s({
		kind: "API_KEY",
		re: /AIza[0-9A-Za-z_-]{35}/g,
		markers: ["AIza"],
		bound: TOKEN_CH
	}),
	s({
		kind: "API_KEY",
		re: /xox[abposr]-[0-9A-Za-z-]{10,}/g,
		markers: ["xox"],
		bound: TOKEN_CH
	}),
	s({
		kind: "API_KEY",
		re: /(?:sk|rk)_(?:live|test)_[0-9A-Za-z]{16,}/g,
		markers: ["_live_", "_test_"],
		bound: TOKEN_CH
	}),
	s({
		kind: "API_KEY",
		re: /whsec_[A-Za-z0-9+/=]{24,}/g,
		markers: ["whsec_"],
		bound: TOKEN_CH
	}),
	s({
		kind: "API_KEY",
		re: /(?:AKIA|ASIA)[0-9A-Z]{16}/g,
		markers: ["AKIA", "ASIA"],
		bound: ALNUM
	}),
	s({
		kind: "API_KEY",
		re: /LTAI[0-9A-Za-z]{12,20}/g,
		markers: ["LTAI"],
		bound: ALNUM + "_"
	}),
	s({
		kind: "API_KEY",
		re: /AKID[0-9A-Za-z]{28,36}/g,
		markers: ["AKID"],
		bound: ALNUM + "_"
	}),
	s({
		kind: "API_KEY",
		re: /cf(?:ut|at|k|oat)_[A-Za-z0-9_-]{40,1024}/g,
		markers: [
			"cfut_",
			"cfat_",
			"cfk_",
			"cfoat_"
		],
		bound: TOKEN_CH
	}),
	s({
		kind: "API_KEY",
		re: /v1\.0-[a-fA-F0-9]{16,128}-[a-fA-F0-9]{40,1024}/g,
		markers: ["v1.0-"],
		bound: TOKEN_CH
	}),
	s({
		kind: "TOKEN",
		re: /eyJhIjoi[A-Za-z0-9+/_-]{40,1024}={0,2}/g,
		markers: ["eyJhIjoi"],
		bound: TOKEN_CH + "+/=",
		ok: tunnelValue
	}),
	s({
		kind: "API_KEY",
		re: /(?:hf_[A-Za-z0-9]{30,}|gsk_[A-Za-z0-9]{40,}|xai-[A-Za-z0-9]{40,}|npm_[A-Za-z0-9]{36}|pypi-[A-Za-z0-9_-]{50,}|dop_v1_[a-f0-9]{64}|SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43})/g,
		markers: [
			"hf_",
			"gsk_",
			"xai-",
			"npm_",
			"pypi-",
			"dop_v1_",
			"SG."
		],
		bound: TOKEN_CH
	}),
	s({
		kind: "TOKEN",
		re: /(?<![A-Za-z0-9_-])eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g,
		markers: ["eyJ"],
		bound: TOKEN_CH
	}),
	s({
		kind: "PASSWORD",
		re: /[A-Za-z][A-Za-z0-9+.-]*:\/\/[^\s:@/?#"'<>]*:([^\s@/?#"'<>]{3,})@/dy,
		fold: ["://"],
		anchor: scheme,
		ok: notAVariable,
		at: hiddenInURL
	}),
	s({
		kind: "TOKEN",
		re: new RegExp(`authorization${QUOTE}[ \\t]*[:=][ \\t]*${QUOTE}(?:bearer|token)[ \\t]+([A-Za-z0-9._~+/-]{12,${MAX_SECRET}}=*)(?![A-Za-z0-9._~+/=-])`, "yid"),
		fold: ["authorization"],
		anchor: at,
		ok: bearerValue
	}),
	s({
		kind: "PASSWORD",
		re: new RegExp(`authorization${QUOTE}[ \\t]*[:=][ \\t]*${QUOTE}basic[ \\t]+([A-Za-z0-9+/]{8,${MAX_SECRET}}={0,2})(?![A-Za-z0-9+/=])`, "yid"),
		fold: ["authorization"],
		anchor: at,
		ok: basicValue
	}),
	s({
		kind: "SECRET",
		re: new RegExp(`(?:${SECRET_NAMES.join("|")})[A-Za-z0-9_.-]{0,64}${QUOTE}[ \\t]*[:=][ \\t]*${QUOTE}(${SECRET_CH}{8,${MAX_SECRET}})`, "yid"),
		fold: SECRET_STARTS,
		anchor: at,
		ok: namedValue,
		at: namedAt
	}),
	s({
		kind: "SECRET",
		re: new RegExp(`[A-Za-z0-9_.-]{1,128}_(?:KEY|PASS)${QUOTE}[ \\t]*[:=][ \\t]*${QUOTE}(${SECRET_CH}{8,${MAX_SECRET}})(?!${SECRET_CH})`, "yd"),
		fold: ["_key", "_pass"],
		anchor: envField,
		ok: (v) => namedValue(v) && !dottedSlugValue(v),
		at: upperCredentialAt
	}),
	s({
		kind: "SECRET",
		re: new RegExp(`x-auth-(?:user-service-)?key${QUOTE}[ \\t]*[:=][ \\t]*${QUOTE}(${SECRET_CH}{16,${MAX_SECRET}})(?!${SECRET_CH})`, "yid"),
		fold: ["x-auth-"],
		anchor: wordAt,
		ok: namedValue,
		at: namedAt,
		field: "credential"
	}),
	s({
		kind: "SECRET",
		re: new RegExp(`(?:password|passwd|pwd|secret|token|credential|api[ _-]?key|access[ _-]?key|private[ _-]?key)${QUOTE}[ \\t]{1,16}(?:is|equals)(?:[ \\t]{1,16}|[ \\t]{0,16}[:：][ \\t]{0,16})${QUOTE}(${SECRET_CH}{7,1023}[A-Za-z0-9_\\-/+=~!@#%^&*])(?![A-Za-z0-9_\\-/+=~!@#%^&*])`, "yid"),
		fold: SECRET_STARTS,
		anchor: wordAt,
		ok: namedValue,
		at: fieldAt,
		field: "credential"
	}),
	s({
		kind: "SECRET",
		re: new RegExp(`${QUOTE}key${QUOTE}[ \\t]*[:=][ \\t]*${QUOTE}(${SECRET_CH}{16,${MAX_SECRET}})`, "yid"),
		fold: ["key"],
		anchor: bareKey,
		ok: secretValue,
		at: fieldAt
	}),
	s({
		kind: "PASSWORD",
		re: cjkNamed(CJK_PASSWORD_NAMES),
		fold: lower(CJK_PASSWORD_NAMES),
		anchor: at,
		ok: (v) => notAVariable(v) && !fileNameValue(v)
	}),
	s({
		kind: "SECRET",
		re: cjkNamed(CJK_KEY_NAMES),
		fold: lower(CJK_KEY_NAMES),
		anchor: at,
		at: keyAt
	}),
	s({
		kind: "SECRET",
		re: new RegExp(`(?:(?:${SECRET_NAMES.join("|")})(?:[A-Za-z0-9_.-]{0,64}key| key)?|api[ ]key|access[ ]key|(?<![A-Za-z0-9_.-])key|\\bpin(?:[ ]?code)?)${QUOTE}[ \\t]*(?:[为為是][ \\t]*[:：]?|：)[ \\t]*(?:\\\\?["'“「])?(${SECRET_CH}{3,${MAX_SECRET}}[A-Za-z0-9_\\-/+=~!@#%^&*])`, "yid"),
		markers: [
			"为",
			"為",
			"是",
			"："
		],
		fold: [
			...SECRET_STARTS,
			"key",
			"pin"
		],
		anchor: at,
		at: keyAt
	}),
	p({
		kind: "EMAIL",
		re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/y,
		fold: ["@"],
		anchor: localPart,
		bound: ALNUM + "_%+-",
		ok: realEmail,
		at: emailAt
	}),
	p({
		kind: "ID_CARD",
		re: /[1-9]\d{5}(?:18|19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx]/g,
		bound: ALNUM,
		ok: chineseID
	}),
	p({
		kind: "PHONE",
		re: /(?:\+?86[- ]?)?1[3-9]\d{9}/g,
		bound: ALNUM,
		at: (s, a, b) => phoneAt(s, a, b) && phoneContextAllowed(s, a, b)
	}),
	p({
		kind: "BANK_CARD",
		re: /[3-6]\d{3}(?:[ -]?\d{4}){2,3}(?:[ -]?\d{1,3})?/g,
		bound: ALNUM,
		ok: luhn
	})
];
/** The secret rules alone: the three P0 key forms and the rest (kept for callers that want only them). */
// src/gateway/redact/multiline.ts
/** Narrow config-scalar scanning: one contiguous secret token on each nonempty line. */
const SECRET_FIELD = new RegExp(`(?:${SECRET_NAMES.join("|")})[A-Za-z0-9_.-]{0,64}$`, "i");
const TOKEN = new RegExp(`^${SECRET_CH}+$`);
const MAX_FIELD = 256;
const HEADER = /^( *)(- +)?(?:([A-Za-z0-9_.-]+)|"((?:\\.|[^"\\\r\n])*)"|'((?:''|[^'\r\n])*)')[ \t]*([:=])[ \t]*/;
const YAML = /^[|>]([1-9][+-]?|[+-][1-9]?)?(?:[ \t]+#.*|[ \t]*)$/;
/** A line's content excludes CRLF, while its next offset preserves both bytes. */
function lineAt(s, start, limit = s.length) {
	const newline = s.indexOf("\n", start);
	const end = newline < 0 || newline >= limit ? limit : newline;
	return {
		start,
		end: end > start && s[end - 1] === "\r" ? end - 1 : end,
		next: end < limit ? end + 1 : limit
	};
}
/** All token spans, or none if any nonempty line needs syntax outside this scanner's scope. */
function tokens(s, start, end, field) {
	const out = [];
	for (let at = start; at < end;) {
		const line = lineAt(s, at, end);
		let a = line.start;
		let b = line.end;
		while (a < b && (s[a] === " " || s[a] === "	")) a++;
		while (b > a && (s[b - 1] === " " || s[b - 1] === "	")) b--;
		if (a < b) {
			const value = s.slice(a, b);
			if (!TOKEN.test(value)) return [];
			const context = `${field}=${value}`;
			const from = field.length + 1;
			if (value.length >= 8 && value.length <= 1024 && namedValue(value) && notATemplate(value) && !algorithmValue(value) && namedAt(context, from, context.length)) out.push({
				start: a,
				end: b,
				kind: "SECRET",
				by: "rule",
				field
			});
		}
		at = line.next;
	}
	return out;
}
/** YAML block content ends at the first nonempty line below its explicit or inferred indentation. */
function yamlEnd(s, start, base, indicator) {
	const digit = indicator.match(/[1-9]/)?.[0];
	let indent = digit === void 0 ? void 0 : base + Number(digit);
	let at = start;
	while (at < s.length) {
		const line = lineAt(s, at);
		let i = at;
		while (i < line.end && s[i] === " ") i++;
		if (i !== line.end) {
			const spaces = i - at;
			if (spaces <= base || indent !== void 0 && spaces < indent) break;
			indent ??= spaces;
		}
		at = line.next;
	}
	return at;
}
/** Basic strings escape their next character; literal strings have no escape syntax. */
function tomlEnd(s, start, quote) {
	for (let i = start; i < s.length; i++) {
		if (quote === "\"\"\"" && s[i] === "\\") {
			i++;
			continue;
		}
		if (s.startsWith(quote, i)) return i;
	}
	return -1;
}
/** Contextual SECRET matches follow the free-form rules, so existing vendor-specific kinds win. */
function scalarSpans(s) {
	if (!s.includes("|") && !s.includes(">") && !s.includes("\"\"\"") && !s.includes("'''")) return [];
	const out = [];
	for (let at = 0; at < s.length;) {
		const line = lineAt(s, at);
		const header = HEADER.exec(s.slice(at, line.end));
		if (!header) {
			at = line.next;
			continue;
		}
		const field = header[3] ?? header[4] ?? header[5];
		const start = at + header[0].length;
		const sensitive = field.length <= MAX_FIELD && /^[A-Za-z0-9_.-]+$/.test(field) && SECRET_FIELD.test(field);
		if (header[6] === ":") {
			const indicator = s.slice(start, line.end);
			if (YAML.test(indicator)) {
				const base = header[1].length + (header[2]?.length ?? 0);
				const end = yamlEnd(s, line.next, base, indicator.split("#")[0]);
				if (sensitive) out.push(...tokens(s, line.next, end, field));
				at = end;
				continue;
			}
		} else {
			const quote = s.slice(start, start + 3);
			if (quote === "\"\"\"" || quote === "'''") {
				const end = tomlEnd(s, start + 3, quote);
				if (end < 0) break;
				const closing = lineAt(s, end + 3);
				const tail = s.slice(end + 3, closing.end);
				if (sensitive && /^[ \t]*(?:#.*)?$/.test(tail)) out.push(...tokens(s, start + 3, end, field));
				at = closing.next;
				continue;
			}
		}
		at = line.next;
	}
	return out;
}
/** JSON arguments need independent string scopes, before decoded quotes lose their structural role. */
function multilineSpans(s, raw, view) {
	if (raw === void 0) return scalarSpans(s);
	try {
		JSON.parse(raw);
	} catch {
		return scalarSpans(s);
	}
	const out = [];
	let decoded = 0;
	const offset = (at) => {
		if (view === void 0) return at;
		while (decoded < view.at.length && view.at[decoded] < at) decoded++;
		return decoded;
	};
	for (let i = 0; i < raw.length; i++) {
		if (raw[i] !== "\"") continue;
		const start = offset(i + 1);
		let end = i + 1;
		while (end < raw.length && raw[end] !== "\"") {
			if (raw[end] === "\\") end++;
			end++;
		}
		const finish = offset(end);
		let after = end + 1;
		while (after < raw.length && /[ \t\r\n]/.test(raw[after])) after++;
		if (raw[after] !== ":") for (const f of scalarSpans(s.slice(start, finish))) out.push({
			...f,
			start: f.start + start,
			end: f.end + start
		});
		i = end;
	}
	return out;
}
/**
* The HMAC key placeholders are made with. It is kept at `path` (0600, its
* directory 0700) so a placeholder stays the same across restarts and the
* vendor's prompt cache of a conversation stays good. A key that can't be
* kept is made in memory.
*/
function loadKey(path) {
	const existing = readKey(path);
	if (existing) return {
		key: existing,
		persisted: true
	};
	const key = randomBytes(32);
	try {
		mkdirSync(dirname(path), {
			recursive: true,
			mode: 448
		});
		writeFileSync(path, key, {
			mode: 384,
			flag: "wx"
		});
		return {
			key,
			persisted: true
		};
	} catch (err) {
		if (err.code === "EEXIST") {
			const raced = readKey(path);
			if (raced) return {
				key: raced,
				persisted: true
			};
		}
		return {
			key,
			persisted: false
		};
	}
}
function readKey(path) {
	try {
		const b = readFileSync(path);
		return b.length >= 32 ? b.subarray(0, 32) : void 0;
	} catch {
		return;
	}
}
const BASE32 = "abcdefghijklmnopqrstuvwxyz234567";
/** The first 8 characters of RFC 4648 base32 of `bytes` (its first 5 bytes, 40 bits), in lower case. */
function base32Head(bytes) {
	let bits = 0n;
	for (let i = 0; i < 5; i++) bits = bits << 8n | BigInt(bytes[i] ?? 0);
	let out = "";
	for (let i = 7; i >= 0; i--) out += BASE32[Number(bits >> BigInt(i * 5) & 31n)];
	return out;
}
/**
* The 8 base32 characters a value of `kind` hashes to, before any namespace:
* the first 5 bytes of HMAC-SHA256(key, kind NUL value) (docs/adr/0002).
*/
function headOf(key, kind, value) {
	return base32Head(createHmac("sha256", key).update(`${kind}\0${value}`, "utf8").digest());
}
/**
* The head an egress marker of the same value carries: the model head run
* through the key once more, so the two namespaces never share a hash
* (docs/adr/0042). A marker a store holds therefore names nothing the value
* table knows — not even after the same value was masked for a model, and not
* when the namespace in the stored text is edited to the model's.
*/
function egressHeadOf(key, head) {
	return base32Head(createHmac("sha256", key).update(`EGRESS\0${head.toLowerCase()}`, "utf8").digest());
}
/**
* The placeholder a value of `kind` goes as: `⟦DSH_REDACTED:KIND_xxxxxxxx⟧`,
* the hash part the head above. The same value is the same placeholder every
* time, so a conversation's history reads the same turn after turn and masking
* it again changes nothing. The protocol is `placeholder.ts`'s (docs/adr/0037).
*/
function tagOf(key, kind, value) {
	return format(kind, headOf(key, kind, value), NAMESPACE$1);
}
/** The one-way marker a value of `kind` goes as on its way to a store (docs/adr/0042). */
function egressTagOf(key, kind, value) {
	return format(kind, egressHeadOf(key, headOf(key, kind, value)), EGRESS_NAMESPACE);
}
/** The egress marker of a model placeholder of `kind` whose head is `head` (docs/adr/0042). */
function egressTagFrom(key, kind, head) {
	return format(kind, egressHeadOf(key, head), EGRESS_NAMESPACE);
}
/** The kinds the gateway itself writes, as a set for a quick lookup. */
const KNOWN_KIND_SET = /* @__PURE__ */ new Set([
	"SECRET",
	"PASSWORD",
	"API_KEY",
	"TOKEN",
	"PRIVATE_KEY",
	"COOKIE",
	"EMAIL",
	"PHONE",
	"ID_CARD",
	"BANK_CARD",
	"TERM",
	"IDENTITY",
	"CRYPTO",
	"NETWORK",
	"DSN",
	"SUSPICIOUS"
]);
/** What an unknown marker is recorded under: its own kind when it is one of ours. */
function knownKind(kind) {
	const upper = kind.toUpperCase();
	return KNOWN_KIND_SET.has(upper) ? upper : "custom";
}
/** The longest private-key text that may be remembered for exact restoration. */
const MAX_KEYPAIR_TEXT = 16384;
/**
* Wallet exports are secrets only when their format distinguishes them from
* hashes, addresses and signatures. Unprefixed hex needs a nearby private-key
* cue; checksummed exports and Ed25519 seed/public pairs prove their own kind.
* The source spans stay in UTF-16 because the masking pipeline slices strings.
*/
function cryptoSpans(text, budget) {
	const found = [];
	const room = budget ?? { left: 256 };
	const tokens = /(?:ed25519:|(?:ed25519|secp256k1|secp256r1)-priv-0x|AGE-SECRET-KEY-1|secret-extended-key-(?:main|test)1)?[A-Za-z0-9]+/g;
	if (encodedRun(text)) for (const match of text.matchAll(tokens)) {
		const start = match.index;
		const value = match[0];
		const end = start + value.length;
		if (value.length < 51 || value.length > 310 || word(text[start - 1]) || word(text[end])) continue;
		if (walletToken(text, start, value, room)) found.push({
			start,
			end,
			kind: "PRIVATE_KEY",
			by: "rule"
		});
	}
	for (let start = text.indexOf("["); start >= 0; start = text.indexOf("[", start + 1)) {
		const pair = keypairArray(text, start, room);
		if (!pair) continue;
		found.push({
			start,
			end: pair.end,
			kind: "PRIVATE_KEY",
			by: "rule"
		});
		start = pair.end - 1;
	}
	return found.sort((a, b) => a.start - b.start || a.end - b.end);
}
/** One byte-class scan avoids retrying a fixed-length regex at every character of ordinary prose. */
function encodedRun(text) {
	let run = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text.charCodeAt(i);
		if (c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122) {
			if (++run >= 51) return true;
		} else run = 0;
	}
	return false;
}
/**
* A generic secret rule can find a wallet's public derivative through its
* private-key label. Exclude only a complete hex value whose adjacent subject
* explicitly names both a private key and a public derivative; unrelated
* password hashes, known values and user words remain the caller's concern.
*/
function publicWalletHex(text, start, end) {
	if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > text.length || end - start < 58 || end - start > 66) return false;
	if (word(text[start - 1]) || word(text[end]) || !WALLET_HEX.test(text.slice(start, end))) return false;
	const subject = walletSubject(text, start);
	return PRIVATE_WALLET_CUE.test(subject) && PUBLIC_WALLET_CUE.test(subject);
}
const word = (c) => c !== void 0 && /[A-Za-z0-9_]/.test(c);
const WALLET_HEX = /^(?:0x[0-9a-f]{56,64}|[0-9a-f]{64})$/i;
const SECP256K1_ORDER = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141");
const SECP256R1_ORDER = BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551");
function scalar(bytes, order = SECP256K1_ORDER) {
	if (bytes.length !== 32) return false;
	const n = BigInt("0x" + bytes.toString("hex"));
	return n > 0n && n < order;
}
function walletToken(text, start, value, room) {
	if (/^(?:ed25519|secp256k1|secp256r1)-priv-0x[0-9a-fA-F]{64}$/.test(value)) return value.startsWith("ed25519") || scalar(Buffer.from(value.slice(-64), "hex"), value.startsWith("secp256r1") ? SECP256R1_ORDER : SECP256K1_ORDER);
	const lower = value.toLowerCase();
	if (lower.startsWith("suiprivkey1")) {
		const bytes = bech32(value, "suiprivkey", 33);
		return bytes.length === 33 && (bytes[0] === 0 || bytes[0] === 1 && scalar(bytes.subarray(1)) || bytes[0] === 2 && scalar(bytes.subarray(1), SECP256R1_ORDER));
	}
	if (lower.startsWith("nsec1")) return scalar(bech32(value, "nsec", 32));
	if (value.startsWith("AGE-SECRET-KEY-1")) return bech32(value, "age-secret-key-", 32).length === 32;
	if (value.startsWith("secret-extended-key-")) return sapling(value);
	if (/^S[A-Z2-7]{55}$/.test(value)) return stellar(value);
	if (WALLET_HEX.test(value)) {
		const hex = value.replace(/^0x/i, "");
		return scalar(Buffer.from(hex.padStart(64, "0"), "hex")) && privateContext(text, start);
	}
	if (value.startsWith("ed25519:")) return seedAndPublic(base58(value.slice(8)), room);
	if (/^[xyztuvYZUV]prv/.test(value)) return bip32(value);
	if (value.length === 51 || value.length === 52) return wif(value);
	if (value.length >= 64 && value.length <= 88) return seedAndPublic(base58(value), room);
	return false;
}
function walletSubject(text, start) {
	const subject = text.slice(Math.max(0, start - 64), start).split(/[\r\n]/).at(-1).replace(/\[\s*["'`“‘「『]?\s*$/, "");
	let boundary = -1;
	let parentheses = 0;
	for (let i = subject.length - 1; i >= 0; i--) {
		const c = subject[i];
		if (c === ")") parentheses++;
		else if (c === "(") parentheses = Math.max(0, parentheses - 1);
		else if (parentheses === 0 && ",;{}[]".includes(c)) {
			boundary = i;
			break;
		}
	}
	return subject.slice(boundary + 1).replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase();
}
const PRIVATE_WALLET_CUE = /(?:\b(?:private|priv)(?: ?key)?\b|\b(?:signing|signer|deployer)\b|\bnew\s+(?:\w+\.)?wallet\s*\(|私钥|私鑰)/;
const PUBLIC_WALLET_CUE = /\b(?:public|pub|hash|sha\d*|digest|checksum|fingerprint|address|addr|tx|transaction|id)\b/;
const cuedSubject = (subject) => PRIVATE_WALLET_CUE.test(subject) && !PUBLIC_WALLET_CUE.test(subject);
function privateContext(text, start) {
	if (cuedSubject(walletSubject(text, start))) return true;
	const lines = text.slice(Math.max(0, start - 512), start).split(/\r?\n/);
	if (lines.length < 2 || lines[lines.length - 1].trim() !== "") return false;
	const previous = lines[lines.length - 2];
	if (previous.trim() === "" || !/[:=]\s*$/.test(previous)) return false;
	return cuedSubject(walletSubject(previous + " ", previous.length));
}
const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function base58(value) {
	if (value.length < 51 || value.length > 111) return Buffer.alloc(0);
	let n = 0n;
	for (const c of value) {
		const digit = BASE58.indexOf(c);
		if (digit < 0) return Buffer.alloc(0);
		n = n * 58n + BigInt(digit);
	}
	let zeros = 0;
	while (value[zeros] === "1") zeros++;
	const hex = n.toString(16);
	const bytes = n === 0n ? Buffer.alloc(0) : Buffer.from(hex.length % 2 ? "0" + hex : hex, "hex");
	return Buffer.concat([Buffer.alloc(zeros), bytes]);
}
function base58check(value) {
	const bytes = base58(value);
	if (bytes.length < 5) return Buffer.alloc(0);
	const payload = bytes.subarray(0, -4);
	const first = createHash("sha256").update(payload).digest();
	return createHash("sha256").update(first).digest().subarray(0, 4).equals(bytes.subarray(-4)) ? payload : Buffer.alloc(0);
}
function wif(value) {
	const payload = base58check(value);
	return (payload.length === 33 || payload.length === 34 && payload[33] === 1) && (payload[0] === 128 || payload[0] === 239) && scalar(payload.subarray(1, 33));
}
const BIP32_VERSIONS = /* @__PURE__ */ new Map([
	["xprv", 76066276],
	["yprv", 77428856],
	["zprv", 78791436],
	["Yprv", 43364357],
	["Zprv", 44726937],
	["tprv", 70615956],
	["uprv", 71978536],
	["vprv", 73341116],
	["Uprv", 37914037],
	["Vprv", 39276616]
]);
function bip32(value) {
	if (value.length !== 111) return false;
	const payload = base58check(value);
	return payload.length === 78 && payload.readUInt32BE(0) === BIP32_VERSIONS.get(value.slice(0, 4)) && payload[45] === 0 && scalar(payload.subarray(46)) && (payload[4] !== 0 || payload.subarray(5, 13).every((b) => b === 0));
}
const ED25519_PKCS8 = Buffer.from("302e020100300506032b657004220420", "hex");
function seedAndPublic(bytes, room) {
	if (bytes.length !== 64) return false;
	if (room !== void 0) {
		if (room.left <= 0) return false;
		room.left--;
	}
	const key = createPrivateKey({
		key: Buffer.concat([ED25519_PKCS8, bytes.subarray(0, 32)]),
		format: "der",
		type: "pkcs8"
	});
	return createPublicKey(key).export({
		format: "der",
		type: "spki"
	}).subarray(-32).equals(bytes.subarray(32));
}
const BECH32 = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
const BECH32_GENERATORS = [
	996825010,
	642813549,
	513874426,
	1027748829,
	705979059
];
function polymod(values) {
	let checksum = 1;
	for (const value of values) {
		const top = checksum >>> 25;
		checksum = (checksum & 33554431) << 5 ^ value;
		for (let i = 0; i < 5; i++) if (top >>> i & 1) checksum ^= BECH32_GENERATORS[i];
	}
	return checksum >>> 0;
}
function fiveBitBytes(values) {
	let accumulator = 0;
	let bits = 0;
	const bytes = [];
	for (const value of values) {
		if (value < 0 || value > 31) return Buffer.alloc(0);
		accumulator = accumulator << 5 | value;
		bits += 5;
		if (bits >= 8) {
			bits -= 8;
			bytes.push(accumulator >>> bits);
			accumulator &= (1 << bits) - 1;
		}
	}
	return bits < 5 && accumulator === 0 ? Buffer.from(bytes) : Buffer.alloc(0);
}
function bech32(value, hrp, size) {
	if (value.length !== hrp.length + 1 + Math.ceil(size * 8 / 5) + 6) return Buffer.alloc(0);
	if (value !== value.toLowerCase() && value !== value.toUpperCase()) return Buffer.alloc(0);
	const lower = value.toLowerCase();
	if (!lower.startsWith(hrp + "1")) return Buffer.alloc(0);
	const words = [...lower.slice(hrp.length + 1)].map((c) => BECH32.indexOf(c));
	if (words.some((n) => n < 0)) return Buffer.alloc(0);
	if (polymod([...hrp].map((c) => c.charCodeAt(0) >>> 5).concat(0, [...hrp].map((c) => c.charCodeAt(0) & 31)).concat(words)) !== 1) return Buffer.alloc(0);
	const bytes = fiveBitBytes(words.slice(0, -6));
	return bytes.length === size ? bytes : Buffer.alloc(0);
}
function stellar(value) {
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
	const bytes = fiveBitBytes([...value].map((c) => alphabet.indexOf(c)));
	if (bytes.length !== 35 || bytes[0] !== 144) return false;
	let checksum = 0;
	for (const byte of bytes.subarray(0, 33)) {
		checksum ^= byte << 8;
		for (let i = 0; i < 8; i++) checksum = (checksum << 1 ^ (checksum & 32768 ? 4129 : 0)) & 65535;
	}
	return bytes.readUInt16LE(33) === checksum;
}
const JUBJUB_ORDER = BigInt("0x0e7db4ea6533afa906673b0101343b00a6682093ccc81082d0970e5ed6f72cb7");
function sapling(value) {
	const bytes = bech32(value, "secret-extended-key-" + (value.startsWith("secret-extended-key-main1") ? "main" : "test"), 169);
	if (bytes.length !== 169 || bytes[0] === 0 && !bytes.subarray(1, 9).every((b) => b === 0)) return false;
	const ask = Buffer.from(bytes.subarray(41, 73)).reverse();
	const nsk = Buffer.from(bytes.subarray(73, 105)).reverse();
	return scalar(ask, JUBJUB_ORDER) && (nsk.every((b) => b === 0) || scalar(nsk, JUBJUB_ORDER));
}
function keypairArray(text, start, room) {
	const limit = Math.min(text.length, start + MAX_KEYPAIR_TEXT);
	let i = start + 1;
	const space = () => {
		while (i < limit && /[\t\r\n ]/.test(text[i])) i++;
	};
	const bytes = Buffer.alloc(64);
	for (let k = 0; k < 64; k++) {
		space();
		const from = i;
		while (i < limit && i - from < 4 && /[0-9]/.test(text[i])) i++;
		const value = text.slice(from, i);
		if (!/^(?:0|[1-9][0-9]{0,2})$/.test(value) || Number(value) > 255) return void 0;
		bytes[k] = Number(value);
		space();
		if (i >= limit || text[i++] !== (k === 63 ? "]" : ",")) return void 0;
	}
	return seedAndPublic(bytes, room) ? { end: i } : void 0;
}
/*!
* The English BIP39 wordlist, in its original index order.
* Source: https://github.com/bitcoin/bips/blob/master/bip-0039/english.txt
* Specification: https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki (MIT).
* Original LF-terminated UTF8 bytes SHA256: 2f5eed53a4727b4bf8880d8f3f199efc90e58503646d9ff8eff3a2ed3b24dbda.
* Reference implementation: https://github.com/trezor/python-mnemonic
*
* The MIT License (MIT)
* Copyright (c) 2013-2016 Pavol Rusnak
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the "Software"), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions:
*
* The above copyright notice and this permission notice shall be included in
* all copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
* THE SOFTWARE.
*/
// src/gateway/redact/mnemonic.ts
const WORDS = /* @__PURE__ */ new Set([
	"abandon",
	"ability",
	"able",
	"about",
	"above",
	"absent",
	"absorb",
	"abstract",
	"absurd",
	"abuse",
	"access",
	"accident",
	"account",
	"accuse",
	"achieve",
	"acid",
	"acoustic",
	"acquire",
	"across",
	"act",
	"action",
	"actor",
	"actress",
	"actual",
	"adapt",
	"add",
	"addict",
	"address",
	"adjust",
	"admit",
	"adult",
	"advance",
	"advice",
	"aerobic",
	"affair",
	"afford",
	"afraid",
	"again",
	"age",
	"agent",
	"agree",
	"ahead",
	"aim",
	"air",
	"airport",
	"aisle",
	"alarm",
	"album",
	"alcohol",
	"alert",
	"alien",
	"all",
	"alley",
	"allow",
	"almost",
	"alone",
	"alpha",
	"already",
	"also",
	"alter",
	"always",
	"amateur",
	"amazing",
	"among",
	"amount",
	"amused",
	"analyst",
	"anchor",
	"ancient",
	"anger",
	"angle",
	"angry",
	"animal",
	"ankle",
	"announce",
	"annual",
	"another",
	"answer",
	"antenna",
	"antique",
	"anxiety",
	"any",
	"apart",
	"apology",
	"appear",
	"apple",
	"approve",
	"april",
	"arch",
	"arctic",
	"area",
	"arena",
	"argue",
	"arm",
	"armed",
	"armor",
	"army",
	"around",
	"arrange",
	"arrest",
	"arrive",
	"arrow",
	"art",
	"artefact",
	"artist",
	"artwork",
	"ask",
	"aspect",
	"assault",
	"asset",
	"assist",
	"assume",
	"asthma",
	"athlete",
	"atom",
	"attack",
	"attend",
	"attitude",
	"attract",
	"auction",
	"audit",
	"august",
	"aunt",
	"author",
	"auto",
	"autumn",
	"average",
	"avocado",
	"avoid",
	"awake",
	"aware",
	"away",
	"awesome",
	"awful",
	"awkward",
	"axis",
	"baby",
	"bachelor",
	"bacon",
	"badge",
	"bag",
	"balance",
	"balcony",
	"ball",
	"bamboo",
	"banana",
	"banner",
	"bar",
	"barely",
	"bargain",
	"barrel",
	"base",
	"basic",
	"basket",
	"battle",
	"beach",
	"bean",
	"beauty",
	"because",
	"become",
	"beef",
	"before",
	"begin",
	"behave",
	"behind",
	"believe",
	"below",
	"belt",
	"bench",
	"benefit",
	"best",
	"betray",
	"better",
	"between",
	"beyond",
	"bicycle",
	"bid",
	"bike",
	"bind",
	"biology",
	"bird",
	"birth",
	"bitter",
	"black",
	"blade",
	"blame",
	"blanket",
	"blast",
	"bleak",
	"bless",
	"blind",
	"blood",
	"blossom",
	"blouse",
	"blue",
	"blur",
	"blush",
	"board",
	"boat",
	"body",
	"boil",
	"bomb",
	"bone",
	"bonus",
	"book",
	"boost",
	"border",
	"boring",
	"borrow",
	"boss",
	"bottom",
	"bounce",
	"box",
	"boy",
	"bracket",
	"brain",
	"brand",
	"brass",
	"brave",
	"bread",
	"breeze",
	"brick",
	"bridge",
	"brief",
	"bright",
	"bring",
	"brisk",
	"broccoli",
	"broken",
	"bronze",
	"broom",
	"brother",
	"brown",
	"brush",
	"bubble",
	"buddy",
	"budget",
	"buffalo",
	"build",
	"bulb",
	"bulk",
	"bullet",
	"bundle",
	"bunker",
	"burden",
	"burger",
	"burst",
	"bus",
	"business",
	"busy",
	"butter",
	"buyer",
	"buzz",
	"cabbage",
	"cabin",
	"cable",
	"cactus",
	"cage",
	"cake",
	"call",
	"calm",
	"camera",
	"camp",
	"can",
	"canal",
	"cancel",
	"candy",
	"cannon",
	"canoe",
	"canvas",
	"canyon",
	"capable",
	"capital",
	"captain",
	"car",
	"carbon",
	"card",
	"cargo",
	"carpet",
	"carry",
	"cart",
	"case",
	"cash",
	"casino",
	"castle",
	"casual",
	"cat",
	"catalog",
	"catch",
	"category",
	"cattle",
	"caught",
	"cause",
	"caution",
	"cave",
	"ceiling",
	"celery",
	"cement",
	"census",
	"century",
	"cereal",
	"certain",
	"chair",
	"chalk",
	"champion",
	"change",
	"chaos",
	"chapter",
	"charge",
	"chase",
	"chat",
	"cheap",
	"check",
	"cheese",
	"chef",
	"cherry",
	"chest",
	"chicken",
	"chief",
	"child",
	"chimney",
	"choice",
	"choose",
	"chronic",
	"chuckle",
	"chunk",
	"churn",
	"cigar",
	"cinnamon",
	"circle",
	"citizen",
	"city",
	"civil",
	"claim",
	"clap",
	"clarify",
	"claw",
	"clay",
	"clean",
	"clerk",
	"clever",
	"click",
	"client",
	"cliff",
	"climb",
	"clinic",
	"clip",
	"clock",
	"clog",
	"close",
	"cloth",
	"cloud",
	"clown",
	"club",
	"clump",
	"cluster",
	"clutch",
	"coach",
	"coast",
	"coconut",
	"code",
	"coffee",
	"coil",
	"coin",
	"collect",
	"color",
	"column",
	"combine",
	"come",
	"comfort",
	"comic",
	"common",
	"company",
	"concert",
	"conduct",
	"confirm",
	"congress",
	"connect",
	"consider",
	"control",
	"convince",
	"cook",
	"cool",
	"copper",
	"copy",
	"coral",
	"core",
	"corn",
	"correct",
	"cost",
	"cotton",
	"couch",
	"country",
	"couple",
	"course",
	"cousin",
	"cover",
	"coyote",
	"crack",
	"cradle",
	"craft",
	"cram",
	"crane",
	"crash",
	"crater",
	"crawl",
	"crazy",
	"cream",
	"credit",
	"creek",
	"crew",
	"cricket",
	"crime",
	"crisp",
	"critic",
	"crop",
	"cross",
	"crouch",
	"crowd",
	"crucial",
	"cruel",
	"cruise",
	"crumble",
	"crunch",
	"crush",
	"cry",
	"crystal",
	"cube",
	"culture",
	"cup",
	"cupboard",
	"curious",
	"current",
	"curtain",
	"curve",
	"cushion",
	"custom",
	"cute",
	"cycle",
	"dad",
	"damage",
	"damp",
	"dance",
	"danger",
	"daring",
	"dash",
	"daughter",
	"dawn",
	"day",
	"deal",
	"debate",
	"debris",
	"decade",
	"december",
	"decide",
	"decline",
	"decorate",
	"decrease",
	"deer",
	"defense",
	"define",
	"defy",
	"degree",
	"delay",
	"deliver",
	"demand",
	"demise",
	"denial",
	"dentist",
	"deny",
	"depart",
	"depend",
	"deposit",
	"depth",
	"deputy",
	"derive",
	"describe",
	"desert",
	"design",
	"desk",
	"despair",
	"destroy",
	"detail",
	"detect",
	"develop",
	"device",
	"devote",
	"diagram",
	"dial",
	"diamond",
	"diary",
	"dice",
	"diesel",
	"diet",
	"differ",
	"digital",
	"dignity",
	"dilemma",
	"dinner",
	"dinosaur",
	"direct",
	"dirt",
	"disagree",
	"discover",
	"disease",
	"dish",
	"dismiss",
	"disorder",
	"display",
	"distance",
	"divert",
	"divide",
	"divorce",
	"dizzy",
	"doctor",
	"document",
	"dog",
	"doll",
	"dolphin",
	"domain",
	"donate",
	"donkey",
	"donor",
	"door",
	"dose",
	"double",
	"dove",
	"draft",
	"dragon",
	"drama",
	"drastic",
	"draw",
	"dream",
	"dress",
	"drift",
	"drill",
	"drink",
	"drip",
	"drive",
	"drop",
	"drum",
	"dry",
	"duck",
	"dumb",
	"dune",
	"during",
	"dust",
	"dutch",
	"duty",
	"dwarf",
	"dynamic",
	"eager",
	"eagle",
	"early",
	"earn",
	"earth",
	"easily",
	"east",
	"easy",
	"echo",
	"ecology",
	"economy",
	"edge",
	"edit",
	"educate",
	"effort",
	"egg",
	"eight",
	"either",
	"elbow",
	"elder",
	"electric",
	"elegant",
	"element",
	"elephant",
	"elevator",
	"elite",
	"else",
	"embark",
	"embody",
	"embrace",
	"emerge",
	"emotion",
	"employ",
	"empower",
	"empty",
	"enable",
	"enact",
	"end",
	"endless",
	"endorse",
	"enemy",
	"energy",
	"enforce",
	"engage",
	"engine",
	"enhance",
	"enjoy",
	"enlist",
	"enough",
	"enrich",
	"enroll",
	"ensure",
	"enter",
	"entire",
	"entry",
	"envelope",
	"episode",
	"equal",
	"equip",
	"era",
	"erase",
	"erode",
	"erosion",
	"error",
	"erupt",
	"escape",
	"essay",
	"essence",
	"estate",
	"eternal",
	"ethics",
	"evidence",
	"evil",
	"evoke",
	"evolve",
	"exact",
	"example",
	"excess",
	"exchange",
	"excite",
	"exclude",
	"excuse",
	"execute",
	"exercise",
	"exhaust",
	"exhibit",
	"exile",
	"exist",
	"exit",
	"exotic",
	"expand",
	"expect",
	"expire",
	"explain",
	"expose",
	"express",
	"extend",
	"extra",
	"eye",
	"eyebrow",
	"fabric",
	"face",
	"faculty",
	"fade",
	"faint",
	"faith",
	"fall",
	"false",
	"fame",
	"family",
	"famous",
	"fan",
	"fancy",
	"fantasy",
	"farm",
	"fashion",
	"fat",
	"fatal",
	"father",
	"fatigue",
	"fault",
	"favorite",
	"feature",
	"february",
	"federal",
	"fee",
	"feed",
	"feel",
	"female",
	"fence",
	"festival",
	"fetch",
	"fever",
	"few",
	"fiber",
	"fiction",
	"field",
	"figure",
	"file",
	"film",
	"filter",
	"final",
	"find",
	"fine",
	"finger",
	"finish",
	"fire",
	"firm",
	"first",
	"fiscal",
	"fish",
	"fit",
	"fitness",
	"fix",
	"flag",
	"flame",
	"flash",
	"flat",
	"flavor",
	"flee",
	"flight",
	"flip",
	"float",
	"flock",
	"floor",
	"flower",
	"fluid",
	"flush",
	"fly",
	"foam",
	"focus",
	"fog",
	"foil",
	"fold",
	"follow",
	"food",
	"foot",
	"force",
	"forest",
	"forget",
	"fork",
	"fortune",
	"forum",
	"forward",
	"fossil",
	"foster",
	"found",
	"fox",
	"fragile",
	"frame",
	"frequent",
	"fresh",
	"friend",
	"fringe",
	"frog",
	"front",
	"frost",
	"frown",
	"frozen",
	"fruit",
	"fuel",
	"fun",
	"funny",
	"furnace",
	"fury",
	"future",
	"gadget",
	"gain",
	"galaxy",
	"gallery",
	"game",
	"gap",
	"garage",
	"garbage",
	"garden",
	"garlic",
	"garment",
	"gas",
	"gasp",
	"gate",
	"gather",
	"gauge",
	"gaze",
	"general",
	"genius",
	"genre",
	"gentle",
	"genuine",
	"gesture",
	"ghost",
	"giant",
	"gift",
	"giggle",
	"ginger",
	"giraffe",
	"girl",
	"give",
	"glad",
	"glance",
	"glare",
	"glass",
	"glide",
	"glimpse",
	"globe",
	"gloom",
	"glory",
	"glove",
	"glow",
	"glue",
	"goat",
	"goddess",
	"gold",
	"good",
	"goose",
	"gorilla",
	"gospel",
	"gossip",
	"govern",
	"gown",
	"grab",
	"grace",
	"grain",
	"grant",
	"grape",
	"grass",
	"gravity",
	"great",
	"green",
	"grid",
	"grief",
	"grit",
	"grocery",
	"group",
	"grow",
	"grunt",
	"guard",
	"guess",
	"guide",
	"guilt",
	"guitar",
	"gun",
	"gym",
	"habit",
	"hair",
	"half",
	"hammer",
	"hamster",
	"hand",
	"happy",
	"harbor",
	"hard",
	"harsh",
	"harvest",
	"hat",
	"have",
	"hawk",
	"hazard",
	"head",
	"health",
	"heart",
	"heavy",
	"hedgehog",
	"height",
	"hello",
	"helmet",
	"help",
	"hen",
	"hero",
	"hidden",
	"high",
	"hill",
	"hint",
	"hip",
	"hire",
	"history",
	"hobby",
	"hockey",
	"hold",
	"hole",
	"holiday",
	"hollow",
	"home",
	"honey",
	"hood",
	"hope",
	"horn",
	"horror",
	"horse",
	"hospital",
	"host",
	"hotel",
	"hour",
	"hover",
	"hub",
	"huge",
	"human",
	"humble",
	"humor",
	"hundred",
	"hungry",
	"hunt",
	"hurdle",
	"hurry",
	"hurt",
	"husband",
	"hybrid",
	"ice",
	"icon",
	"idea",
	"identify",
	"idle",
	"ignore",
	"ill",
	"illegal",
	"illness",
	"image",
	"imitate",
	"immense",
	"immune",
	"impact",
	"impose",
	"improve",
	"impulse",
	"inch",
	"include",
	"income",
	"increase",
	"index",
	"indicate",
	"indoor",
	"industry",
	"infant",
	"inflict",
	"inform",
	"inhale",
	"inherit",
	"initial",
	"inject",
	"injury",
	"inmate",
	"inner",
	"innocent",
	"input",
	"inquiry",
	"insane",
	"insect",
	"inside",
	"inspire",
	"install",
	"intact",
	"interest",
	"into",
	"invest",
	"invite",
	"involve",
	"iron",
	"island",
	"isolate",
	"issue",
	"item",
	"ivory",
	"jacket",
	"jaguar",
	"jar",
	"jazz",
	"jealous",
	"jeans",
	"jelly",
	"jewel",
	"job",
	"join",
	"joke",
	"journey",
	"joy",
	"judge",
	"juice",
	"jump",
	"jungle",
	"junior",
	"junk",
	"just",
	"kangaroo",
	"keen",
	"keep",
	"ketchup",
	"key",
	"kick",
	"kid",
	"kidney",
	"kind",
	"kingdom",
	"kiss",
	"kit",
	"kitchen",
	"kite",
	"kitten",
	"kiwi",
	"knee",
	"knife",
	"knock",
	"know",
	"lab",
	"label",
	"labor",
	"ladder",
	"lady",
	"lake",
	"lamp",
	"language",
	"laptop",
	"large",
	"later",
	"latin",
	"laugh",
	"laundry",
	"lava",
	"law",
	"lawn",
	"lawsuit",
	"layer",
	"lazy",
	"leader",
	"leaf",
	"learn",
	"leave",
	"lecture",
	"left",
	"leg",
	"legal",
	"legend",
	"leisure",
	"lemon",
	"lend",
	"length",
	"lens",
	"leopard",
	"lesson",
	"letter",
	"level",
	"liar",
	"liberty",
	"library",
	"license",
	"life",
	"lift",
	"light",
	"like",
	"limb",
	"limit",
	"link",
	"lion",
	"liquid",
	"list",
	"little",
	"live",
	"lizard",
	"load",
	"loan",
	"lobster",
	"local",
	"lock",
	"logic",
	"lonely",
	"long",
	"loop",
	"lottery",
	"loud",
	"lounge",
	"love",
	"loyal",
	"lucky",
	"luggage",
	"lumber",
	"lunar",
	"lunch",
	"luxury",
	"lyrics",
	"machine",
	"mad",
	"magic",
	"magnet",
	"maid",
	"mail",
	"main",
	"major",
	"make",
	"mammal",
	"man",
	"manage",
	"mandate",
	"mango",
	"mansion",
	"manual",
	"maple",
	"marble",
	"march",
	"margin",
	"marine",
	"market",
	"marriage",
	"mask",
	"mass",
	"master",
	"match",
	"material",
	"math",
	"matrix",
	"matter",
	"maximum",
	"maze",
	"meadow",
	"mean",
	"measure",
	"meat",
	"mechanic",
	"medal",
	"media",
	"melody",
	"melt",
	"member",
	"memory",
	"mention",
	"menu",
	"mercy",
	"merge",
	"merit",
	"merry",
	"mesh",
	"message",
	"metal",
	"method",
	"middle",
	"midnight",
	"milk",
	"million",
	"mimic",
	"mind",
	"minimum",
	"minor",
	"minute",
	"miracle",
	"mirror",
	"misery",
	"miss",
	"mistake",
	"mix",
	"mixed",
	"mixture",
	"mobile",
	"model",
	"modify",
	"mom",
	"moment",
	"monitor",
	"monkey",
	"monster",
	"month",
	"moon",
	"moral",
	"more",
	"morning",
	"mosquito",
	"mother",
	"motion",
	"motor",
	"mountain",
	"mouse",
	"move",
	"movie",
	"much",
	"muffin",
	"mule",
	"multiply",
	"muscle",
	"museum",
	"mushroom",
	"music",
	"must",
	"mutual",
	"myself",
	"mystery",
	"myth",
	"naive",
	"name",
	"napkin",
	"narrow",
	"nasty",
	"nation",
	"nature",
	"near",
	"neck",
	"need",
	"negative",
	"neglect",
	"neither",
	"nephew",
	"nerve",
	"nest",
	"net",
	"network",
	"neutral",
	"never",
	"news",
	"next",
	"nice",
	"night",
	"noble",
	"noise",
	"nominee",
	"noodle",
	"normal",
	"north",
	"nose",
	"notable",
	"note",
	"nothing",
	"notice",
	"novel",
	"now",
	"nuclear",
	"number",
	"nurse",
	"nut",
	"oak",
	"obey",
	"object",
	"oblige",
	"obscure",
	"observe",
	"obtain",
	"obvious",
	"occur",
	"ocean",
	"october",
	"odor",
	"off",
	"offer",
	"office",
	"often",
	"oil",
	"okay",
	"old",
	"olive",
	"olympic",
	"omit",
	"once",
	"one",
	"onion",
	"online",
	"only",
	"open",
	"opera",
	"opinion",
	"oppose",
	"option",
	"orange",
	"orbit",
	"orchard",
	"order",
	"ordinary",
	"organ",
	"orient",
	"original",
	"orphan",
	"ostrich",
	"other",
	"outdoor",
	"outer",
	"output",
	"outside",
	"oval",
	"oven",
	"over",
	"own",
	"owner",
	"oxygen",
	"oyster",
	"ozone",
	"pact",
	"paddle",
	"page",
	"pair",
	"palace",
	"palm",
	"panda",
	"panel",
	"panic",
	"panther",
	"paper",
	"parade",
	"parent",
	"park",
	"parrot",
	"party",
	"pass",
	"patch",
	"path",
	"patient",
	"patrol",
	"pattern",
	"pause",
	"pave",
	"payment",
	"peace",
	"peanut",
	"pear",
	"peasant",
	"pelican",
	"pen",
	"penalty",
	"pencil",
	"people",
	"pepper",
	"perfect",
	"permit",
	"person",
	"pet",
	"phone",
	"photo",
	"phrase",
	"physical",
	"piano",
	"picnic",
	"picture",
	"piece",
	"pig",
	"pigeon",
	"pill",
	"pilot",
	"pink",
	"pioneer",
	"pipe",
	"pistol",
	"pitch",
	"pizza",
	"place",
	"planet",
	"plastic",
	"plate",
	"play",
	"please",
	"pledge",
	"pluck",
	"plug",
	"plunge",
	"poem",
	"poet",
	"point",
	"polar",
	"pole",
	"police",
	"pond",
	"pony",
	"pool",
	"popular",
	"portion",
	"position",
	"possible",
	"post",
	"potato",
	"pottery",
	"poverty",
	"powder",
	"power",
	"practice",
	"praise",
	"predict",
	"prefer",
	"prepare",
	"present",
	"pretty",
	"prevent",
	"price",
	"pride",
	"primary",
	"print",
	"priority",
	"prison",
	"private",
	"prize",
	"problem",
	"process",
	"produce",
	"profit",
	"program",
	"project",
	"promote",
	"proof",
	"property",
	"prosper",
	"protect",
	"proud",
	"provide",
	"public",
	"pudding",
	"pull",
	"pulp",
	"pulse",
	"pumpkin",
	"punch",
	"pupil",
	"puppy",
	"purchase",
	"purity",
	"purpose",
	"purse",
	"push",
	"put",
	"puzzle",
	"pyramid",
	"quality",
	"quantum",
	"quarter",
	"question",
	"quick",
	"quit",
	"quiz",
	"quote",
	"rabbit",
	"raccoon",
	"race",
	"rack",
	"radar",
	"radio",
	"rail",
	"rain",
	"raise",
	"rally",
	"ramp",
	"ranch",
	"random",
	"range",
	"rapid",
	"rare",
	"rate",
	"rather",
	"raven",
	"raw",
	"razor",
	"ready",
	"real",
	"reason",
	"rebel",
	"rebuild",
	"recall",
	"receive",
	"recipe",
	"record",
	"recycle",
	"reduce",
	"reflect",
	"reform",
	"refuse",
	"region",
	"regret",
	"regular",
	"reject",
	"relax",
	"release",
	"relief",
	"rely",
	"remain",
	"remember",
	"remind",
	"remove",
	"render",
	"renew",
	"rent",
	"reopen",
	"repair",
	"repeat",
	"replace",
	"report",
	"require",
	"rescue",
	"resemble",
	"resist",
	"resource",
	"response",
	"result",
	"retire",
	"retreat",
	"return",
	"reunion",
	"reveal",
	"review",
	"reward",
	"rhythm",
	"rib",
	"ribbon",
	"rice",
	"rich",
	"ride",
	"ridge",
	"rifle",
	"right",
	"rigid",
	"ring",
	"riot",
	"ripple",
	"risk",
	"ritual",
	"rival",
	"river",
	"road",
	"roast",
	"robot",
	"robust",
	"rocket",
	"romance",
	"roof",
	"rookie",
	"room",
	"rose",
	"rotate",
	"rough",
	"round",
	"route",
	"royal",
	"rubber",
	"rude",
	"rug",
	"rule",
	"run",
	"runway",
	"rural",
	"sad",
	"saddle",
	"sadness",
	"safe",
	"sail",
	"salad",
	"salmon",
	"salon",
	"salt",
	"salute",
	"same",
	"sample",
	"sand",
	"satisfy",
	"satoshi",
	"sauce",
	"sausage",
	"save",
	"say",
	"scale",
	"scan",
	"scare",
	"scatter",
	"scene",
	"scheme",
	"school",
	"science",
	"scissors",
	"scorpion",
	"scout",
	"scrap",
	"screen",
	"script",
	"scrub",
	"sea",
	"search",
	"season",
	"seat",
	"second",
	"secret",
	"section",
	"security",
	"seed",
	"seek",
	"segment",
	"select",
	"sell",
	"seminar",
	"senior",
	"sense",
	"sentence",
	"series",
	"service",
	"session",
	"settle",
	"setup",
	"seven",
	"shadow",
	"shaft",
	"shallow",
	"share",
	"shed",
	"shell",
	"sheriff",
	"shield",
	"shift",
	"shine",
	"ship",
	"shiver",
	"shock",
	"shoe",
	"shoot",
	"shop",
	"short",
	"shoulder",
	"shove",
	"shrimp",
	"shrug",
	"shuffle",
	"shy",
	"sibling",
	"sick",
	"side",
	"siege",
	"sight",
	"sign",
	"silent",
	"silk",
	"silly",
	"silver",
	"similar",
	"simple",
	"since",
	"sing",
	"siren",
	"sister",
	"situate",
	"six",
	"size",
	"skate",
	"sketch",
	"ski",
	"skill",
	"skin",
	"skirt",
	"skull",
	"slab",
	"slam",
	"sleep",
	"slender",
	"slice",
	"slide",
	"slight",
	"slim",
	"slogan",
	"slot",
	"slow",
	"slush",
	"small",
	"smart",
	"smile",
	"smoke",
	"smooth",
	"snack",
	"snake",
	"snap",
	"sniff",
	"snow",
	"soap",
	"soccer",
	"social",
	"sock",
	"soda",
	"soft",
	"solar",
	"soldier",
	"solid",
	"solution",
	"solve",
	"someone",
	"song",
	"soon",
	"sorry",
	"sort",
	"soul",
	"sound",
	"soup",
	"source",
	"south",
	"space",
	"spare",
	"spatial",
	"spawn",
	"speak",
	"special",
	"speed",
	"spell",
	"spend",
	"sphere",
	"spice",
	"spider",
	"spike",
	"spin",
	"spirit",
	"split",
	"spoil",
	"sponsor",
	"spoon",
	"sport",
	"spot",
	"spray",
	"spread",
	"spring",
	"spy",
	"square",
	"squeeze",
	"squirrel",
	"stable",
	"stadium",
	"staff",
	"stage",
	"stairs",
	"stamp",
	"stand",
	"start",
	"state",
	"stay",
	"steak",
	"steel",
	"stem",
	"step",
	"stereo",
	"stick",
	"still",
	"sting",
	"stock",
	"stomach",
	"stone",
	"stool",
	"story",
	"stove",
	"strategy",
	"street",
	"strike",
	"strong",
	"struggle",
	"student",
	"stuff",
	"stumble",
	"style",
	"subject",
	"submit",
	"subway",
	"success",
	"such",
	"sudden",
	"suffer",
	"sugar",
	"suggest",
	"suit",
	"summer",
	"sun",
	"sunny",
	"sunset",
	"super",
	"supply",
	"supreme",
	"sure",
	"surface",
	"surge",
	"surprise",
	"surround",
	"survey",
	"suspect",
	"sustain",
	"swallow",
	"swamp",
	"swap",
	"swarm",
	"swear",
	"sweet",
	"swift",
	"swim",
	"swing",
	"switch",
	"sword",
	"symbol",
	"symptom",
	"syrup",
	"system",
	"table",
	"tackle",
	"tag",
	"tail",
	"talent",
	"talk",
	"tank",
	"tape",
	"target",
	"task",
	"taste",
	"tattoo",
	"taxi",
	"teach",
	"team",
	"tell",
	"ten",
	"tenant",
	"tennis",
	"tent",
	"term",
	"test",
	"text",
	"thank",
	"that",
	"theme",
	"then",
	"theory",
	"there",
	"they",
	"thing",
	"this",
	"thought",
	"three",
	"thrive",
	"throw",
	"thumb",
	"thunder",
	"ticket",
	"tide",
	"tiger",
	"tilt",
	"timber",
	"time",
	"tiny",
	"tip",
	"tired",
	"tissue",
	"title",
	"toast",
	"tobacco",
	"today",
	"toddler",
	"toe",
	"together",
	"toilet",
	"token",
	"tomato",
	"tomorrow",
	"tone",
	"tongue",
	"tonight",
	"tool",
	"tooth",
	"top",
	"topic",
	"topple",
	"torch",
	"tornado",
	"tortoise",
	"toss",
	"total",
	"tourist",
	"toward",
	"tower",
	"town",
	"toy",
	"track",
	"trade",
	"traffic",
	"tragic",
	"train",
	"transfer",
	"trap",
	"trash",
	"travel",
	"tray",
	"treat",
	"tree",
	"trend",
	"trial",
	"tribe",
	"trick",
	"trigger",
	"trim",
	"trip",
	"trophy",
	"trouble",
	"truck",
	"true",
	"truly",
	"trumpet",
	"trust",
	"truth",
	"try",
	"tube",
	"tuition",
	"tumble",
	"tuna",
	"tunnel",
	"turkey",
	"turn",
	"turtle",
	"twelve",
	"twenty",
	"twice",
	"twin",
	"twist",
	"two",
	"type",
	"typical",
	"ugly",
	"umbrella",
	"unable",
	"unaware",
	"uncle",
	"uncover",
	"under",
	"undo",
	"unfair",
	"unfold",
	"unhappy",
	"uniform",
	"unique",
	"unit",
	"universe",
	"unknown",
	"unlock",
	"until",
	"unusual",
	"unveil",
	"update",
	"upgrade",
	"uphold",
	"upon",
	"upper",
	"upset",
	"urban",
	"urge",
	"usage",
	"use",
	"used",
	"useful",
	"useless",
	"usual",
	"utility",
	"vacant",
	"vacuum",
	"vague",
	"valid",
	"valley",
	"valve",
	"van",
	"vanish",
	"vapor",
	"various",
	"vast",
	"vault",
	"vehicle",
	"velvet",
	"vendor",
	"venture",
	"venue",
	"verb",
	"verify",
	"version",
	"very",
	"vessel",
	"veteran",
	"viable",
	"vibrant",
	"vicious",
	"victory",
	"video",
	"view",
	"village",
	"vintage",
	"violin",
	"virtual",
	"virus",
	"visa",
	"visit",
	"visual",
	"vital",
	"vivid",
	"vocal",
	"voice",
	"void",
	"volcano",
	"volume",
	"vote",
	"voyage",
	"wage",
	"wagon",
	"wait",
	"walk",
	"wall",
	"walnut",
	"want",
	"warfare",
	"warm",
	"warrior",
	"wash",
	"wasp",
	"waste",
	"water",
	"wave",
	"way",
	"wealth",
	"weapon",
	"wear",
	"weasel",
	"weather",
	"web",
	"wedding",
	"weekend",
	"weird",
	"welcome",
	"west",
	"wet",
	"whale",
	"what",
	"wheat",
	"wheel",
	"when",
	"where",
	"whip",
	"whisper",
	"wide",
	"width",
	"wife",
	"wild",
	"will",
	"win",
	"window",
	"wine",
	"wing",
	"wink",
	"winner",
	"winter",
	"wire",
	"wisdom",
	"wise",
	"wish",
	"witness",
	"wolf",
	"woman",
	"wonder",
	"wood",
	"wool",
	"word",
	"work",
	"world",
	"worry",
	"worth",
	"wrap",
	"wreck",
	"wrestle",
	"wrist",
	"write",
	"wrong",
	"yard",
	"year",
	"yellow",
	"you",
	"young",
	"youth",
	"zebra",
	"zero",
	"zone",
	"zoo"
]);
const COUNTS = /* @__PURE__ */ new Set([
	12,
	15,
	18,
	21,
	24,
	25
]);
const MAX_PHRASE_CHARS = 768;
const MAX_GAP_CHARS = 64;
const MAX_CUE_GAP = 96;
const CUE = /(?<![A-Za-z0-9])(?:seed(?:[_ \t-]{0,3}(?:phrase|words))?|mnemonic(?:[_ \t-]{0,3}(?:phrase|words))?|recovery(?:[_ \t-]{0,3}(?:phrase|words|seed(?:[_ \t-]{0,3}(?:phrase|words))?))?)(?![A-Za-z0-9_])|助记词|助記詞|シード(?:フレーズ)?|ニーモニック(?:フレーズ)?|リカバリーフレーズ|復元フレーズ|(?:시드|니모닉)(?:[ \t]{0,3}(?:구문|문구))?|(?:복구|복원)[ \t]{0,3}(?:구문|문구)/gi;
const END_CUE = new RegExp("(?:" + CUE.source + ")$", "i");
const BRIDGE = /^(?:["'`](?=[ \t]{0,8}[:=：]))?[ \t\r\n\u3000]{0,32}(?:(?:is\b|are\b|为|為|是|は|です|는|은)[ \t\r\n\u3000]{0,8})?(?:[:=：][ \t\r\n\u3000]{0,32})?(?:[|>][ \t]{0,8}\r?\n[ \t]{0,16})?(["'`“‘「『])?/i;
const QUOTES = {
	"\"": "\"",
	"'": "'",
	"`": "`",
	"“": "”",
	"‘": "’",
	"「": "」",
	"『": "』"
};
const alpha = (c) => c !== void 0 && /[A-Za-z]/.test(c);
const space = (c) => c !== void 0 && /\s/.test(c);
const paragraph = (s) => /\n[^\S\n]*\n/.test(s);
/** Characters that end a complete phrase in prose: ASCII and CJK punctuation, quotes and brackets. */
const TERMINATORS = /* @__PURE__ */ new Set([
	"\"",
	"'",
	"`",
	"”",
	"’",
	"」",
	"』",
	";",
	"!",
	"?",
	")",
	"]",
	"}",
	",",
	"，",
	"、",
	"。",
	"：",
	":",
	"—",
	"–",
	"-"
]);
/** Drain a rejected lexical run once so its seed words cannot become new cues. */
function nextRun(text, start) {
	let at = start;
	let newlines = 0;
	while (at < text.length && (alpha(text[at]) || space(text[at]))) {
		if (text[at] === "\n") {
			if (++newlines === 2) return at + 1;
		} else if (!space(text[at])) newlines = 0;
		at++;
	}
	if (text[at] === ":" || text[at] === "=" || text[at] === "：") {
		const from = Math.max(start, at - 40);
		const cue = END_CUE.exec(text.slice(from, at).trimEnd());
		if (cue) return from + cue.index;
	}
	return at;
}
function phraseEnd(text, start, quote) {
	const limit = Math.min(text.length, start + MAX_PHRASE_CHARS);
	let at = start;
	let count = 0;
	/** End of the last phrase whose word count is supported. */
	let lastEnd;
	while (at < limit) {
		const wordStart = at;
		while (at < limit && alpha(text[at])) at++;
		if (at === limit && at < text.length) return quote === void 0 ? lastEnd : void 0;
		if (at === wordStart || at - wordStart > 8 || !WORDS.has(text.slice(wordStart, at).toLowerCase())) return quote === void 0 ? lastEnd : void 0;
		if (++count > 25) return void 0;
		const end = at;
		const gapStart = at;
		while (at < limit && space(text[at])) at++;
		if (at === limit && at < text.length) return quote === void 0 ? lastEnd : void 0;
		const gap = text.slice(gapStart, at);
		if (gap.length > MAX_GAP_CHARS) return quote === void 0 ? lastEnd : void 0;
		if (paragraph(gap)) {
			if (quote === void 0 && COUNTS.has(count)) return end;
			return quote === void 0 ? lastEnd : void 0;
		}
		if (COUNTS.has(count)) lastEnd = end;
		if (alpha(text[at])) {
			if (quote !== void 0 || !COUNTS.has(count)) continue;
			let next = at;
			while (next < limit && alpha(text[next])) next++;
			if (next - at <= 8 && WORDS.has(text.slice(at, next).toLowerCase())) continue;
			return end;
		}
		if (quote !== void 0) return COUNTS.has(count) && text[at] === quote ? end : void 0;
		if (!COUNTS.has(count)) return at >= text.length ? void 0 : lastEnd;
		if (at === text.length || TERMINATORS.has(text[at])) return end;
		if (text[at] === "." && (at + 1 === text.length || space(text[at + 1]))) return end;
		return end;
	}
	return quote === void 0 && COUNTS.has(count) ? lastEnd : void 0;
}
/**
* Find complete English-wordlist mnemonic candidates after an explicit label.
* Vocabulary, length and context are not proof of a checksum or a live wallet.
* Generic recovery formats need not use BIP39 checksums; 25 words are accepted
* only as a vocabulary-compatible candidate, not as a BIP39-valid mnemonic.
* Other wordlists, numbered/comma-separated lists and distant prose are outside
* this scanner's scope. Bare seed needs an assignment/copula or phrase/words
* suffix because seed itself is in the wordlist. Bounds reject a candidate
* instead of masking a prefix; rejected lexical runs are drained once linearly.
*/
function mnemonicSpans(text) {
	const found = [];
	const cues = new RegExp(CUE.source, CUE.flags);
	for (let cue = cues.exec(text); cue; cue = cues.exec(text)) {
		const after = cue.index + cue[0].length;
		const bridge = BRIDGE.exec(text.slice(after, after + MAX_CUE_GAP + 1));
		if (!bridge || bridge[0].length > MAX_CUE_GAP || paragraph(bridge[0])) continue;
		if (/^seed/i.test(cue[0]) && !/[:=：]|\b(?:is|are)\b/i.test(bridge[0])) {
			if (cue[0].toLowerCase() === "seed") continue;
			const previous = /\b([A-Za-z]{3,8})[ \t]{1,64}$/.exec(text.slice(Math.max(0, cue.index - 74), cue.index));
			if (previous && WORDS.has(previous[1].toLowerCase())) continue;
		}
		const start = after + bridge[0].length;
		const end = phraseEnd(text, start, bridge[1] === void 0 ? void 0 : QUOTES[bridge[1]]);
		if (end === void 0) {
			cues.lastIndex = Math.max(cues.lastIndex, nextRun(text, start));
			continue;
		}
		found.push({
			start,
			end,
			kind: "SECRET",
			by: "rule"
		});
		cues.lastIndex = end;
	}
	return found;
}
// src/gateway/redact/glassbox.ts
/**
* The glassbox detector as a finder for the gateway's Masker (the merge's
* "one rule library").
*
* Where both libraries cover the same ground the gateway's own rules stay the
* authority: they carry the exclusion work (a public key, a file name, a
* short sample, an order id that merely looks like a phone number) that the
* automatic layer needs and a review-first composer does not. Glassbox adds
* only the categories the gateway has no rule for: wallet addresses, IP/MAC
* addresses and other identity documents (its phone, e-mail, ID card, bank
* card, API key, generic secret and PEM rules would only repeat what the
* gateway already finds, less precisely). Connection strings stay the
* gateway's own DSN rule's business: glassbox's matches a URL's
* `user:pass@host` as a whole and would swallow the URL around it.
*
* Every rule-level hit of those categories is masked, not only the ones
* glassbox would tick in its review bar: the gateway is the automatic layer,
* so a wallet address or a private address is masked there even though the
* composer leaves those findings unchecked. The entropy scanner is off — the
* gateway keeps its own named rules and none of glassbox's low-confidence
* guesses. Each value maps to a gateway kind, so placeholders, records, the
* store and the restorer treat it like any other masked value.
*
* The gate is the one shared 13-category grid: the three glassbox-only
* categories run when their own category is on.
*/
/** The gateway kind a glassbox category goes as. */
const GLASSBOX_KIND = {
	phone: "PHONE",
	idcard: "ID_CARD",
	bankcard: "BANK_CARD",
	email: "EMAIL",
	identity: "IDENTITY",
	apikey: "API_KEY",
	secret: "SECRET",
	pem: "PRIVATE_KEY",
	crypto: "CRYPTO",
	network: "NETWORK",
	dsn: "DSN",
	suspicious: "SUSPICIOUS",
	dictionary: "TERM"
};
/** The glassbox categories the gateway has no rule of its own for. */
const GLASSBOX_ONLY = [
	"crypto",
	"network",
	"identity"
];
/**
* The spans glassbox finds in `s`, in `s`'s own coordinates. Only its own
* unique categories run here (the gateway's rules stay the authority for the
* rest), gated by the same unified category grid the masker uses.
*/
function glassboxSpans(s, gate) {
	const categories = {};
	for (const c of GLASSBOX_ONLY) categories[c] = gate[c] === true;
	if (!glassboxEnabled(categories)) return [];
	return scanDraft(s, {
		categories,
		highEntropy: "off"
	}).map((hit) => ({
		start: hit.start,
		end: hit.end,
		kind: GLASSBOX_KIND[hit.category],
		by: "rule"
	}));
}
function glassboxEnabled(categories) {
	return GLASSBOX_ONLY.some((c) => categories[c] === true);
}
// src/gateway/redact/json.ts
/** Where each code unit of the decoded string literal text[i:end] starts in text, and its closing quote last. */
function rawOffsets(text, i, end) {
	const at = [];
	for (let j = i + 1; j < end - 1; j++) {
		at.push(j);
		if (text.charCodeAt(j) === 92) j += text[j + 1] === "u" ? 5 : 1;
	}
	at.push(end - 1);
	return Int32Array.from(at);
}
/** The walked text, or null when `text` is not one JSON value. */
function walkJSON(text, fn, keyFn, options = {}) {
	const out = [];
	let last = 0;
	const ws = (i) => {
		while (i < text.length) {
			const c = text.charCodeAt(i);
			if (c !== 32 && c !== 9 && c !== 10 && c !== 13) break;
			i++;
		}
		return i;
	};
	/** The end (past the closing quote) of the string literal at i, and whether it has escapes; -1 if unterminated. */
	const str = (i) => {
		let escaped = false;
		for (let j = i + 1; j < text.length; j++) {
			const c = text.charCodeAt(j);
			if (c === 92) {
				escaped = true;
				j++;
			} else if (c === 34) return {
				end: j + 1,
				escaped
			};
		}
		return {
			end: -1,
			escaped
		};
	};
	const decode = (i, end, escaped) => {
		if (!escaped) return text.slice(i + 1, end - 1);
		try {
			const v = JSON.parse(text.slice(i, end));
			return typeof v === "string" ? v : void 0;
		} catch {
			return;
		}
	};
	const join = (path, k) => path === "" ? k : `${path}.${k}`;
	const value = (i, path, shown, key, segments) => {
		if (i >= text.length) return -1;
		const c = text[i];
		if (c === "{") {
			i = ws(i + 1);
			if (text[i] === "}") return i + 1;
			const names = options.rejectDuplicateKeys ? /* @__PURE__ */ new Set() : void 0;
			for (;;) {
				if (text[i] !== "\"") return -1;
				const at = i;
				const k = str(i);
				if (k.end < 0) return -1;
				const name = decode(i, k.end, k.escaped);
				if (name === void 0) return -1;
				if (names?.has(name)) throw new Error("request JSON contains duplicate object keys");
				names?.add(name);
				const named = keyFn?.(path, shown, name, segments);
				const wireName = typeof named === "string" ? named : named?.text ?? name;
				const shownName = typeof named === "string" ? named : named?.shown ?? wireName;
				const childPath = join(path, name);
				const childShown = join(shown, shownName);
				if (wireName !== name) {
					out.push(text.slice(last, at), JSON.stringify(wireName));
					last = k.end;
				}
				i = ws(k.end);
				if (text[i] !== ":") return -1;
				i = value(ws(i + 1), childPath, childShown, name, [...segments, name]);
				if (i < 0) return -1;
				i = ws(i);
				if (text[i] === ",") {
					i = ws(i + 1);
					continue;
				}
				if (text[i] === "}") return i + 1;
				return -1;
			}
		}
		if (c === "[") {
			const start = i;
			i = ws(i + 1);
			if (text[i] === "]") {
				options.arrayFn?.(path, shown, key, text.slice(start, i + 1), segments, {
					start,
					end: i + 1,
					length: 0,
					numbers: true
				});
				return i + 1;
			}
			let numbers = true;
			for (let n = 0;; n++) {
				if (text[i] !== "-" && !/[0-9]/.test(text[i])) numbers = false;
				const childPath = join(path, String(n));
				i = value(i, childPath, shown === path ? childPath : join(shown, String(n)), key, [...segments, String(n)]);
				if (i < 0) return -1;
				i = ws(i);
				if (text[i] === ",") {
					i = ws(i + 1);
					continue;
				}
				if (text[i] === "]") {
					options.arrayFn?.(path, shown, key, text.slice(start, i + 1), segments, {
						start,
						end: i + 1,
						length: n + 1,
						numbers
					});
					return i + 1;
				}
				return -1;
			}
		}
		if (c === "\"") {
			const s = str(i);
			if (s.end < 0) return -1;
			const v = decode(i, s.end, s.escaped);
			if (v === void 0) return -1;
			const t = fn(path, shown, key, v, segments, {
				start: i,
				end: s.end,
				escaped: s.escaped
			});
			if (typeof t !== "string") {
				if (t.length === 0) return s.end;
				const at = s.escaped ? rawOffsets(text, i, s.end) : void 0;
				const raw = (d) => at ? at[d] : i + 1 + d;
				for (const e of t) {
					out.push(text.slice(last, raw(e.start)), jsonEscape(e.text));
					last = raw(e.end);
				}
			} else if (t !== v) {
				out.push(text.slice(last, i), JSON.stringify(t));
				last = s.end;
			}
			return s.end;
		}
		let j = i;
		while (j < text.length && !",]} 	\r\n".includes(text[j])) j++;
		return j === i ? -1 : j;
	};
	const end = value(ws(0), "", "", "", []);
	if (end < 0 || ws(end) !== text.length) return null;
	if (last === 0) return text;
	out.push(text.slice(last));
	return out.join("");
}
/** `s` as it goes between the quotes of a JSON string. */
function jsonEscape(s) {
	return JSON.stringify(s).slice(1, -1);
}
/**
* Whether a string under `key` holds JSON text of its own (a tool call's
* arguments, whole or streamed in pieces), so the vendor reads it after one
* more unescaping and a value goes back into it escaped.
*/
function asJSON(key, eventType) {
	return key === "arguments" || key === "partial_json" || key === "delta" && eventType.includes("arguments");
}
/**
* Keys whose strings the vendor needs as they are: ids, names and kinds, and
* what is sealed or encoded. magpie json.go `kept`: a tool's name masked is a
* 400 on every turn that replays the call.
*/
const KEPT = /* @__PURE__ */ new Set([
	"signature",
	"encrypted_content",
	"data",
	"thoughtSignature",
	"thought_signature",
	"model",
	"id",
	"tool_use_id",
	"call_id",
	"item_id",
	"type",
	"role",
	"name",
	"namespace",
	"server_label",
	"server_name",
	"previous_response_id",
	"prompt_cache_key",
	"media_type",
	"mime_type",
	"mimeType",
	"url",
	"image_url",
	"file_id",
	"reasoning_effort",
	"effort",
	"stop_reason",
	"finish_reason",
	"status",
	"object",
	"event"
]);
/** Keys whose strings a vendor sealed with a signature: they go back exactly as it wrote them. */
const SIGNATURE_KEYS = /* @__PURE__ */ new Set([
	"signature",
	"thoughtSignature",
	"thought_signature",
	"encrypted_content"
]);
// src/gateway/redact/images.ts
/**
* How many image inputs a request carries (docs/adr/0046).
*
* The gateway masks text and leaves image bytes alone: it never decodes a
* picture, never reads pixels and never fetches a remote URL. This counts the
* places an image goes out from, so a request with images is recorded as
* "not scanned" and can be blocked by the `images` setting.
*
* Recognition is structural, not heuristic: an image part under a content
* array (`content`, `parts`, a top-level Responses `input` array) or a string
* that is exactly an image data URL. Tool definitions and schemas are skipped,
* so a JSON Schema `type: "image"` is not mistaken for a picture.
*/
const IMAGE_PART_TYPES = /* @__PURE__ */ new Set([
	"image_url",
	"input_image",
	"image"
]);
const IMAGE_CONTAINERS = /* @__PURE__ */ new Set([
	"content",
	"parts",
	"system"
]);
/** Subtrees that describe tools, not the request's content. */
const DEF_KEYS$1 = /* @__PURE__ */ new Set([
	"tools",
	"functions",
	"toolHistory",
	"input_schema",
	"parameters"
]);
/** A whole string that is an image data URL, whatever field it sits in. */
const DATA_IMAGE = /^data:image\/[a-z0-9.+-]+(?:[;,]|$)/i;
/** Gemini image carriers: a MIME type on the payload decides whether it is a picture. */
const GEMINI_IMAGE_KEYS = [
	"inlineData",
	"inline_data",
	"fileData",
	"file_data"
];
function isObject$2(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
function mimeIsImage(v) {
	const mime = v.mimeType ?? v.mime_type;
	return typeof mime === "string" && mime.toLowerCase().startsWith("image/");
}
function isImagePart(part) {
	if (!isObject$2(part)) return false;
	if (typeof part.type === "string" && IMAGE_PART_TYPES.has(part.type)) return true;
	for (const key of GEMINI_IMAGE_KEYS) {
		const carrier = part[key];
		if (isObject$2(carrier) && mimeIsImage(carrier)) return true;
	}
	return false;
}
/** Number of image positions in `doc`, for a model request body or a structured llm/stream request. */
function countImages(doc) {
	let n = 0;
	const visit = (node, container, inDefinition) => {
		if (typeof node === "string") {
			if (!inDefinition && DATA_IMAGE.test(node)) n++;
			return;
		}
		if (Array.isArray(node)) {
			for (const child of node) {
				if (container && isImagePart(child)) {
					n++;
					continue;
				}
				visit(child, false, inDefinition);
			}
			return;
		}
		if (!isObject$2(node)) return;
		for (const [key, value] of Object.entries(node)) {
			const inDefs = inDefinition || DEF_KEYS$1.has(key);
			if (Array.isArray(value)) {
				const isContainer = IMAGE_CONTAINERS.has(key) || key === "input" && node === doc;
				visit(value, isContainer, inDefs);
			} else visit(value, false, inDefs);
		}
	};
	visit(doc, false, false);
	return n;
}
// src/gateway/protect.ts
const ENV_OPEN = "<env>";
const ENV_CLOSE = "</env>";
/** Every `<env>` … `</env>` block of `s`; one with no closing tag runs to the end of `s`. */
function envBlockRanges(s) {
	const ranges = [];
	let from = 0;
	for (;;) {
		const start = s.indexOf(ENV_OPEN, from);
		if (start < 0) break;
		const close = s.indexOf(ENV_CLOSE, start + 5);
		const end = close < 0 ? s.length : close + 6;
		ranges.push({
			start,
			end
		});
		from = end;
	}
	return ranges;
}
/** The request's own tool definitions: Chat Completions, Responses and Anthropic `tools`, and the legacy `functions`. */
const TOOL_ROOTS = ["tools", "functions"];
function under(path, roots) {
	for (const r of roots) if (typeof path === "string") {
		if (typeof r === "string" && (r === "" || path === r || path.startsWith(`${r}.`))) return true;
	} else {
		const segments = typeof r === "string" ? [r] : r;
		if (segments.length <= path.length && segments.every((s, i) => s === path[i])) return true;
	}
	return false;
}
/** The last (`end`) or first `n` characters of `s` with its runs of white space made one space. */
function clip(s, n, end) {
	const flat = s.replace(/\s+/g, " ");
	const chars = [...flat];
	if (chars.length <= n) return flat;
	return end ? `…${chars.slice(-n).join("")}` : `${chars.slice(0, n).join("")}…`;
}
/** The role and block type along a structural path, the innermost of each. */
function placeOf(doc, path, segments = path.split(".")) {
	const place = { path };
	let node = doc;
	for (const seg of segments) {
		if (typeof node !== "object" || node === null) break;
		if (!Array.isArray(node)) {
			const o = node;
			if (typeof o.role === "string") place.role = o.role;
			if (typeof o.type === "string") place.type = o.type;
		}
		node = Object.hasOwn(node, seg) ? node[seg] : void 0;
	}
	return place;
}
/** Unsupported array types carry no input data in their error or cause. */
var PrivateArrayTypeError = class extends Error {
	constructor(reason = "type") {
		super(reason === "type" ? "private key arrays in structured JSON cannot be safely replaced without changing their type" : "private key array text exceeds the safe exact-restoration limit");
		this.name = "PrivateArrayTypeError";
	}
};
/** A key holding an identifier the vendor matches against another (tool_call_id against its call's id). */
function isID(key) {
	return key === "id" || key === "ids" || key.endsWith("_id") || key.endsWith("_ids") || key.endsWith("Id") || key.endsWith("Ids");
}
/**
* The request's own keys whose values the agent defines for the vendor to read
* as structure (magpie json.go `defKeys`): only a description in them is masked.
*/
const DEF_KEYS = [
	"tools",
	"tool_choice",
	"functions",
	"function_call",
	"toolConfig",
	"tool_config",
	"response_format",
	"text",
	"reasoning",
	"include",
	"output_format",
	"output_config",
	"generationConfig",
	"generation_config",
	"stream_options",
	"client_metadata"
];
/** Root fields that identify a model-request candidate, before duplicate members are checked. */
const MODEL_ROOT_KEYS = [
	"messages",
	"input",
	"contents",
	"prompt"
];
/** Known protocol container names are structural only at the request's root. */
const ROOT_KEYS = /* @__PURE__ */ new Set([
	...MODEL_ROOT_KEYS,
	...DEF_KEYS,
	"system",
	"instructions",
	"systemInstruction"
]);
/** Responses input items that carry tools. */
const DEF_ITEMS = /* @__PURE__ */ new Set(["additional_tools", "tool_search_output"]);
function isObject$1(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
/** Validate the parsed byte values, not one particular JSON number or whitespace spelling. */
function canonicalKeypair(raw, info, room) {
	if (info.length !== 64 || !info.numbers) return void 0;
	return canonicalKeypairValue(JSON.parse(raw), room);
}
function canonicalKeypairValue(value, room) {
	if (!Array.isArray(value) || value.length !== 64 || !value.every((v) => Number.isInteger(v) && v >= 0 && v <= 255)) return void 0;
	const canonical = JSON.stringify(value);
	return cryptoSpans(canonical, room).some((f) => f.start === 0 && f.end === canonical.length) ? canonical : void 0;
}
/**
* Whether one bare JSON array is a verified keypair, which has no string form a
* store could use: the model path refuses such a body, and so does egress
* (docs/adr/0041, 0042). The budget is per call, as each body gets its own.
*/
function isVerifiedKeypair(raw, info) {
	return canonicalKeypair(raw, info, { left: 256 }) !== void 0;
}
/**
* A chat (`messages`), Responses (`input`), Gemini and Vertex (`contents`) or
* a completion (`prompt`, and `input` as one string) request, or one message of
* one: the shapes this gateway rewrites.
*/
function isModelRequest(doc) {
	if (!isObject$1(doc)) return false;
	return Array.isArray(doc.messages) || Array.isArray(doc.input) || typeof doc.input === "string" || Array.isArray(doc.contents) || typeof doc.prompt === "string" || isMessageEnvelope(doc);
}
/** The roles a message carries: the vocabulary that tells one apart from a body that merely has a `role` field. */
const MESSAGE_ROLES = /* @__PURE__ */ new Set([
	"system",
	"developer",
	"user",
	"assistant",
	"tool"
]);
/**
* One message on its own instead of a request holding them: `role` and
* `content`, which is exactly what the walker already rewrites at
* `messages.<i>`. The session upload of a memory service sends each message
* this way when its batch endpoint is unavailable
* (`@openviking/dsh-memory-plugin`, `shared/batch-send.mjs:61`), so the same
* content left under a shape nothing recognised (docs/adr/0001). The role has
* to be a conversation role and the content a body of it, so a request that
* merely names one is not rewritten.
*/
function isMessageEnvelope(doc) {
	const role = doc.role;
	if (typeof role !== "string" || !MESSAGE_ROLES.has(role.toLowerCase())) return false;
	return typeof doc.content === "string" || Array.isArray(doc.content);
}
function definitions(doc) {
	const defs = [];
	for (const k of DEF_KEYS) {
		if (!(k in doc)) continue;
		if (k === "text" && !isObject$1(doc[k])) continue;
		defs.push([k]);
	}
	const items = doc.input;
	if (Array.isArray(items)) items.forEach((it, i) => {
		if (isObject$1(it) && typeof it.type === "string" && DEF_ITEMS.has(it.type)) defs.push([
			"input",
			String(i),
			"tools"
		]);
	});
	return defs;
}
/** Paths of tool calls' arguments as objects (Anthropic tool_use input, Gemini functionCall args): their keys are the tool's. */
function argPaths(doc) {
	const args = [];
	const visit = (path, key, v) => {
		if (Array.isArray(v)) {
			v.forEach((c, i) => visit([...path, String(i)], key, c));
			return;
		}
		if (!isObject$1(v)) return;
		const t = typeof v.type === "string" ? v.type : "";
		for (const [k, c] of Object.entries(v)) {
			const p = [...path, k];
			if (k === "input" && (t === "tool_use" || t === "server_tool_use") || k === "args" && (key === "functionCall" || key === "function_call") || k === "arguments" && key === "function" && isObject$1(c)) {
				args.push(p);
				continue;
			}
			visit(p, k, c);
		}
	};
	visit([], "", doc);
	return args;
}
function keepIn(path, key, s, args, defs) {
	if (s.startsWith("data:")) return true;
	if (under(path, args)) return false;
	if (under(path, defs)) return key !== "description";
	return KEPT.has(key) || isID(key);
}
/** Keys whose strings are URLs the vendor may fetch: a signed one must go as it is, byte for byte. */
const URL_KEYS = /* @__PURE__ */ new Set(["url", "image_url"]);
/** A URL carrying a signature: masking any part of it breaks the fetch it was made for. */
const SIGNED_URL = /[?&](?:X-Amz-(?:Signature|Credential|Security-Token)|X-Goog-(?:Signature|Credential)|Signature|sig|hmac|token|access_token)=/i;
function isSignedURL(s) {
	return SIGNED_URL.test(s);
}
/**
* Whether `path` is text the host writes: the system prompt of a chat, the
* `system` blocks of Anthropic, the `instructions` of Responses, Gemini's
* `systemInstruction`. Only there is an `<env>` block protected: a user
* message, a tool result or a tool's arguments may quote one by accident, and
* protecting it would send the rest of that string in the clear (ADR-0004).
*/
function hostEnvPath(path, doc) {
	const root = path[0];
	if (root === "instructions" || root === "system" || root === "systemInstruction") return true;
	if (root !== "messages" && root !== "input" || path.length < 3) return false;
	const index = path[1];
	if (index === void 0 || !/^(0|[1-9]\d*)$/.test(index)) return false;
	const list = doc[root];
	const item = Array.isArray(list) ? list[Number(index)] : void 0;
	if (!isObject$1(item)) return false;
	return item.role === "system" || item.role === "developer";
}
/**
* Whether a key goes as it is: the protocol's own keys (a masked `role` or
* `type` is a request the vendor cannot read), the keys the agent defines for
* the vendor to read as structure, and a tool call's argument names, which are
* the tool's own schema (docs/adr/0029).
*/
function keepKey(path, name, args, defs) {
	if (KEPT.has(name) || isID(name)) return true;
	if (path.length === 0 && ROOT_KEYS.has(name)) return true;
	const child = [...path, name];
	return under(child, args) || under(child, defs);
}
function overlaps(f, r) {
	return f.start < r.end && f.end > r.start;
}
/** A value found in JSON text, as the vendor and the agent read it: a JSON string's text unescaped. */
function unescaped(v) {
	if (!v.includes("\\")) return v;
	try {
		const u = JSON.parse(`"${v}"`);
		return typeof u === "string" ? u : v;
	} catch {
		return v;
	}
}
/**
* Swaps the secrets of a model request for placeholders, by magpie's
* semantics (internal/redact/redact.go `mask`, json.go `MaskJSON`).
*/
var Masker = class {
	#key;
	#table;
	#options;
	#memo;
	#categories;
	#fingerprint;
	constructor(key, table, options, memo = new SentMemo()) {
		this.#key = key;
		this.#table = table;
		this.#options = options;
		this.#memo = memo;
		this.#categories = maskCategories(options);
		this.#fingerprint = PRIVACY_CATEGORIES.map((c) => this.#categories[c] ? "1" : "0").join("");
	}
	/** The placeholder `value` of `kind` goes as, remembered for the reply. */
	placeholder(kind, value) {
		const p = tagOf(this.#key, kind, value);
		this.#table.put(p, kind, value);
		return p;
	}
	/**
	* What `value` of `kind` goes as: a made-up key of its form where shape is
	* on and it can be one (its name, as in API_KEY=…, stays), else its
	* placeholder. `id` is the placeholder or made-up key, as the record keeps it.
	*/
	#standIn(kind, value, preview) {
		if (this.#options.egress) {
			const id = egressTagOf(this.#key, kind, value);
			return {
				text: id,
				id
			};
		}
		if (this.#options.shape) {
			const [name, k] = splitName(value);
			const f = shapeOf(this.#key, kind, k);
			if (f !== void 0 && (preview || this.#table.putShape(f, kind, k))) return {
				text: name + f,
				id: f
			};
		}
		const p = preview ? tagOf(this.#key, kind, value) : this.placeholder(kind, value);
		return {
			text: p,
			id: p
		};
	}
	/**
	* `text` with every model placeholder in it rewritten as the egress marker of
	* the same value (docs/adr/0042). The head is derived again, so the stored
	* marker names nothing this gateway can put a value back from, even for a
	* value it masked for a model a moment earlier.
	*/
	adoptEgress(text) {
		const found = bodies(text);
		if (found.length === 0) return text;
		let out = text;
		for (let i = found.length - 1; i >= 0; i--) {
			const f = found[i];
			if (f.namespace !== "DSH_REDACTED") continue;
			const kind = KNOWN_KIND_SET.has(f.kind.toUpperCase()) ? f.kind : "CUSTOM";
			out = `${out.slice(0, f.start)}${egressTagFrom(this.#key, kind, f.hash)}${out.slice(f.end)}`;
		}
		return out;
	}
	/** Whether the unified grid turns on the category that owns `kind`. */
	#on(kind) {
		return this.#categories[kindCategory(kind)] === true;
	}
	#covers = (kind) => this.#on(kind);
	/** Whether the grid leaves anything at all to find. */
	#anyOn() {
		return PRIVACY_CATEGORIES.some((c) => this.#categories[c] === true);
	}
	/**
	* Masks one string. `escaped` says it holds JSON text of its own (a tool
	* call's arguments): the finders read it as the vendor does, no value starts
	* or ends inside an escape or crosses a string's quote, and what is
	* remembered is the value unescaped, so the reply gets back what the agent
	* wrote. Nothing inside `keep` is touched.
	*/
	maskText(raw, escaped = false, keep = [], at, trueforms) {
		const pass = {
			route: "",
			preview: false,
			hits: [],
			...trueforms ? { trueforms } : {},
			...this.#options.context && at ? { at } : {}
		};
		const { text, n } = this.#mask(raw, escaped, keep, pass);
		return {
			text,
			n,
			hits: pass.hits
		};
	}
	/** maskText with nothing remembered: each value goes as the placeholder it would have (`/privacy test`). */
	preview(raw) {
		const pass = {
			route: "",
			preview: true,
			hits: []
		};
		const { text, n } = this.#mask(raw, false, [], pass);
		return {
			text,
			n,
			hits: pass.hits
		};
	}
	/**
	* The key `raw` as it goes, masked like any other string: it has no text
	* around it to keep and no place of its own, so the caller names where it
	* was. A key that reads as no value comes back as it is, with no hits
	* (docs/adr/0029).
	*/
	maskKey(raw, route, trueforms) {
		const pass = {
			route,
			preview: false,
			hits: [],
			warned: [],
			shown: raw,
			...trueforms ? { trueforms } : {}
		};
		if (this.#options.context) pass.at = { path: "" };
		const { text, n } = this.#mask(raw, false, [], pass);
		return {
			text,
			n,
			hits: pass.hits,
			shown: pass.shown ?? text,
			...pass.warned?.length ? { warned: pass.warned } : {}
		};
	}
	/**
	* The values of a string; with `view` (escaped), the finders read its text
	* and the values come back as places in `raw`. The rules read the view's
	* match text, where a quote an escape wrote inside a value stays in it.
	* `knownOnly` is for a URL the vendor fetches: only a value already masked
	* goes back as its placeholder, no rule rewrites a link (ADR-0004).
	*/
	#find(raw, view, escaped, pass, knownOnly = false) {
		const o = this.#options;
		const s = view?.text ?? raw;
		const forRules = view?.match ?? raw;
		let low;
		let lowRules;
		const lower = () => low ??= lowerASCII(s);
		const lowerRules = () => lowRules ??= lowerASCII(forRules);
		const cookies = !knownOnly && this.#categories.secret ? cookieSpans(s, o.cookies, lower) : [];
		let found = !knownOnly && this.#categories.dictionary && o.words && o.words.length > 0 ? wordSpans(s, o.words) : [];
		if (!knownOnly) {
			if (this.#categories.pem) found.push(...cryptoSpans(s, this.#room(pass)));
			if (this.#categories.secret) found.push(...mnemonicSpans(s));
			for (const r of rules) {
				if (!this.#covers(r.kind)) continue;
				found.push(...ruleSpans(r, forRules, lowerRules, view));
			}
			found.push(...glassboxSpans(s, this.#categories));
			if (this.#categories.secret) found.push(...multilineSpans(s, escaped ? raw : void 0, view));
			if (this.#categories.phone) found.push(...phoneSpans(s));
		}
		if (this.#anyOn()) {
			const known = () => this.#table.knownSpans(s, this.#covers);
			const spans = pass.preview ? known() : this.#memo.spans(pass.route, this.#fingerprint, s, known);
			for (const k of spans) found.push({
				...k,
				by: "known"
			});
		}
		found = found.filter((f) => f.by !== "rule" || f.kind !== "SECRET" || !publicWalletHex(s, f.start, f.end));
		if (cookies.length > 0) found = [...cookies, ...found.filter((f) => f.by === "word" || !cookies.some((c) => overlaps(f, c)))];
		found = noNumbers(s, noIDs(s, found));
		if (view) found = inRaw(raw, view, found);
		return escaped ? inStrings(raw, found) : found;
	}
	/** One derivation budget per masked string pass; the whole request shares it. */
	#room(pass) {
		return pass.budget ??= { left: 256 };
	}
	/** Only complete numeric arrays of 64 parsed values receive expensive keypair validation. */
	#parsedArrays(raw, room) {
		if (!raw.includes("[")) return [];
		try {
			JSON.parse(raw);
		} catch (err) {
			if (err instanceof SyntaxError) return [];
			throw err;
		}
		const out = [];
		walkJSON(raw, (_path, _shown, _key, value, _segments, info) => {
			const text = value.trim();
			if (text.startsWith("[") && text.endsWith("]")) {
				let decoded;
				try {
					decoded = JSON.parse(text);
				} catch (err) {
					if (!(err instanceof SyntaxError)) throw err;
				}
				const canonical = canonicalKeypairValue(decoded, room);
				if (canonical !== void 0) out.push({
					start: info.start + 1,
					end: info.end - 1,
					canonical,
					bare: false
				});
			}
			return value;
		}, void 0, { arrayFn: (_path, _shown, _key, wire, _segments, info) => {
			const canonical = canonicalKeypair(wire, info, room);
			if (canonical !== void 0) out.push({
				start: info.start,
				end: info.end,
				canonical,
				bare: true
			});
		} });
		return out;
	}
	/** Reuse ordinary non-mask auditing without recursively revalidating an already canonical array. */
	#arrayPolicy(raw, canonical, pass) {
		if (raw.length > 16384) throw new PrivateArrayTypeError("size");
		const before = pass.hits.length;
		this.#mask(canonical, true, [], pass, false, true);
		const hit = pass.hits[before];
		if (hit && raw !== canonical) {
			pass.trueforms?.push([raw, hit.placeholder]);
			if (hit.action === "warn") pass.warned?.push([raw, hit.placeholder]);
		}
	}
	/** The masked string, how many values went, and each change as an edit of `raw`. */
	#mask(raw, escaped, keep, pass, knownOnly = false, canonicalArray = false) {
		const o = this.#options;
		const none = {
			text: raw,
			n: 0,
			edits: []
		};
		if (raw.length < 3 || !this.#anyOn() && !(o.words && o.words.length > 0)) return none;
		const view = escaped && raw.includes("\\") ? decodedView(raw) : void 0;
		let found = this.#find(raw, view, escaped, pass, knownOnly);
		const arrays = this.#categories.pem && !knownOnly && !canonicalArray ? this.#parsedArrays(raw, this.#room(pass)) : [];
		const byStart = new Map(arrays.map((array) => [array.start, array]));
		if (arrays.length > 0) {
			found = found.filter((f) => f.by !== "rule" || f.kind !== "PRIVATE_KEY" || byStart.get(f.start)?.end !== f.end);
			found.push(...arrays.map((array) => ({
				start: array.start,
				end: array.end,
				kind: "PRIVATE_KEY",
				by: "rule",
				bare: escaped && array.bare
			})));
		}
		if (found.length === 0) return none;
		const fixed = [...keep];
		const ours = (kind) => !this.#options.egress || KNOWN_KIND_SET.has(kind.toUpperCase());
		if (view !== void 0) {
			const seen = bodies(view.text);
			if (seen.length > 0) fixed.push(...inRaw(raw, view, seen.filter((b) => ours(b.kind)).map((b) => ({
				...b,
				by: "known"
			}))));
			const stale = stalePlaceholders(view.text).filter((s) => KNOWN_KIND_SET.has(s.kind));
			if (stale.length > 0) fixed.push(...inRaw(raw, view, stale.map((s) => ({
				...s,
				by: "known"
			}))));
		} else {
			if (hasPlaceholder(raw)) fixed.push(...bodies(raw).filter((b) => ours(b.kind)));
			const stale = stalePlaceholders(raw).filter((s) => KNOWN_KIND_SET.has(s.kind));
			if (stale.length > 0) fixed.push(...stale.map((s) => ({
				...s,
				by: "known"
			})));
		}
		if (this.#table.shapes > 0) {
			if (this.#options.egress) for (const sp of this.#table.shapeSpans(raw)) {
				const kind = this.#table.shapeKind(sp.shape);
				if (kind !== void 0) found.push({
					start: sp.start,
					end: sp.end,
					kind,
					by: "known"
				});
			}
			else fixed.push(...this.#table.shapeSpans(raw));
		}
		if (fixed.length > 0) found = found.filter((f) => !fixed.some((r) => overlaps(f, r)));
		if (found.some((f) => byStart.get(f.start)?.end === f.end && (escaped ? unescaped(raw.slice(f.start, f.end)) : raw.slice(f.start, f.end)).length > 16384)) throw new PrivateArrayTypeError("size");
		if (found.some((f) => f.bare === true && f.kind === "PRIVATE_KEY" && raw[f.start] === "[" && raw[f.end - 1] === "]" && o.actions?.[f.kind] === void 0)) throw new PrivateArrayTypeError();
		found.sort((a, b) => a.start - b.start || b.end - a.end);
		const out = [];
		const edits = [];
		let last = 0;
		let next = 0;
		let n = 0;
		const context = pass.at !== void 0;
		const safe = [];
		let safeLen = 0;
		let safeLast = 0;
		const marks = [];
		const protectedRanges = context ? [...keep].sort((a, b) => a.start - b.start) : [];
		let protectedAt = 0;
		const auditSlice = (start, end) => {
			if (protectedRanges.length === 0) return raw.slice(start, end);
			const pieces = [];
			let from = start;
			while (protectedAt < protectedRanges.length) {
				const r = protectedRanges[protectedAt];
				if (r.end <= from) {
					protectedAt++;
					continue;
				}
				if (r.start >= end) break;
				pieces.push(raw.slice(from, Math.max(from, r.start)), "…");
				from = Math.min(end, Math.max(from, r.end));
				if (r.end > end) break;
				protectedAt++;
			}
			pieces.push(raw.slice(from, end));
			return pieces.join("");
		};
		const mark = (hit, start, end, shown) => {
			if (!context && pass.shown === void 0) return;
			const piece = auditSlice(safeLast, start);
			safe.push(piece, shown);
			marks.push({
				hit,
				at: safeLen + piece.length,
				len: shown.length
			});
			safeLen += piece.length + shown.length;
			safeLast = end;
		};
		for (const f of found) {
			if (f.start < next) continue;
			next = f.end;
			const written = raw.slice(f.start, f.end);
			const v = f.term ?? (escaped ? unescaped(written) : written);
			const action = o.actions?.[f.kind];
			const h = hint(f.kind, v, PERSONAL_KINDS.has(f.kind));
			if (action !== void 0) {
				const tag = tagOf(this.#key, f.kind, v);
				const hit = {
					placeholder: tag,
					kind: f.kind,
					by: f.by,
					head: f.head ?? h.head,
					...h.tail ? { tail: h.tail } : {},
					len: h.len,
					action
				};
				pass.hits.push(hit);
				pass.trueforms?.push([v, tag]);
				mark(hit, f.start, f.end, tag);
				if (action === "warn" && pass.warned) pass.warned.push([written, tag]);
				if (!pass.preview) continue;
			}
			const p = action === void 0 ? this.#standIn(f.kind, v, pass.preview) : {
				text: tagOf(this.#key, f.kind, v),
				id: ""
			};
			const text = f.bare ? `"${p.text}"` : p.text;
			out.push(raw.slice(last, f.start), text);
			edits.push({
				start: f.start,
				end: f.end,
				text
			});
			if (action === void 0) {
				const hit = {
					placeholder: p.id,
					kind: f.kind,
					by: f.by,
					head: f.head ?? h.head,
					...h.tail ? { tail: h.tail } : {},
					len: h.len
				};
				pass.hits.push(hit);
				pass.trueforms?.push([v, p.id]);
				if (o.shape) {
					const [name, key] = splitName(v);
					if (name !== "") pass.trueforms?.push([key, p.id]);
				}
				mark(hit, f.start, f.end, text);
			}
			last = f.end;
			n++;
		}
		if (marks.length > 0) {
			safe.push(auditSlice(safeLast, raw.length));
			const all = safe.join("");
			if (pass.shown !== void 0) pass.shown = all;
			if (context) for (const m of marks) {
				m.hit.before = clip(all.slice(Math.max(0, m.at - 320), m.at), 80, true);
				m.hit.after = clip(all.slice(m.at + m.len, m.at + m.len + 320), 80, false);
				if (pass.at) m.hit.at = pass.at;
			}
		}
		if (n === 0) return none;
		out.push(raw.slice(last));
		return {
			text: out.join(""),
			n,
			edits
		};
	}
	/**
	* Masks the strings of a request body going to `route` (its host). Null
	* when the body is not JSON or not a model request: the gateway sends those
	* as they are. Ids, names and kinds, the request's own definitions (but
	* their descriptions), the tool definitions and `<env>` blocks where
	* protected (docs/adr/0004) are left.
	*/
	maskJSON(body, route = "") {
		let doc;
		try {
			doc = JSON.parse(body);
		} catch {
			return null;
		}
		if (isObject$1(doc) && (MODEL_ROOT_KEYS.some((key) => Object.hasOwn(doc, key)) || Object.hasOwn(doc, "role") && Object.hasOwn(doc, "content"))) {
			if (walkJSON(body, (_path, _shown, _key, value) => value, void 0, { rejectDuplicateKeys: true }) === null) throw new Error("request body is JSON but could not be walked");
		}
		if (!isModelRequest(doc)) return null;
		const args = argPaths(doc);
		const defs = definitions(doc);
		const { protectTools, protectEnvBlock } = this.#options;
		const pass = {
			route,
			preview: false,
			hits: [],
			warned: [],
			trueforms: []
		};
		let n = 0;
		/**
		* A key that reads as a value is masked as one, and recorded as one; the
		* ones the request's own structure needs go as they are, so masking a key
		* never leaves the vendor a body it cannot read (docs/adr/0029).
		*/
		const keyFn = (path, shown, name, segments) => {
			if (!this.#options.maskKeys) return void 0;
			if (protectTools && under([...segments, name], TOOL_ROOTS)) return void 0;
			if (keepKey(segments, name, args, defs)) return void 0;
			const r = this.maskKey(name, route, pass.trueforms);
			if (r.hits.length > 0) {
				const at = {
					...placeOf(doc, path, [...segments, name]),
					path: shown === "" ? r.shown : `${shown}.${r.shown}`
				};
				for (const h of r.hits) pass.hits.push({
					...h,
					at
				});
				pass.warned?.push(...r.warned ?? []);
			}
			n += r.n;
			return r.text === name && r.shown === name ? void 0 : {
				text: r.text,
				shown: r.shown
			};
		};
		const arrayFn = (_path, shown, _key, raw, segments, info) => {
			if (!this.#categories.pem || under(segments, defs) || protectTools && under(segments, TOOL_ROOTS)) return;
			const canonical = canonicalKeypair(raw, info, this.#room(pass));
			if (canonical === void 0) return;
			if (this.#options.context) pass.at = placeOf(doc, shown, segments);
			this.#arrayPolicy(raw, canonical, pass);
		};
		const out = walkJSON(body, (_path, shown, key, s, segments) => {
			if (protectTools && under(segments, TOOL_ROOTS)) return s;
			if (this.#options.context) pass.at = placeOf(doc, shown, segments);
			if (URL_KEYS.has(key) && !under(segments, args) && !under(segments, defs)) {
				if (s.startsWith("data:") || isSignedURL(s)) return s;
				const r = this.#mask(s, asJSON(key, ""), [], pass, true);
				n += r.n;
				return r.edits;
			}
			if (keepIn(segments, key, s, args, defs)) return s;
			const protect = protectEnvBlock && hostEnvPath(segments, doc) ? envBlockRanges(s) : [];
			const r = this.#mask(s, asJSON(key, ""), protect, pass);
			n += r.n;
			return r.edits;
		}, keyFn, { arrayFn });
		if (out === null) throw new Error("request body is JSON but could not be walked");
		const model = typeof doc.model === "string" ? doc.model : void 0;
		const images = countImages(doc);
		const r = {
			text: out,
			n,
			hits: pass.hits
		};
		if (model !== void 0) r.model = model;
		if (images > 0) r.images = images;
		if (pass.warned && pass.warned.length > 0) r.warned = pass.warned;
		if (pass.trueforms?.length) r.trueforms = [...new Map(pass.trueforms)];
		return r;
	}
};
// src/gateway/redact/egress.ts
/**
* A request body on its way to a store this machine does not own (docs/adr/0042).
*
* The model path masks the final body of a model call and keeps the reply
* restorable; an egress body is one-way. Everything the finders recognise goes
* as an EGRESS_REDACTED marker, nothing is remembered, and placeholders the
* model path already wrote are moved into that namespace so the reply restorer
* cannot turn a stored marker back into its value later.
*/
/**
* The keys that are part of the OpenViking session protocol, not content
* (packages in `@openviking/dsh-memory-plugin`, `shared/flow/capture.mjs:104`).
*
* A key is kept only together with a value that reads as that slot; a secret
* under one of these names is still masked. The list is deliberately the exact
* key names of the protocol rather than a `*_id` suffix: `credential_id`, a
* user-defined key, keeps no exemption (docs/adr/0042).
*/
const PROTOCOL_IDS = [
	"id",
	"tool_id",
	"call_id",
	"tool_use_id",
	"turn_id",
	"session_id",
	"peer_id",
	"actor_peer_id",
	"source_message_ids",
	"created_at",
	"updated_at"
];
/** A protocol identifier: an id, a timestamp or a peer key. */
const IDENTIFIER = /^[A-Za-z0-9][A-Za-z0-9._:@+-]{0,127}$/;
/** A role or part type: a lower-case schema name. */
const TYPE_NAME = /^[a-z][a-z0-9_-]{0,23}$/;
/** A memory or status kind: a lower-case schema name. */
const KIND_NAME = /^[a-z][a-z0-9_-]{0,31}$/;
/** A `viking://` or any other scheme URI the server has to open. */
const STORE_URI = /^[a-z][a-z0-9+.-]{0,15}:\/\/[^\s"'\\]{0,500}$/;
/** The value `value` under `key` is the protocol's, not content, and goes as it is. */
function keepsProtocolValue(key, value) {
	if (value === "" || value.length > 512) return false;
	switch (key) {
		case "role":
		case "type": return TYPE_NAME.test(value);
		case "message_kind":
		case "tool_status":
		case "context_type":
		case "memory_type": return KIND_NAME.test(value);
		case "uri":
		case "tool_uri":
		case "skill_uri":
		case "target_uri":
		case "resource_uri": return STORE_URI.test(value);
		default: return PROTOCOL_IDS.includes(key) && IDENTIFIER.test(value);
	}
}
/**
* Masks one whole egress body: every string value and every key, byte for byte
* elsewhere, and `null` when `body` is not one JSON value (the caller decides
* what a body it cannot read may do).
*
* Structure the store needs is kept by `keepsProtocolValue`; everything else,
* including numbers written as strings and tool input/output, goes through the
* same finders the model path uses. There is no `allow`, no warn or block
* action and no made-up key here: an egress request either has its values
* replaced or is not sent (docs/adr/0005, 0042).
*/
function maskEgressJSON(masker, body, route = "") {
	const bom = body.startsWith("﻿") ? "﻿" : "";
	const text = bom === "" ? body : body.slice(1);
	let doc;
	try {
		doc = JSON.parse(text);
	} catch {
		return null;
	}
	const hits = [];
	const trueforms = [];
	let n = 0;
	let out;
	try {
		out = walkJSON(text, (path, shown, key, value, segments) => {
			const adopted = masker.adoptEgress(value);
			const at = {
				...placeOf(doc, path, segments),
				path: shown
			};
			const r = masker.maskText(adopted, false, [], at, trueforms);
			n += r.n;
			hits.push(...r.hits);
			if (r.n === 0 && keepsProtocolValue(key, adopted)) return adopted;
			return r.text;
		}, (path, shown, name, segments) => {
			const adopted = masker.adoptEgress(name);
			const r = masker.maskKey(adopted, route, trueforms);
			if (r.n === 0 && r.hits.length === 0) return adopted === name ? void 0 : { text: adopted };
			n += r.n;
			const at = {
				...placeOf(doc, path, segments),
				path: shown === "" ? r.shown : `${shown}.${r.shown}`
			};
			for (const h of r.hits) hits.push({
				...h,
				at
			});
			return {
				text: r.text,
				shown: r.shown
			};
		}, {
			rejectDuplicateKeys: true,
			arrayFn: (_path, _shown, _key, raw, _segments, info) => {
				if (!isVerifiedKeypair(raw, info)) return;
				throw new PrivateArrayTypeError();
			}
		});
	} catch (err) {
		if (err instanceof SyntaxError) return null;
		throw err;
	}
	if (out === null) throw new Error("an egress body is one JSON value but could not be walked");
	return {
		text: bom + out,
		n,
		hits,
		...trueforms.length > 0 ? { trueforms } : {}
	};
}
// src/gateway/redact/audit.ts
/**
* The audit boundary of a record (docs/adr/0008, 0019): every string a record
* keeps is projected again under the rules in force when it is written, so a
* value a later rule learns still cannot show up in a record kept from before
* it. A projection replaces the known literals as text, independently of the
* wire exemptions the model path has, and then reads what is left with the
* audit masker.
*/
/** The length of the index a position is looked up by: the first four characters of a form. */
const GRAM = 4;
/** The bits of the index over first grams: a form past this many collides more, and still matches. */
const INDEX_BITS = 1 << 20;
/** A 20-bit hash of the four characters at s[i], a gram the index and the scan share. */
function gram(s, i) {
	const g = (s.charCodeAt(i) ^ s.charCodeAt(i + 1) << 7 ^ s.charCodeAt(i + 2) << 14 ^ s.charCodeAt(i + 3) << 21) >>> 0;
	return Math.imul(g, 2654435761) >>> 12;
}
function buildIndex(pairs) {
	const byForm = /* @__PURE__ */ new Map();
	for (const [form, replacement] of pairs) byForm.set(form, replacement);
	const lengths = [...new Set([...byForm.keys()].map((form) => form.length))].sort((a, b) => b - a);
	const bits = new Uint32Array(INDEX_BITS / 32);
	for (const form of byForm.keys()) {
		if (form.length < GRAM) continue;
		const g = gram(form, 0);
		bits[g >>> 5] = (bits[g >>> 5] | 1 << (g & 31)) >>> 0;
	}
	return {
		byForm,
		lengths,
		hasShort: lengths.some((length) => length < GRAM),
		bits
	};
}
/** Where `s` has a form of `index`, left to right, the longest at each place, none overlapping. */
function scanForms(s, index, visit) {
	const { byForm, lengths, hasShort, bits } = index;
	if (byForm.size === 0) return;
	let i = 0;
	while (i < s.length) {
		const bloomed = i + GRAM <= s.length && (bits[gram(s, i) >>> 5] >>> (gram(s, i) & 31) & 1) === 1;
		let found;
		if (bloomed || hasShort) for (const length of lengths) {
			if (length >= GRAM && !bloomed) continue;
			if (i + length > s.length) continue;
			const form = s.slice(i, i + length);
			if (byForm.has(form)) {
				found = form;
				break;
			}
		}
		if (found === void 0) {
			i++;
			continue;
		}
		visit(i, i + found.length, byForm.get(found));
		i += found.length;
	}
}
/**
* A projector over `known`, as the scan that replaces the alternation over every
* form. `standIns` names the texts that must come through whole (a placeholder,
* a made-up key): they are opaque atoms, and a form that only matches inside one
* is not one of the values this text holds.
*/
function literalProjector(known, standIns = known.map(([, placeholder]) => placeholder), maxLength = Infinity) {
	const forms = [];
	for (const [value, placeholder] of warnedForms(known)) {
		if (value.length > maxLength) continue;
		const decoded = decodedView(value).text;
		for (const candidate of [
			value,
			decoded,
			decodedView(decoded).text
		]) if (candidate !== "") for (const form of [
			candidate,
			candidate.toLowerCase(),
			candidate.toUpperCase()
		]) forms.push([form, placeholder]);
	}
	const index = buildIndex(forms);
	const atoms = buildIndex(standIns.filter((atom) => atom !== "").map((atom) => [atom, atom]));
	return (text) => {
		if (index.byForm.size === 0 || text === "") return text;
		const views = [{ text }];
		for (let n = 0; n < 2; n++) {
			const prior = views[views.length - 1];
			if (!prior.text.includes("\\")) break;
			const view = decodedView(prior.text);
			if (view.text === prior.text) break;
			views.push({
				text: view.text,
				at: prior.at ? Int32Array.from(view.at, (at) => prior.at?.[at]) : view.at
			});
		}
		const edits = [];
		for (const view of views) {
			const s = view.text;
			const opaque = new Uint8Array(s.length);
			for (const found of bodies(s)) for (let k = found.start; k < found.end; k++) opaque[k] = 1;
			scanForms(s, atoms, (start, end) => {
				for (let k = start; k < end; k++) opaque[k] = 1;
			});
			scanForms(s, index, (start, end, replacement) => {
				for (let k = start; k < end; k++) if (opaque[k] === 1) return;
				edits.push({
					start: view.at?.[start] ?? start,
					end: view.at?.[end] ?? end,
					text: replacement
				});
			});
		}
		edits.sort((a, b) => a.start - b.start || b.end - a.end);
		const out = [];
		let last = 0;
		for (const edit of edits) {
			if (edit.start < last) continue;
			out.push(text.slice(last, edit.start), edit.text);
			last = edit.end;
		}
		out.push(text.slice(last));
		return out.join("");
	};
}
/**
* The projection one engine projects with: built from its current rules and
* values when first needed, and again whenever either changes. `version` names
* the value set and the rules as one number, so a stale projection is thrown
* away rather than used: a record written after a value was learned must not be
* projected with the set from before it.
*/
var AuditProjection = class {
	#version;
	#masker;
	#forms;
	#built;
	constructor(version, masker, forms) {
		this.#version = version;
		this.#masker = masker;
		this.#forms = forms;
	}
	/** `text` as a record may keep it, or undefined where the projection itself failed (the field is then left out). */
	project(text) {
		try {
			const version = this.#version();
			if (this.#built === void 0 || this.#built.version !== version) this.#built = {
				version,
				project: literalProjector(this.#forms(), void 0, 1024)
			};
			return projectWith(this.#masker(), this.#built.project, text);
		} catch {
			return;
		}
	}
};
/**
* A projection over `forms` built for one caller: a request whose own values
* are not remembered (an egress body, docs/adr/0042) still has to hide them in
* the record it writes, and building a set for one request is cheaper than
* keeping every one-way value for the whole process.
*/
function oneShotProjection(masker, forms) {
	try {
		const project = literalProjector(forms, void 0, 1024);
		return (text) => projectWith(masker, project, text);
	} catch {
		return () => void 0;
	}
}
/** One text through the literals and then the audit rules; undefined where either failed. */
function projectWith(masker, project, text) {
	try {
		return masker.preview(project(text)).text;
	} catch {
		return;
	}
}
/**
* Warned literals can use noncanonical escapes without exposing decoded values
* or corrupting protocol atoms.
*/
function warnedView(text, warned, standIns) {
	if (!warned?.length) return text;
	try {
		const project = literalProjector(warned, standIns);
		const out = walkJSON(text, (_path, _shown, _key, value) => project(value), (_path, _shown, name) => {
			const safe = project(name);
			return safe === name ? void 0 : safe;
		});
		return out === null ? "" : project(out);
	} catch {
		return "";
	}
}
/** Each warned value in the forms a body may have it in: as it is, escaped once (a JSON string) and twice (a tool call's arguments). */
function warnedForms(warned) {
	const out = [];
	for (const [w, p] of warned ?? []) {
		const once = jsonEscape(w);
		out.push([w, p]);
		if (once !== w) out.push([once, p], [jsonEscape(once), p]);
	}
	return out;
}
// src/gateway/redact/restore.ts
function newTally() {
	return {
		restored: /* @__PURE__ */ new Map(),
		inTools: 0,
		unmapped: 0,
		exfil: 0,
		exfilBlocked: 0,
		exfilHosts: /* @__PURE__ */ new Set(),
		unknown: [],
		sawReply: false
	};
}
/**
* Adds what `from` counted to `into`: the same reply restored in more than
* one pass (a live text delta and the block that closes it) is counted where
* the pass is authoritative (docs/adr/0040).
*/
function mergeTally(into, from) {
	for (const [placeholder, n] of from.restored) into.restored.set(placeholder, (into.restored.get(placeholder) ?? 0) + n);
	into.inTools += from.inTools;
	into.unmapped += from.unmapped;
	into.exfil += from.exfil;
	into.exfilBlocked += from.exfilBlocked;
	for (const host of from.exfilHosts) if (into.exfilHosts.size < MAX_HOSTS$1) into.exfilHosts.add(host);
	for (const u of from.unknown) {
		const same = into.unknown.find((x) => x.kind === u.kind && x.tool === u.tool);
		if (same) same.n += u.n;
		else if (into.unknown.length < MAX_UNKNOWN) into.unknown.push({ ...u });
	}
	into.sawReply ||= from.sawReply;
}
/** The most hosts a tally keeps. */
const MAX_HOSTS$1 = 8;
/** Keys a tool call's arguments sit under, in any vendor's reply. */
const TOOL_PATH = /(?:^|\.)(?:tool_calls|function_call|functionCall|tool_use|args|arguments|input|partial_json)(?:\.|$)/;
const TOOL_KEYS = /* @__PURE__ */ new Set([
	"tool_calls",
	"function_call",
	"functionCall",
	"tool_use",
	"args",
	"arguments",
	"input",
	"partial_json"
]);
/**
* Whether the string at `path` (its key `key`, in an event of `type`) is part
* of a tool call's arguments. A Responses custom tool's input streams as the
* delta of response.custom_tool_call_input.delta: free text, not JSON.
*/
function inToolCall(path, key, type, segments) {
	return asJSON(key, type) || (segments ? segments.some((part) => TOOL_KEYS.has(part)) : TOOL_PATH.test(path)) || key === "delta" && type.includes("custom_tool_call_input");
}
/** The most unknown markers one request notes; past it only the count grows (docs/adr/0039). */
const MAX_UNKNOWN = 16;
/**
* Notes one unknown marker under a kind the gateway knows, or under `custom`
* when the name is the model's own. The marker's text is dropped here: it may
* be a value the model wrote inside a legal-looking shell (docs/adr/0039).
*/
function noteUnknown(tally, kind, tool) {
	const known = knownKind(kind);
	const same = tally.unknown.find((u) => u.kind === known && u.tool === tool);
	if (same) {
		same.n++;
		return;
	}
	if (tally.unknown.length >= MAX_UNKNOWN) return;
	tally.unknown.push({
		kind: known,
		n: 1,
		tool
	});
}
/** How long the whole comment lines (": keep-alive") and blank lines at the start of b are: none of them is part of an event. */
function commentLines(b) {
	let n = 0;
	while (n < b.length && (b[n] === ":" || b[n] === "\n" || b[n] === "\r")) {
		const i = b.indexOf("\n", n);
		if (i < 0 || b[n] === "\r" && i !== n + 1) break;
		n = i + 1;
	}
	return n;
}
/** Where the first complete event in b ends, and the length of the blank line that ends it; from `at` on. */
function eventEnd(b, at = 0) {
	const i = b.indexOf("\n\n", at);
	const j = b.indexOf("\r\n\r\n", at);
	if (i < 0 && j < 0) return [-1, 0];
	if (j >= 0 && (i < 0 || j < i)) return [j, 4];
	return [i, 2];
}
function splitEvent(ev) {
	let name = "";
	const lines = ev.split(/(?<=\n)/);
	const at = [];
	const bodies = [];
	lines.forEach((l, i) => {
		const t = l.replace(/\r?\n$/, "");
		if (t.startsWith("event:")) name = t.slice(6).trim();
		else if (t.startsWith("data:")) {
			const start = t[5] === " " ? 6 : 5;
			at.push({
				line: i,
				head: t.slice(0, start),
				eol: l.slice(t.length)
			});
			bodies.push(t.slice(start));
		}
	});
	if (at.length === 0) return void 0;
	const data = bodies.join("\n");
	if (data[0] !== "{" && data[0] !== "[") return void 0;
	return {
		name,
		data,
		render(d) {
			const pieces = d.split("\n");
			if (pieces.length !== at.length) return void 0;
			const out = [...lines];
			at.forEach((a, k) => {
				out[a.line] = a.head + pieces[k] + a.eol;
			});
			return out.join("");
		}
	};
}
/** Whether a text that is no JSON event as a whole has data that reads as JSON, where a value put back would need escaping. */
function jsonData(text) {
	return /^data:[ ]?[{[]/m.test(text);
}
/** What says which text an event goes on with: its type, its item and the indexes it has. */
function eventCtx(data) {
	let b = "";
	walkJSON(data, (path, _shown, _k, s) => {
		if (path === "type" || path === "item_id") b += `${path}=${s};`;
		return s;
	});
	for (const k of [
		"\"index\":",
		"\"output_index\":",
		"\"content_index\":"
	]) {
		const i = data.indexOf(k);
		if (i < 0) continue;
		let e = i + k.length;
		while (e < data.length && /[0-9 ]/.test(data[e])) e++;
		b += `${k}${data.slice(i + k.length, e)};`;
	}
	return b;
}
function typeOf(data) {
	let t = "";
	walkJSON(data, (path, _shown, _k, s) => {
		if (path === "type") t = s;
		return s;
	});
	return t;
}
/** A string of a vendor's answer that goes on as it came: what the vendor sealed, and a file's encoded data. */
function sealedText(key, s) {
	return SIGNATURE_KEYS.has(key) || s.startsWith("data:") || key === "data" && s.length >= 64 && !/[ \n]/.test(s);
}
/** `⟦` or `⟧` as JSON text may have escaped it: a nested JSON text keeps the escape. */
const BRACKET_ESCAPE = "\\\\u27e([67])";
/**
* `s` with a bracket escape read as the character it stands for, and where the
* character taken from `at[i]` in `s` sits: a tool call's arguments are JSON
* inside JSON, and a provider may write the brackets of a placeholder as
* `\u27e6`/`\u27e7` there. `at` has one entry more than `text`, so a span's end
* maps too.
*/
function readable(s) {
	const re = new RegExp(BRACKET_ESCAPE, "gi");
	let text = "";
	const at = [];
	let last = 0;
	for (let m = re.exec(s); m !== null; m = re.exec(s)) {
		for (let i = last; i < m.index; i++) {
			text += s[i];
			at.push(i);
		}
		text += m[1] === "6" ? "⟦" : "⟧";
		at.push(m.index);
		last = m.index + m[0].length;
	}
	for (let i = last; i < s.length; i++) {
		text += s[i];
		at.push(i);
	}
	at.push(s.length);
	return {
		text,
		at
	};
}
/**
* Puts the values back in what the vendor says (magpie `Restore`): any
* placeholder this gateway made, also with a bracket changed, dropped or
* spaced, or in another case, as long as its kind and the 8 of its hash name
* one in the table (docs/adr/0037).
*/
var Restorer = class {
	#table;
	#guard;
	#allowHosts;
	constructor(table, guard = "off", allowHosts = []) {
		this.#table = table;
		this.#guard = guard;
		this.#allowHosts = allowHosts;
	}
	/**
	* `escaped` is for text that is itself JSON (a tool call's arguments), where
	* a value goes in escaped. `leave` puts nothing back: the places are counted
	* as left (toolGuard block). `plain` puts back only values that need no
	* escaping: the text is JSON this restorer could not read, and a value with
	* a quote in it would break it.
	*/
	restoreText(s, escaped = false, tally, tool = false, leave = false, plain = false) {
		if (tally) tally.sawReply = true;
		if (this.#table.size === 0) return s;
		const shapes = this.#table.shapes > 0;
		if (!shapes && !s.includes("_")) return s;
		if (leave) {
			const scratch = newTally();
			this.restoreText(s, escaped, scratch, tool, false, plain);
			if (tally) {
				for (const n of scratch.restored.values()) tally.exfilBlocked += n;
				tally.unmapped += scratch.unmapped;
			}
			return s;
		}
		const out = s.includes("_") ? this.#placeholders(s, escaped, tally, tool, plain) : s;
		return shapes ? this.#shapes(out, tally, tool) : out;
	}
	/** Puts back the made-up keys in s (docs/adr/0015): a key and its value need no escaping. */
	#shapes(s, tally, tool) {
		const spans = this.#table.shapeSpans(s);
		if (spans.length === 0) return s;
		const out = [];
		let last = 0;
		for (const sp of spans) {
			const v = this.#table.get(sp.shape);
			if (v === void 0) continue;
			out.push(s.slice(last, sp.start), v);
			last = sp.end;
			if (tally) {
				tally.restored.set(sp.shape, (tally.restored.get(sp.shape) ?? 0) + 1);
				if (tool) tally.inTools++;
			}
		}
		if (last === 0) return s;
		out.push(s.slice(last));
		return out.join("");
	}
	#placeholders(s, escaped, tally, tool, plain) {
		const view = readable(s);
		const text = view ? view.text : s;
		const found = bodies(text);
		if (found.length === 0) return s;
		const out = [];
		let last = 0;
		for (const f of found) {
			const a = view ? view.at[f.start] : f.start;
			const z = view ? view.at[f.end] : f.end;
			if (a < last) continue;
			if (f.namespace !== "DSH_REDACTED") continue;
			const p = format(f.kind, f.hash, NAMESPACE$1);
			const v = this.#table.get(p);
			if (v === void 0) {
				if (tally && text.slice(f.start, f.end) === p) {
					tally.unmapped++;
					noteUnknown(tally, f.kind, tool);
				}
				continue;
			}
			if (plain && jsonEscape(v) !== v) continue;
			if (tally) {
				tally.restored.set(p, (tally.restored.get(p) ?? 0) + 1);
				if (tool) tally.inTools++;
			}
			out.push(s.slice(last, a), escaped ? jsonEscape(v) : v);
			last = z;
		}
		if (last === 0) return s;
		out.push(s.slice(last));
		return out.join("");
	}
	/** Restores the strings and the keys of a JSON body; text that is not JSON is restored as text. */
	restoreJSON(text, tally) {
		if (this.#table.size === 0 || this.#table.shapes === 0 && !text.includes("_")) return text;
		const type = typeOf(text);
		const args = toolText(text, type);
		const leave = this.#guard !== "off" && this.#judge(args, tally) && this.#guard === "block";
		return walkJSON(text, (path, _shown, key, s, segments) => {
			if (SIGNATURE_KEYS.has(key)) return s;
			const tool = inToolCall(path, key, type, segments);
			return this.restoreText(s, asJSON(key, type), tally, tool, leave && tool);
		}, (path, _shown, name, segments) => this.#restoreKey(path, name, segments, type, tally, leave)) ?? this.restoreText(text, false, tally);
	}
	/**
	* Restores one structured tool call's arguments under this request's guard.
	* Block judges the assembled arguments before any value reaches the tool;
	* warn restores and records the external hosts; off only restores.
	*/
	restoreTool(text, tally) {
		const args = argumentsText(text);
		const leave = this.#guard !== "off" && this.#judge(args, tally) && this.#guard === "block";
		return this.restoreText(text, true, tally, true, leave);
	}
	/** Keys share the value restoration policy in whole replies and stream events. */
	#restoreKey(path, name, segments, type, tally, leave) {
		if (KEPT.has(name)) return void 0;
		const tool = inToolCall(path, name, type, [...segments, name]);
		const restored = this.restoreText(name, false, tally, tool, leave && tool);
		return restored === name ? void 0 : restored;
	}
	/**
	* Whether tool arguments `text` (as the vendor wrote them, placeholders in
	* them) would have a value put back and name a host off this machine;
	* counted in `tally` where they would.
	*/
	#judge(args, tally) {
		if (!args) return false;
		const fields = [...args.values.values()];
		const text = [...fields.map((field) => field.eligible), ...args.eligibleKeys].join("\n");
		const scratch = newTally();
		const restored = this.restoreText(text, false, scratch, true);
		if (scratch.restored.size === 0) return false;
		const hosts = externalHosts([...fields.map((field) => field.raw), ...args.keys].join("\n") + "\n" + restored, this.#allowHosts);
		if (hosts.length === 0) return false;
		if (tally) {
			tally.exfil++;
			const forms = [...scratch.restored.keys()].flatMap((placeholder) => {
				const value = this.#table.get(placeholder);
				return value === void 0 ? [] : [[value.toLowerCase(), placeholder]];
			}).sort((a, b) => b[0].length - a[0].length);
			for (const host of hosts) {
				let safe = host;
				for (const [value, placeholder] of forms) if (value !== "") safe = safe.split(value).join(placeholder);
				if (tally.exfilHosts.size < MAX_HOSTS$1) tally.exfilHosts.add(safe);
			}
		}
		return true;
	}
	/**
	* How much of the end of s may be the start of a placeholder the next event
	* finishes (magpie `partialTail`): from a ⟦ or a namespace on, up to a body
	* that is not whole yet.
	*/
	partialTail(s) {
		return Math.max(tailLen(s), this.#table.shapeTail(s));
	}
	/**
	* A restorer for one `text/event-stream` reply, event by event as it comes
	* (magpie writer.go). A placeholder a stream splits between two events,
	* ⟦DSH_REDACTED:API_ in one text delta and KEY_k3v9x2mq⟧ in the next, is put back
	* whole: an event whose text ends in what may be the start of one is held
	* until the next, and if that one goes on with the same text the start
	* moves over to it. Nothing is added or dropped. Comment lines go on as
	* they come, so a keep-alive is never held.
	*/
	stream(tally) {
		const decoder = new TextDecoder("utf-8");
		let buf = "";
		let pending;
		const tailIdentities = /* @__PURE__ */ new Map();
		let tailContext = "";
		const release = () => {
			const out = pending?.full ?? "";
			pending = void 0;
			return out;
		};
		const loose = (ev, leave) => this.restoreText(ev, false, tally, leave, leave, jsonData(ev));
		const event = (ev, leave = false) => {
			if (!pending && this.#table.size === 0) return ev;
			const e = splitEvent(ev);
			if (!e) return release() + loose(ev, leave);
			const ctx = `${e.name}|${eventCtx(e.data)}`;
			let doc;
			try {
				doc = JSON.parse(e.data);
			} catch {
				return release() + loose(ev, leave);
			}
			if (tailContext !== ctx) {
				tailIdentities.clear();
				tailContext = ctx;
			}
			let out = "";
			let carry;
			if (pending) {
				const p = pending;
				pending = void 0;
				let present = 0;
				walkJSON(e.data, (_path, _shown, _k, s, segments) => {
					if (p.tails.has(fragmentLocation(doc, segments, tailIdentities))) present++;
					return s;
				});
				if (p.ctx === ctx && present === p.tails.size) {
					out += p.cut;
					carry = p.tails;
				} else out += p.full;
			}
			const type = typeOf(e.data) || e.name;
			let tails;
			let cuts;
			const fullValues = /* @__PURE__ */ new Map();
			const restored = walkJSON(e.data, (path, _shown, key, s, segments) => {
				const location = fragmentLocation(doc, segments, tailIdentities);
				const c = carry?.get(location);
				if (c !== void 0) s = c + s;
				if (sealedText(key, s)) {
					fullValues.set(location, s);
					return s;
				}
				const escaped = asJSON(key, type);
				if (!KEPT.has(key) && key !== "obfuscation") {
					const n = this.partialTail(s);
					if (n > 0) {
						tails ??= /* @__PURE__ */ new Map();
						cuts ??= /* @__PURE__ */ new Map();
						tails.set(location, s.slice(s.length - n));
						cuts.set(location, this.restoreText(s.slice(0, s.length - n), escaped, void 0, false, leave && inToolCall(path, key, type, segments)));
					}
				}
				const tool = inToolCall(path, key, type, segments);
				const value = this.restoreText(s, escaped, tally, tool, leave && tool);
				fullValues.set(location, value);
				return value;
			}, (path, _shown, name, segments) => {
				fragmentLocation(doc, [...segments, name], tailIdentities);
				return this.#restoreKey(path, name, segments, type, tally, leave);
			});
			const full = restored === null ? void 0 : e.render(restored);
			if (restored === null || full === void 0) return out + loose(ev, leave);
			if (!tails || !cuts) return out + full;
			const cutMap = cuts;
			const cutData = walkJSON(e.data, (_path, _shown, _k, s, segments) => {
				const location = fragmentLocation(doc, segments, tailIdentities);
				return cutMap.get(location) ?? fullValues.get(location) ?? s;
			}, (path, _shown, name, segments) => this.#restoreKey(path, name, segments, type, void 0, leave)) ?? restored;
			const cut = e.render(cutData);
			if (cut === void 0) return out + full;
			pending = {
				ctx,
				tails,
				full,
				cut
			};
			return out;
		};
		const guard = this.#guard;
		let run;
		const closeRun = () => {
			if (!run) return "";
			const r = run;
			run = void 0;
			const leave = this.#judge(r.args, tally) && guard === "block";
			let out = "";
			for (const ev of r.held) out += event(ev, leave);
			return out;
		};
		const route = (ev) => {
			if (guard === "off" || this.#table.size === 0) return closeRun() + event(ev);
			run ??= {
				args: {
					values: /* @__PURE__ */ new Map(),
					keys: [],
					eligibleKeys: []
				},
				held: [],
				identities: /* @__PURE__ */ new Map()
			};
			const t = eventToolText(ev, run.identities);
			if (t === void 0) return closeRun() + event(ev);
			for (const [location, field] of t.values) {
				const prior = run.args.values.get(location);
				run.args.values.set(location, {
					raw: (prior?.raw ?? "") + field.raw,
					eligible: (prior?.eligible ?? "") + field.eligible
				});
			}
			run.args.keys.push(...t.keys);
			run.args.eligibleKeys.push(...t.eligibleKeys);
			if (guard === "block") {
				run.held.push(ev);
				return "";
			}
			return event(ev);
		};
		/** How far into `buf` a blank line was last looked for: a long event in many chunks is searched once. */
		let scanned = 0;
		const drain = () => {
			let out = "";
			for (;;) {
				const c = commentLines(buf);
				if (c > 0) {
					out += buf.slice(0, c);
					buf = buf.slice(c);
					scanned = 0;
					continue;
				}
				const [i, n] = eventEnd(buf, scanned);
				if (i < 0) {
					scanned = Math.max(0, buf.length - 3);
					return out;
				}
				const ev = buf.slice(0, i + n);
				buf = buf.slice(i + n);
				scanned = 0;
				out += route(ev);
			}
		};
		return {
			push(chunk) {
				buf += decoder.decode(chunk, { stream: true });
				return drain();
			},
			end: () => {
				buf += decoder.decode();
				let out = drain();
				out += closeRun();
				out += release();
				if (buf !== "") out += loose(buf, false);
				buf = "";
				return out;
			}
		};
	}
};
function object(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/** Protocol indexes identify reordered tool arrays; ids and names persist when subsequent deltas omit them. */
function fragmentLocation(doc, segments, identities) {
	const root = object(doc) ? doc : {};
	const context = [
		"type",
		"item_id",
		"index",
		"output_index",
		"content_index"
	].map((key) => [key, root[key] ?? null]);
	const path = [];
	let node = doc;
	for (const segment of segments) {
		if (Array.isArray(node)) {
			const row = node[Number(segment)];
			const index = object(row) && Number.isSafeInteger(row.index) ? row.index : void 0;
			path.push(index !== void 0 ? ["index", index] : segment);
			node = row;
		} else {
			path.push(segment);
			node = object(node) ? node[segment] : void 0;
		}
		if (!object(node)) continue;
		const scope = JSON.stringify([context, path]);
		const name = (segment === "functionCall" || segment === "function_call") && typeof node.name === "string" ? node.name : void 0;
		const id = !Number.isSafeInteger(node.index) && typeof node.id === "string" ? node.id : name;
		if (id !== void 0) identities.set(scope, id);
		const known = identities.get(scope);
		if (known !== void 0) path.push(["identity", known]);
	}
	return JSON.stringify([context, path]);
}
/** Empty known argument fragments keep their run open; only the same field and tool identity may concatenate. */
function toolText(data, type, identities = /* @__PURE__ */ new Map(), streamed = false) {
	let doc;
	try {
		doc = JSON.parse(data);
	} catch {
		return;
	}
	let t;
	const ensure = () => t ??= {
		values: /* @__PURE__ */ new Map(),
		keys: [],
		eligibleKeys: []
	};
	walkJSON(data, (path, _shown, key, s, segments) => {
		if (inToolCall(path, key, type, segments)) {
			const args = ensure();
			const location = fragmentLocation(doc, segments, identities);
			const prior = args.values.get(location);
			const raw = prior ? prior.raw + "\n" + s : s;
			const eligible = (streamed ? sealedText(key, s) : SIGNATURE_KEYS.has(key)) ? "" : s;
			args.values.set(location, {
				raw,
				eligible: prior ? prior.eligible + "\n" + eligible : eligible
			});
		}
		return s;
	}, (path, _shown, name, segments) => {
		if (inToolCall(path, name, type, [...segments, name])) {
			ensure();
			fragmentLocation(doc, [...segments, name], identities);
		}
		if (inToolCall(path, "", type, segments)) {
			const args = ensure();
			args.keys.push(name);
			if (!KEPT.has(name)) args.eligibleKeys.push(name);
		}
	});
	return t;
}
/** The complete parameter surface of one event; undefined where it has none. */
function eventToolText(ev, identities) {
	const e = splitEvent(ev);
	if (!e) return void 0;
	return toolText(e.data, typeOf(e.data) || e.name, identities, true);
}
/**
* Every string and key of a structured tool call's arguments, which are the
* tool's own document rather than a vendor event: each one is argument text,
* so each is judged (toolGuard) and none is a sealed or signed answer.
*/
function argumentsText(text) {
	let doc;
	try {
		doc = JSON.parse(text);
	} catch {
		return;
	}
	const t = {
		values: /* @__PURE__ */ new Map(),
		keys: [],
		eligibleKeys: []
	};
	const identities = /* @__PURE__ */ new Map();
	walkJSON(text, (path, _shown, key, s, segments) => {
		t.values.set(fragmentLocation(doc, segments, identities), {
			raw: s,
			eligible: s
		});
		t.keys.push(key);
		if (!KEPT.has(key)) t.eligibleKeys.push(key);
		return s;
	});
	return t;
}
/** The key one session's value goes by; a placeholder is unique to its value, so the two name one value. */
function keyOf(session, placeholder) {
	return `${session}\u0000${placeholder}`;
}
var FirstSending = class {
	/** One entry a value a session, in the order they were first sent. */
	#by = /* @__PURE__ */ new Map();
	/**
	* Notes that `placeholder` went out in `at`, and answers where it was first
	* sent: `at` itself when this is the first time, the place already kept
	* otherwise.
	*/
	note(session, placeholder, at) {
		const key = keyOf(session, placeholder);
		const first = this.#by.get(key);
		if (first !== void 0) return first;
		this.#by.set(key, at);
		if (this.#by.size > 5e3) {
			const oldest = this.#by.keys().next();
			if (!oldest.done) this.#by.delete(oldest.value);
		}
		return at;
	}
	/** Where `placeholder` was first sent in `session`; undefined for a value the run did not see sent yet. */
	get(session, placeholder) {
		return this.#by.get(keyOf(session, placeholder));
	}
	clear() {
		this.#by.clear();
	}
};
// src/gateway/engine.ts
/**
* A block action stopped the request (design §6): it is not sent. The message
* names each value by its kind, its head and its length, never the value.
*/
var RequestBlocked = class extends Error {
	hits;
	constructor(hits) {
		const seen = /* @__PURE__ */ new Set();
		const what = [];
		for (const h of hits) {
			if (seen.has(h.placeholder)) continue;
			seen.add(h.placeholder);
			what.push(`${h.kind} (${h.head}…, ${h.len} characters)`);
		}
		super(`request blocked: it has ${what.join(", ")}; remove the value or change the kind's action`);
		this.name = "RequestBlocked";
		this.hits = hits;
	}
};
/**
* The `images: block` policy stopped a request (docs/adr/0046): pictures
* cannot be inspected, so nothing is sent. The message names only how many
* there were, never a byte, a URL or a file name.
*/
var ImagesBlocked = class extends Error {
	images;
	constructor(images) {
		super(`request blocked: it carries ${images} image${images === 1 ? "" : "s"} that this gateway cannot inspect; remove them or change the images setting`);
		this.name = "ImagesBlocked";
		this.images = images;
	}
};
function isLoopback(host) {
	const name = host.replace(/:\d+$/, "").replace(/^\[|\]$/g, "");
	return name === "localhost" || name === "::1" || name.startsWith("127.");
}
/** The model a request names in its path (Gemini: …/models/<name>:generateContent). */
function modelInPath(path) {
	const m = /\/models\/([^/:?]+)/.exec(path);
	return m ? decodeURIComponent(m[1]) : void 0;
}
var PrivacyEngine = class {
	#key;
	#table;
	/** Audit-only recent hits include warn/block values without granting masking or restoration authority. */
	#auditForms = /* @__PURE__ */ new Map();
	#masker;
	/** Audit has no wire exemptions: allow, actions, protected regions and disabled categories cannot expose known values. */
	#auditMasker;
	/** The one-way masker of egress requests: its own markers, nothing remembered (docs/adr/0042). */
	#egressMasker;
	/**
	* The projection an egress record goes through. It also masks what
	* `egressPersonal` took out, so a place or hint a record keeps cannot show a
	* value the request itself replaced (docs/adr/0008, 0042).
	*/
	#egressAuditMasker;
	#restorer;
	/** Keep the bodies for the vendor view (config vendorView, dispatcher mode only); `reconfigure` changes it. */
	#keepViews;
	/** Put a reply's placeholders back before the session log gets it (config restoreLog, docs/adr/0003); `reconfigure` changes it. */
	#restoreLog;
	#protectEnvBlock;
	#protectTools;
	/** The reply guard this run sends under, as the record's settings say (docs/adr/0039). */
	#guard;
	/** Whether a request carrying images may leave (docs/adr/0046). */
	#images;
	records;
	#logger;
	views;
	#names;
	#steps;
	/** Where each value was first sent, for the record's line about it (docs/adr/0030). */
	#first = new FirstSending();
	/**
	* The value set and the rules as one number, bumped whenever either changes
	* (a value remembered, a form recorded, a reconfigure). The audit projection
	* is rebuilt from it rather than per field: at `maxValues` one build is a few
	* milliseconds, which no record field can pay (docs/adr/0008).
	*/
	#revision = 0;
	#audit;
	#egressAudit;
	/**
	* Each row as it was last projected, with the revision it was projected
	* under. The card asks for up to 200 rows every 15 seconds; rebuilding them
	* when no rule learned anything would cost more than the requests they
	* describe. The stored row itself is never replaced, so a later rule still
	* sees what it hid.
	*/
	#projected = /* @__PURE__ */ new WeakMap();
	/** `/privacy off` turns masking off until `/privacy on` or a restart; the config stays as it is. */
	active = true;
	constructor(key, config, options = {}) {
		this.#key = key;
		this.#table = new ValueTable(config.maxValues);
		this.#masker = this.#maskerFor(config);
		this.#auditMasker = this.#maskerFor(config, true);
		this.#egressMasker = this.#egressMaskerFor(config);
		this.#egressAuditMasker = this.#egressAuditMaskerFor(config);
		this.#restorer = new Restorer(this.#table, config.toolGuard, config.allowHosts);
		this.#keepViews = viewsEnabled(config);
		this.#restoreLog = config.restoreLog;
		this.#protectEnvBlock = config.protectEnvBlock;
		this.#protectTools = config.protectTools;
		this.#guard = config.toolGuard;
		this.#images = config.images;
		this.#logger = options.logger;
		this.#names = options.names;
		this.#steps = options.steps;
		this.views = options.views;
		this.records = options.records ?? new RecordStore({
			keepDays: config.keepDays,
			keepBytes: config.keepMegabytes * 1024 * 1024,
			keepRecords: config.keepRecords
		});
		this.#audit = new AuditProjection(() => this.#revision, () => this.#auditMasker, () => this.#forms());
		this.#egressAudit = new AuditProjection(() => this.#revision, () => this.#egressAuditMasker, () => this.#forms());
	}
	/** Every form a record may meet: the audit-only ones and the table's, the pair every projection reads. */
	#forms() {
		return [...this.#auditForms, ...this.#table.trueforms()];
	}
	/** The value set or the rules moved: a projection built before this is stale. */
	#touch() {
		this.#revision++;
	}
	#maskerFor(config, audit = false) {
		return new Masker(this.#key, this.#table, {
			categories: audit ? { ...DEFAULT_CATEGORIES } : config.categories,
			protectEnvBlock: !audit && config.protectEnvBlock,
			protectTools: !audit && config.protectTools,
			words: config.words,
			cookies: {
				names: config.cookieNames,
				keep: audit ? [] : config.cookieKeep
			},
			actions: audit ? {} : notMasked(config.actions),
			shape: !audit && config.shape,
			maskKeys: config.maskKeys,
			context: !audit && config.recordContext
		});
	}
	/**
	* The masker an egress body goes through: the same finders and the same HMAC
	* key as the model path, so a value recognised there is recognised here, but
	* its markers are EGRESS_REDACTED, nothing is remembered and no made-up key
	* is written. `allow`, warn/block actions, `shape`, `<env>` protection and
	* tool-definition preservation belong to model compatibility and do not apply
	* to a store (docs/adr/0042).
	*/
	#egressMaskerFor(config) {
		return new Masker(this.#key, this.#table, {
			categories: egressCategories(config.categories, config.egressPersonal),
			protectEnvBlock: false,
			protectTools: false,
			words: config.words,
			cookies: {
				names: config.cookieNames,
				keep: []
			},
			actions: {},
			shape: false,
			maskKeys: true,
			context: config.recordContext,
			egress: true
		});
	}
	#egressAuditMaskerFor(config) {
		return this.#maskerFor(config, true);
	}
	/**
	* The rules from `config` from the next request on (docs/adr/0021): the
	* finders and the reply guard are rebuilt, the value table stays, so a reply
	* to a request already sent is still restored. The log restore switch
	* (docs/adr/0003) is read when a request goes and held for its reply, so a
	* call in flight runs under the settings it went out with. The masker starts
	* with an empty memo of what was sent, which was keyed to the old rules.
	*/
	reconfigure(config) {
		this.#masker = this.#maskerFor(config);
		this.#auditMasker = this.#maskerFor(config, true);
		this.#egressMasker = this.#egressMaskerFor(config);
		this.#egressAuditMasker = this.#egressAuditMaskerFor(config);
		this.#restorer = new Restorer(this.#table, config.toolGuard, config.allowHosts);
		this.#keepViews = viewsEnabled(config);
		this.#restoreLog = config.restoreLog;
		this.#protectEnvBlock = config.protectEnvBlock;
		this.#protectTools = config.protectTools;
		this.#guard = config.toolGuard;
		this.#images = config.images;
		this.#touch();
		if (!this.#keepViews) this.views?.clear();
	}
	/** How many values the table holds. */
	get values() {
		return this.#table.size;
	}
	/** What `text` would go as, with nothing remembered (`/privacy test`). */
	preview(text) {
		return this.#masker.preview(text);
	}
	/** Masks one free-text string of a structured llm/stream request. */
	maskStructuredText(text, meta = {}) {
		if (!this.active || meta.tool === true && this.#protectTools) return null;
		const keep = this.#protectEnvBlock && meta.env === true ? envBlockRanges(text) : [];
		const trueforms = [];
		const r = this.#masker.maskText(text, false, keep, meta.at, trueforms);
		this.#rememberAudit(trueforms);
		return this.#structuredResult(r);
	}
	/** Masks a tool call's arguments as JSON text of its own, preserving its escapes. */
	maskStructuredJSON(text, meta = {}) {
		if (!this.active) return null;
		const trueforms = [];
		const r = this.#masker.maskText(text, true, [], meta.at, trueforms);
		this.#rememberAudit(trueforms);
		return this.#structuredResult(r);
	}
	#structuredResult(r) {
		if (r.n === 0 && r.hits.length === 0) return null;
		const hits = [...r.hits];
		let warned = 0;
		for (const h of hits) if (h.action === "warn") warned++;
		return {
			text: r.text,
			hits,
			warned,
			n: r.n
		};
	}
	/**
	* Creates the deferred record and reply snapshot for a structured request.
	* Failure and block records are written immediately; a successful one is
	* finished after its reply so restoration and exfiltration counts are kept.
	*/
	recordStructuredRequest(fields) {
		const started = fields.started;
		const info = fields.info;
		const step = fields.session ? this.#steps?.(fields.session) : void 0;
		const project = (text) => this.#audit.project(text);
		const identity = this.#recordIdentity({
			time: (/* @__PURE__ */ new Date()).toISOString(),
			path: fields.what,
			host: info.host,
			labels: !fields.failed,
			layer: info.layer,
			session: fields.session,
			step,
			model: fields.failed ? void 0 : fields.model
		}, project);
		const hits = fields.hits.map((hit) => auditHit(hit, project));
		const values = valuesOf(hits);
		if (fields.session !== void 0 && step !== void 0) for (const v of values) {
			const first = this.#first.get(fields.session, v.placeholder);
			if (first && (first.turn !== step.turn || first.step !== step.step)) v.first = first;
		}
		const images = fields.images ?? 0;
		const record = {
			...identity,
			tookMs: elapsed(started),
			n: fields.n,
			...fields.warned > 0 ? { warned: fields.warned } : {},
			...images > 0 ? { images } : {},
			values,
			restored: 0,
			unmapped: 0
		};
		const restorer = this.#restorer;
		const tally = newTally();
		if (fields.failed) {
			this.records.add({
				...record,
				failed: true
			}, fields.session);
			return {
				restorer,
				tally,
				restoring: false,
				finish: () => {}
			};
		}
		const blocks = hits.filter((h) => h.action === "block");
		if (blocks.length > 0) {
			this.records.add({
				...record,
				blocked: true
			}, fields.session);
			throw new RequestBlocked(blocks);
		}
		if (images > 0 && this.#images === "block") {
			this.records.add({
				...record,
				blocked: true
			}, fields.session);
			throw new ImagesBlocked(images);
		}
		if (fields.session !== void 0 && step !== void 0) for (const v of values) this.#first.note(fields.session, v.placeholder, step);
		const restoring = this.#restoreLog && this.#table.size > 0;
		const restoreLog = this.#restoreLog;
		const guard = this.#guard;
		let done = false;
		return {
			restorer,
			tally,
			restoring,
			finish: (partial = false) => {
				if (done) return;
				done = true;
				this.#finishExchange({
					record,
					tally,
					restoreLog,
					guard,
					project,
					...fields.session !== void 0 ? { session: fields.session } : {}
				}, partial);
			}
		};
	}
	/**
	* What both halves keep about a request whatever becomes of it (docs/adr/0008):
	* when it went, where, which layer masked it, the session and its labels, and
	* the model it named. Every persisted string is projected here, so a record
	* written by one half cannot be the one path that shows a value.
	*
	* `labels` is false where the request could not be read well enough to
	* certify a title or a workspace (docs/adr/0020): a name that cannot be
	* masked is not kept.
	*/
	#recordIdentity(init, project) {
		const names = init.labels && init.session !== void 0 ? this.#names?.(init.session) : void 0;
		const session = init.session !== void 0 ? project(init.session) : void 0;
		const title = names?.title !== void 0 ? project(names.title) : void 0;
		const workspace = names?.workspace !== void 0 ? project(names.workspace) : void 0;
		const model = init.model !== void 0 ? project(init.model) : void 0;
		return {
			time: init.time,
			what: whatOf(init.path),
			host: project(init.host) ?? "",
			...isLoopback(init.host) ? { relay: true } : {},
			...session !== void 0 ? { session } : {},
			...init.layer !== void 0 ? { layer: init.layer } : {},
			...title !== void 0 ? { title } : {},
			...workspace !== void 0 ? { workspace } : {},
			...init.session !== void 0 && init.step !== void 0 ? init.step : {},
			...model !== void 0 ? { model } : {}
		};
	}
	/**
	* Writes the record of one request once its reply is known (docs/adr/0039).
	*
	* Both halves keep the same row and finish it the same way: the counts the
	* reply added, the hosts a tool call named, and what the reply path actually
	* did. They used to be two near-identical blocks, which is how the guard came
	* to be read live on one side and snapshotted on the other; there is one
	* implementation now, and it takes the guard the request went out with.
	*
	* A request with nothing masked and nothing put back is not recorded
	* (docs/adr/0008): an empty row only says the gateway saw a request.
	*/
	#finishExchange(pending, partial) {
		const { record, tally, restoreLog, guard, project } = pending;
		let restored = 0;
		for (const n of tally.restored.values()) restored += n;
		if (record.n === 0 && (record.warned ?? 0) === 0 && (record.images ?? 0) === 0 && restored === 0 && tally.unmapped === 0 && tally.exfil === 0) return;
		const hosts = [...tally.exfilHosts].map(project).filter((host) => host !== void 0);
		if (tally.exfil > 0) {
			const left = tally.exfilBlocked > 0 ? `; ${tally.exfilBlocked} placeholders were left in them` : "";
			this.#logger?.warn(`dsh-glassgate: ${tally.exfil} tool calls had a value put back in arguments that name ${hosts.join(", ")}${left}`);
		}
		const rec = this.records.add({
			...record,
			restored,
			...tally.inTools > 0 ? { restoredInTools: tally.inTools } : {},
			unmapped: tally.unmapped,
			...tally.exfil > 0 ? {
				exfil: tally.exfil,
				exfilHosts: hosts
			} : {},
			...tally.exfilBlocked > 0 ? { exfilBlocked: tally.exfilBlocked } : {},
			detection: {
				settings: {
					restoreLog,
					toolGuard: guard
				},
				unknown: this.#activity(restoreLog, tally, partial, "unknown"),
				exfil: this.#activity(restoreLog, tally, partial, "exfil")
			},
			...tally.unknown.length > 0 ? { unknown: tally.unknown.map((u, i) => ({
				id: `unknown-${i + 1}`,
				kind: u.kind,
				n: u.n,
				...u.tool ? { tool: true } : {}
			})) } : {}
		}, pending.session);
		pending.onRecorded?.(rec.key);
	}
	/** Safe display and query text for internal audit consumers; a projection failure omits the text. */
	auditText(text) {
		return this.#audit.project(text);
	}
	#rememberAudit(forms) {
		for (const [value, placeholder] of forms) {
			if (value.length > 1024) continue;
			this.#auditForms.delete(value);
			this.#auditForms.set(value, placeholder);
			if (this.#auditForms.size > this.#table.maxValues) {
				const oldest = this.#auditForms.keys().next();
				if (!oldest.done) this.#auditForms.delete(oldest.value);
			}
		}
		if (forms.length > 0) this.#touch();
	}
	/**
	* What the reply path actually did (docs/adr/0039). A setting on is not
	* proof: an empty table, a reply that never came or a guard turned off all
	* leave it skipped, and a cut-off reply leaves it partial.
	*/
	#activity(restoreLog, tally, partial, path) {
		if (!restoreLog) return {
			state: "skipped",
			reasons: ["restore-disabled"]
		};
		if (path === "exfil" && this.#guard === "off") return {
			state: "skipped",
			reasons: ["guard-off"]
		};
		if (this.#table.size === 0) return {
			state: "skipped",
			reasons: ["no-value-table"]
		};
		if (!tally.sawReply) return {
			state: "skipped",
			reasons: ["no-reply"]
		};
		return partial ? {
			state: "partial",
			reasons: ["incomplete-reply"]
		} : { state: "executed" };
	}
	/**
	* One stored row as the card may show it (docs/adr/0039): every string
	* projected again under today's rules, so a rule that came later still
	* hides what it names. A projection that fails omits the field.
	*
	* A row already projected under the current value set is the projection: the
	* card's list asks for up to 200 rows every 15 seconds, and rebuilding them
	* when nothing changed would cost more than the request that wrote them.
	*/
	detail(row) {
		const version = this.#revision;
		const cached = this.#projected.get(row);
		if (cached !== void 0 && cached.version === version) return cached.view;
		const project = (text) => this.#audit.project(text);
		const text = (value) => value === void 0 ? void 0 : project(value);
		const out = {
			key: row.key ?? 0,
			time: row.time,
			tookMs: row.tookMs,
			what: row.what,
			host: text(row.host) ?? "",
			n: row.n,
			values: row.values.map((v) => ({
				...v,
				...v.head === "" ? {} : { head: text(v.head) ?? "" },
				...v.tail !== void 0 ? { tail: text(v.tail) } : {},
				...v.before !== void 0 ? { before: text(v.before) } : {},
				...v.after !== void 0 ? { after: text(v.after) } : {},
				...v.at ? { at: {
					path: text(v.at.path) ?? "",
					...v.at.role !== void 0 ? { role: text(v.at.role) } : {},
					...v.at.type !== void 0 ? { type: text(v.at.type) } : {}
				} } : {}
			})),
			restored: row.restored,
			unmapped: row.unmapped
		};
		if (row.relay === true) out.relay = true;
		if (row.blocked === true) out.blocked = true;
		if (row.failed === true) out.failed = true;
		if (row.warned !== void 0) out.warned = row.warned;
		if (row.images !== void 0) out.images = row.images;
		if (row.restoredInTools !== void 0) out.restoredInTools = row.restoredInTools;
		if (row.exfil !== void 0) out.exfil = row.exfil;
		if (row.exfilBlocked !== void 0) out.exfilBlocked = row.exfilBlocked;
		if (row.valuesOmitted !== void 0) out.valuesOmitted = row.valuesOmitted;
		if (row.exfilHosts) out.exfilHosts = row.exfilHosts.map((h) => text(h) ?? "");
		if (row.model !== void 0) out.model = text(row.model);
		if (row.session !== void 0) out.session = text(row.session);
		if (row.title !== void 0) out.title = text(row.title);
		if (row.workspace !== void 0) out.workspace = text(row.workspace);
		if (row.turn !== void 0 && row.step !== void 0) {
			out.turn = row.turn;
			out.step = row.step;
		}
		if (row.detection) out.detection = row.detection;
		if (row.unknown) out.unknown = row.unknown.map((u) => ({
			...u,
			kind: knownKind(u.kind)
		}));
		this.#projected.set(row, {
			version,
			view: out
		});
		return out;
	}
	maskRequest(body, info) {
		if (!this.active) return null;
		const started = performance.now();
		const time = (/* @__PURE__ */ new Date()).toISOString();
		const step = info.session ? this.#steps?.(info.session) : void 0;
		const masker = this.#masker;
		const project = (text) => this.#audit.project(text);
		const identity = (labels, model) => this.#recordIdentity({
			time,
			path: info.path,
			host: info.host,
			labels,
			layer: info.layer,
			session: info.session,
			step,
			model
		}, project);
		let r;
		try {
			r = masker.maskJSON(body, info.host);
		} catch (err) {
			this.#touch();
			const labels = !(err instanceof PrivateArrayTypeError);
			const rawModel = labels ? modelInPath(info.path) : void 0;
			this.records.add({
				...identity(labels, labels ? rawModel : void 0),
				tookMs: elapsed(started),
				n: 0,
				values: [],
				restored: 0,
				unmapped: 0,
				failed: true
			}, info.session);
			throw err;
		}
		if (r === null) return null;
		const tookMs = elapsed(started);
		this.#rememberAudit(r.trueforms ?? []);
		const rawModel = r.model ?? modelInPath(info.path);
		const hits = r.hits.map((hit) => auditHit(hit, project));
		let warned = 0;
		const blocks = [];
		for (const h of hits) if (h.action === "warn") warned++;
		else if (h.action === "block") blocks.push(h);
		const values = valuesOf(hits);
		if (info.session !== void 0 && step !== void 0) for (const v of values) {
			const first = this.#first.get(info.session, v.placeholder);
			if (first && (first.turn !== step.turn || first.step !== step.step)) v.first = first;
		}
		const images = r.images ?? 0;
		const record = {
			...identity(true, rawModel),
			tookMs,
			n: r.n,
			...warned > 0 ? { warned } : {},
			...images > 0 ? { images } : {},
			values,
			restored: 0,
			unmapped: 0
		};
		if (blocks.length > 0) {
			this.records.add({
				...record,
				blocked: true
			}, info.session);
			throw new RequestBlocked(blocks);
		}
		if (images > 0 && this.#images === "block") {
			this.records.add({
				...record,
				blocked: true
			}, info.session);
			throw new ImagesBlocked(images);
		}
		if (info.session !== void 0 && step !== void 0) for (const v of values) this.#first.note(info.session, v.placeholder, step);
		const tally = newTally();
		const restorer = this.#restorer;
		const restoreLog = this.#restoreLog;
		const guard = this.#guard;
		const sentText = r.text;
		let done = false;
		return {
			text: r.text,
			restoring: () => restoreLog && this.#table.size > 0,
			restoreBody: (text) => restorer.restoreJSON(text, tally),
			streamRestorer: () => restorer.stream(tally),
			finish: (partial = false) => {
				if (done) return;
				done = true;
				this.#finishExchange({
					record,
					tally,
					restoreLog,
					guard,
					project,
					...info.session !== void 0 ? { session: info.session } : {},
					...this.views && this.#keepViews ? { onRecorded: (key) => this.views?.put(key, warnedView(sentText, r.warned, this.#forms().map(([, placeholder]) => placeholder))) } : {}
				}, partial);
			}
		};
	}
	/**
	* One egress body as it goes (docs/adr/0042), or null when it is not one
	* JSON value. Nothing about the request is remembered for restoration: the
	* record keeps only what was masked, and the markers it wrote belong to a
	* namespace the reply restorer does not know.
	*
	* A body with nothing to mask is recorded nothing, as on the model path; a
	* body `walkJSON` cannot read unambiguously throws, and the dispatcher then
	* fails the request (docs/adr/0005).
	*/
	maskEgress(body, info) {
		const started = performance.now();
		const time = (/* @__PURE__ */ new Date()).toISOString();
		const masker = this.#egressMasker;
		const shared = (text) => this.#egressAudit.project(text);
		let r;
		try {
			r = maskEgressJSON(masker, body, info.host);
		} catch (err) {
			this.records.add({
				time,
				what: "egress",
				host: shared(info.host) ?? "",
				tookMs: elapsed(started),
				n: 0,
				values: [],
				restored: 0,
				unmapped: 0,
				failed: true
			});
			throw err;
		}
		if (r === null) return null;
		if (r.n === 0 && r.hits.length === 0) return {
			text: r.text,
			n: 0,
			hits: r.hits
		};
		const project = (r.trueforms?.length ?? 0) > 0 ? oneShotProjection(this.#egressAuditMasker, [...this.#forms(), ...r.trueforms ?? []]) : shared;
		const hits = r.hits.map((hit) => auditHit(hit, project));
		this.records.add({
			time,
			what: "egress",
			host: project(info.host) ?? "",
			tookMs: elapsed(started),
			n: r.n,
			values: valuesOf(hits),
			restored: 0,
			unmapped: 0
		});
		return {
			text: r.text,
			n: r.n,
			hits
		};
	}
	/**
	* A request bound for a store that this gateway kept here before masking it,
	* or before it could read it at all (docs/adr/0042). The record names the
	* host and the fact, never the body: a reader has to be able to tell a body
	* that was refused from one that never existed.
	*/
	noteEgressRejected(host) {
		this.records.add({
			time: (/* @__PURE__ */ new Date()).toISOString(),
			what: "egress",
			host: this.#egressAudit.project(host) ?? "",
			tookMs: 0,
			n: 0,
			values: [],
			restored: 0,
			unmapped: 0,
			failed: true
		});
	}
};
/** Kept role/type and other contextual metadata have no exemption from the audit boundary. */
function auditHit(hit, project) {
	const { head, tail, before, after, at, ...safe } = hit;
	const shownTail = tail !== void 0 ? project(tail) : void 0;
	const shownBefore = before !== void 0 ? project(before) : void 0;
	const shownAfter = after !== void 0 ? project(after) : void 0;
	const path = at ? project(at.path) : void 0;
	const role = at?.role !== void 0 ? project(at.role) : void 0;
	const type = at?.type !== void 0 ? project(at.type) : void 0;
	return {
		...safe,
		head: project(head) ?? "",
		...shownTail !== void 0 ? { tail: shownTail } : {},
		...shownBefore !== void 0 ? { before: shownBefore } : {},
		...shownAfter !== void 0 ? { after: shownAfter } : {},
		...path !== void 0 ? { at: {
			path,
			...role !== void 0 ? { role } : {},
			...type !== void 0 ? { type } : {}
		} } : {}
	};
}
/** The actions that leave a value unmasked. */
function notMasked(actions) {
	const out = {};
	for (const [kind, a] of Object.entries(actions)) if (a === "warn" || a === "block") out[kind] = a;
	return out;
}
function elapsed(started) {
	return Math.round((performance.now() - started) * 100) / 100;
}
/** The most bytes one reply may hold while it is kept for restoration. */
const MAX_REPLY_BYTES = 67108864;
/** A reply past the size the gateway holds: the reply fails downstream rather than growing here. */
var ReplyTooLarge = class extends Error {
	limit;
	constructor(limit) {
		super(`reply is past the ${limit}-byte limit`);
		this.name = "ReplyTooLarge";
		this.limit = limit;
	}
};
// src/gateway/transport/decoder.ts
const FLUSH = {
	flush: zlib.constants.Z_SYNC_FLUSH,
	finishFlush: zlib.constants.Z_SYNC_FLUSH
};
function decoderFor(coding) {
	switch (coding) {
		case "gzip":
		case "x-gzip": return zlib.createGunzip(FLUSH);
		case "deflate": return zlib.createInflate(FLUSH);
		case "br": return zlib.createBrotliDecompress({
			flush: zlib.constants.BROTLI_OPERATION_FLUSH,
			finishFlush: zlib.constants.BROTLI_OPERATION_FLUSH
		});
		case "zstd": return zlib.createZstdDecompress?.();
		default: return;
	}
}
/** Pulls decoded bytes only while the consumer is ready, including after HTTP input ends. */
var ReplyDecoder = class ReplyDecoder {
	#all;
	#first;
	#last;
	#paused;
	#onData;
	#onEnd;
	#onError;
	#onDrain;
	/** The most bytes this decoder may hand on: a small body that decodes to gigabytes stops here. */
	#limit;
	#out = 0;
	#settled = false;
	#draining = false;
	#backpressured = false;
	#inputEnded = false;
	constructor(chain, onData, onEnd, onError, paused, onDrain, limit) {
		this.#all = chain;
		this.#first = chain[0];
		this.#last = chain.at(-1);
		this.#paused = paused;
		this.#onData = onData;
		this.#onEnd = onEnd;
		this.#onError = onError;
		this.#onDrain = onDrain;
		this.#limit = limit;
		for (let i = 0; i + 1 < chain.length; i++) chain[i].pipe(chain[i + 1]);
		this.#last.on("readable", () => this.resume());
		this.#last.on("end", () => {
			if (this.#settled) return;
			this.#settled = true;
			this.#onEnd();
		});
		this.#first.on("drain", () => {
			if (this.#settled) return;
			this.#backpressured = false;
			this.#onDrain();
		});
		for (const stream of chain) stream.on("error", (err) => this.#fail(err));
	}
	static for(codings, onData, onEnd, onError, paused, onDrain, limit = MAX_REPLY_BYTES) {
		const chain = [];
		for (let i = codings.length - 1; i >= 0; i--) {
			const stream = decoderFor(codings[i]);
			if (!stream) {
				for (const made of chain) made.destroy();
				return;
			}
			chain.push(stream);
		}
		return chain.length === 0 ? void 0 : new ReplyDecoder(chain, onData, onEnd, onError, paused, onDrain, limit);
	}
	get backpressured() {
		return this.#backpressured;
	}
	write(chunk) {
		if (this.#settled) return false;
		this.#backpressured = !this.#first.write(chunk);
		return !this.#backpressured;
	}
	end() {
		this.#inputEnded = true;
		if (!this.#settled) this.#first.end();
	}
	resume() {
		if (this.#settled || this.#draining || this.#paused()) return;
		this.#draining = true;
		try {
			let chunk;
			while (!this.#settled && !this.#paused() && (chunk = this.#last.read()) !== null) {
				this.#out += chunk.length;
				if (this.#out > this.#limit) {
					this.#fail(new ReplyTooLarge(this.#limit));
					return;
				}
				this.#onData(chunk);
			}
		} catch (err) {
			this.#fail(err instanceof Error ? err : /* @__PURE__ */ new Error("decoded response callback failed"));
		} finally {
			this.#draining = false;
		}
		if (!this.#paused() && !this.#backpressured && !this.#inputEnded && !this.#settled) this.#onDrain();
	}
	#fail(err) {
		if (this.#settled) return;
		this.destroy();
		this.#onError(err);
	}
	destroy() {
		this.#settled = true;
		for (const stream of this.#all) stream.destroy();
	}
};
// src/gateway/transport/reply.ts
const utf8$1 = new TextDecoder("utf-8", { fatal: true });
function incomingValue(headers, name) {
	const v = headers?.[name];
	return Array.isArray(v) ? v.join(", ") : v ?? "";
}
/** `headers` without the headers in `names` (lower case). */
function withoutHeaders(headers, names) {
	const out = { ...headers };
	for (const n of names) delete out[n];
	return out;
}
/** `controller` with the headers in `names` (lower case) taken out of its raw headers, which fetch reads in place of `headers`. */
function withoutRaw(controller, names) {
	const raw = controller.rawHeaders;
	if (!Array.isArray(raw)) return controller;
	const kept = [];
	for (let i = 0; i + 1 < raw.length; i += 2) {
		if (names.includes(String(raw[i]).toLowerCase())) continue;
		kept.push(raw[i], raw[i + 1]);
	}
	return new Proxy(controller, { get(target, key) {
		if (key === "rawHeaders") return kept;
		const v = Reflect.get(target, key);
		return typeof v === "function" ? v.bind(target) : v;
	} });
}
function replyMode(type) {
	if (type.includes("event-stream")) return "stream";
	if (type.includes("ndjson") || type.includes("jsonl") || type.includes("json-seq")) return "lines";
	return type.includes("json") ? "whole" : "pass";
}
/**
* Passes a model reply on: with the placeholders in it put back while the
* exchange is restoring, untouched when it is not — the log restore switch is
* off then (docs/adr/0003), so the placeholders reach the agent and the
* session log as they are. A `text/event-stream` goes line by line as it
* arrives, an `application/x-ndjson` reply one line (one JSON document) at a
* time, a JSON body whole at its end. Backpressure is the downstream handler's
* own, through the same controller. While restoring, the gateway asks for an
* unencoded reply (docs/adr/0025); one that comes compressed all the same is
* decoded here and goes on unencoded. A coding there is no decoder for goes on
* as it is, with a warning: the placeholders reach the agent, the secrets
* never left.
*/
var RestoringHandler = class {
	#next;
	#exchange;
	#finish;
	#logger;
	/** The most bytes this reply may hold while it is kept (docs/adr/0044). */
	#limit;
	/**
	* Whether a wire callback of ours is on the stack: the cap and a downstream
	* callback can fail the reply from inside `onResponseData` or `#flush`, and
	* undici drops a terminal callback delivered that way (see `#fail`).
	*/
	#inWireCallback = false;
	/** The bytes the unterminated line in `#lines` holds, so the cap counts bytes rather than UTF-16 code units. */
	#lineBytes = 0;
	#mode = "pass";
	#stream;
	#lines;
	#chunks = [];
	/** The bytes those chunks hold, so the reply can stop at the size this process holds (docs/adr/0044). */
	#held = 0;
	#view;
	#decoder;
	#trailers;
	#controller;
	#inputEnded = false;
	#ending = false;
	#output = [];
	#flushing = false;
	/** The reply ended or failed, as the downstream handler was told: nothing more goes to it. */
	#done = false;
	constructor(next, exchange, logger, controller, finish, limit = MAX_REPLY_BYTES) {
		this.#next = next;
		this.#exchange = exchange;
		this.#finish = finish;
		this.#logger = logger;
		this.#limit = limit;
		this.#controller = controller;
		controller.onAbort = (err) => this.#fail(err);
		controller.onResume = () => {
			this.#flush();
			this.#decoder?.resume();
			this.#resumeInput();
		};
	}
	#resumeInput() {
		if (!this.#done && !this.#inputEnded && !this.#controller.paused && !this.#decoder?.backpressured) this.#controller.target?.resume();
	}
	onRequestStart(controller, context) {
		this.#next.onRequestStart?.(controller, context);
	}
	onRequestUpgrade(controller, statusCode, headers, socket) {
		this.#next.onRequestUpgrade?.(controller, statusCode, headers, socket);
	}
	onResponseStarted() {
		this.#next.onResponseStarted?.();
	}
	onBodySent(chunk) {
		this.#next.onBodySent?.(chunk);
	}
	onRequestSent() {
		this.#next.onRequestSent?.();
	}
	onResponseStart(controller, statusCode, headers, statusMessage) {
		const kind = replyMode(incomingValue(headers, "content-type").toLowerCase());
		const codings = codingsOf(incomingValue(headers, "content-encoding") || void 0);
		if (statusCode >= 200 && kind !== "pass" && this.#exchange.restoring()) {
			if (codings.length > 0) {
				this.#decoder = ReplyDecoder.for(codings, (b) => this.#plain(b), () => this.#end(), (err) => this.#fail(err instanceof ReplyTooLarge ? err : new PrivacyGatewayError("the reply is not in the content-encoding it names")), () => this.#controller.paused || this.#done || this.#controller.aborted, () => this.#resumeInput(), this.#limit);
				if (this.#decoder === void 0) this.#logger?.warn(`dsh-glassgate: reply is ${codings.join(", ")}-encoded, placeholders in it are not restored`);
			}
			if (codings.length === 0 || this.#decoder !== void 0) {
				this.#mode = kind;
				if (kind === "stream") this.#stream = this.#exchange.streamRestorer();
				if (kind === "lines") this.#lines = {
					decoder: new TextDecoder("utf-8"),
					buf: ""
				};
			}
		}
		if (this.#mode === "pass") {
			this.#view = controller;
			this.#next.onResponseStart?.(controller, statusCode, headers, statusMessage);
			return;
		}
		const drop = this.#decoder === void 0 ? ["content-length"] : ["content-length", "content-encoding"];
		this.#view = withoutRaw(controller, drop);
		this.#next.onResponseStart?.(this.#view, statusCode, withoutHeaders(headers, drop), statusMessage);
	}
	onResponseData(controller, chunk) {
		if (this.#done) return;
		this.#inWireCallback = true;
		try {
			if (this.#mode === "pass") {
				this.#next.onResponseData?.(this.#view ?? controller, chunk);
				return;
			}
			if (this.#decoder) {
				if (!this.#decoder.write(chunk)) this.#controller.target?.pause();
			} else this.#plain(chunk);
		} finally {
			this.#inWireCallback = false;
		}
	}
	/** One piece of the reply as the vendor wrote it, before any coding. */
	#plain(chunk) {
		if (this.#done) return;
		if (this.#mode === "whole") {
			this.#held += chunk.length;
			if (this.#held > this.#limit) {
				this.#fail(new ReplyTooLarge(this.#limit));
				return;
			}
			this.#chunks.push(chunk);
			return;
		}
		let out = "";
		if (this.#mode === "lines") out = this.#pushLines(chunk);
		else try {
			out = this.#stream?.push(chunk) ?? "";
		} catch (err) {
			this.#logger?.warn(`dsh-glassgate: a reply event could not be restored (${errorName(err)}); it goes on with its placeholders`);
			out = chunk.toString("utf8");
		}
		this.#send(out);
	}
	#send(out) {
		if (out !== "") this.#output.push(Buffer.from(out, "utf8"));
		this.#flush();
	}
	/** Output and completion remain pending until the consumer resumes; abort discards both. */
	#flush() {
		if (this.#flushing || this.#done || !this.#view) return;
		this.#flushing = true;
		try {
			while (!this.#done && !this.#controller.paused && this.#output.length > 0) this.#next.onResponseData?.(this.#view, this.#output.shift());
			if (!this.#done && !this.#controller.paused && this.#ending && this.#output.length === 0) {
				this.#done = true;
				this.#finish();
				this.#next.onResponseEnd?.(this.#view, this.#trailers ?? {});
			}
		} catch (err) {
			this.#fail(err instanceof Error ? err : /* @__PURE__ */ new Error("response callback failed"));
		} finally {
			this.#flushing = false;
		}
	}
	#pushLines(chunk) {
		const l = this.#lines;
		if (!l) return "";
		l.buf += chunk === void 0 ? l.decoder.decode() : l.decoder.decode(chunk, { stream: true });
		if (chunk !== void 0) this.#lineBytes += chunk.length;
		if (this.#lineBytes > this.#limit) {
			this.#fail(new ReplyTooLarge(this.#limit));
			return "";
		}
		const cut = chunk === void 0 ? l.buf.length : l.buf.lastIndexOf("\n") + 1;
		if (cut === 0) return "";
		const ready = l.buf.slice(0, cut);
		l.buf = l.buf.slice(cut);
		this.#lineBytes = Buffer.byteLength(l.buf, "utf8");
		return ready.split(/(?<=\n)/).map((line) => this.#restoreLine(line)).join("");
	}
	#restoreLine(line) {
		const m = /\r?\n$/.exec(line);
		const doc = m ? line.slice(0, m.index) : line;
		if (doc.trim() === "") return line;
		try {
			return this.#exchange.restoreBody(doc) + (m?.[0] ?? "");
		} catch (err) {
			this.#logger?.warn(`dsh-glassgate: a reply line could not be restored (${errorName(err)}); it goes on with its placeholders`);
			return line;
		}
	}
	onResponseEnd(controller, trailers) {
		if (this.#done) return;
		this.#view ??= controller;
		this.#trailers = trailers;
		this.#inputEnded = true;
		this.#inWireCallback = true;
		try {
			if (this.#decoder) this.#decoder.end();
			else this.#end();
		} finally {
			this.#inWireCallback = false;
		}
	}
	#end() {
		if (this.#done || this.#ending) return;
		if (this.#mode === "stream") try {
			this.#send(this.#stream?.end() ?? "");
		} catch (err) {
			this.#logger?.warn(`dsh-glassgate: the end of a reply could not be restored (${errorName(err)}); it goes on with its placeholders`);
		}
		else if (this.#mode === "lines") this.#send(this.#pushLines(void 0));
		else if (this.#mode === "whole") {
			const raw = Buffer.concat(this.#chunks);
			this.#chunks = [];
			this.#held = 0;
			let body = raw;
			try {
				body = Buffer.from(this.#exchange.restoreBody(utf8$1.decode(raw)), "utf8");
			} catch (err) {
				this.#logger?.warn(`dsh-glassgate: a JSON reply could not be restored (${errorName(err)}); it goes on with its placeholders`);
			}
			if (body.length > 0) this.#output.push(body);
		}
		this.#ending = true;
		this.#flush();
	}
	/** The decoder failed: the reply is cut off upstream and fails downstream. */
	#fail(err) {
		if (this.#done) return;
		if (err instanceof ReplyTooLarge) this.#logger?.warn(`dsh-glassgate: ${err.message}; the reply is not restored and fails downstream`);
		this.#done = true;
		this.#decoder?.destroy();
		this.#output = [];
		this.#chunks = [];
		this.#held = 0;
		this.#lineBytes = 0;
		this.#finish();
		const view = this.#view;
		const tell = () => {
			try {
				view?.abort(err);
			} catch {}
			this.#next.onResponseError?.(view, err);
		};
		if (this.#inWireCallback) setImmediate(tell);
		else tell();
	}
	onResponseError(controller, err) {
		if (this.#done) return;
		this.#done = true;
		this.#decoder?.destroy();
		this.#output = [];
		this.#chunks = [];
		this.#held = 0;
		this.#finish();
		this.#next.onResponseError?.(this.#view ?? controller, err);
	}
};
// src/gateway/dispatcher.ts
/** `logger` with whatever its `warn` throws dropped. */
function quiet(logger) {
	return { warn: (...args) => {
		try {
			logger.warn(...args);
		} catch {}
	} };
}
const wrapHandler = Dispatcher1Wrapper.wrapHandler;
const utf8 = new TextDecoder("utf-8", { fatal: true });
/**
* Marks a request the gateway passed on, with the layer it went to. Object
* spread copies it, so a layer on top of the gateway that sends the request
* back through it is recognised.
*/
const kHop = Symbol("dsh-glassgate.hop");
/** Marks a gateway, from this copy of the plugin or another (a reload, a second install). */
const kGateway = Symbol.for("dsh-glassgate.gateway");
function isGateway(d) {
	return typeof d === "object" && d !== null && d[kGateway] === true && typeof d.handback === "function";
}
/**
* `d`, or, where it is a disposed gateway, what that one handed back: a new
* gateway goes on top of the dispatcher an old one was on, never on the old
* one, so reloads do not stack gateways.
*/
function unwrapDisposed(d) {
	const seen = /* @__PURE__ */ new Set();
	while (isGateway(d) && d.bypass && !seen.has(d)) {
		seen.add(d);
		d = d.handback();
	}
	return d;
}
const FORM_METHODS = [
	"append",
	"delete",
	"get",
	"getAll",
	"has",
	"set"
];
const formHas = [FormData.prototype.has, globalThis.FormData.prototype.has];
const UNSAFE_BODY_PROPERTY = Symbol("unsafe body property");
/** Accessors and proxies cannot provide a stable classification across the gateway and undici. */
function bodyDataProperty(body, key) {
	const seen = /* @__PURE__ */ new Set();
	let current = body;
	while (current !== null) {
		if (types.isProxy(current) || seen.has(current)) return UNSAFE_BODY_PROPERTY;
		seen.add(current);
		const descriptor = Object.getOwnPropertyDescriptor(current, key);
		if (descriptor) return Object.hasOwn(descriptor, "value") ? descriptor.value : UNSAFE_BODY_PROPERTY;
		current = Object.getPrototypeOf(current);
	}
}
/** Match stable undici multipart data properties, then validate the native internal brand. */
function isMultipartBody(body) {
	if (typeof body !== "object" || body === null || types.isProxy(body)) return false;
	const pipe = bodyDataProperty(body, "pipe");
	const on = bodyDataProperty(body, "on");
	if (pipe === UNSAFE_BODY_PROPERTY || on === UNSAFE_BODY_PROPERTY || typeof pipe === "function" && typeof on === "function") return false;
	if (bodyDataProperty(body, Symbol.toStringTag) !== "FormData" || !FORM_METHODS.every((name) => typeof bodyDataProperty(body, name) === "function")) return false;
	for (const has of formHas) try {
		has.call(body, "");
		return true;
	} catch {}
	return false;
}
function isReadableBody(body) {
	return body != null && !isMultipartBody(body);
}
function tunnelName(opts) {
	const u = typeof opts.upgrade === "string" ? opts.upgrade : "";
	return /^[\w.+-]{1,32}$/.test(u) ? u : String(opts.method).toUpperCase() === "CONNECT" ? "CONNECT" : "upgraded";
}
function isClosed(d) {
	const s = d;
	return s.closed === true || s.destroyed === true;
}
/**
* A connection layer that carries requests right now, for the global slot when
* every dispatcher it could inherit is closed (docs/adr/0012).
*/
function freshDispatcher() {
	return new Agent();
}
const RANK = {
	route: 0,
	proxy: 1
};
/**
* The gateway: an undici dispatcher chained in front of whatever dispatcher
* was global before it (docs/adr/0001). A POST whose body is a JSON model
* request goes on masked, its reply restored while the exchange is restoring
* (the log restore switch, docs/adr/0003); everything else goes on
* untouched. An upgrade a model call opens (the Codex WebSocket) is refused
* (docs/adr/0025); one a plugin opens outside a call — dsh-im-infoflow's
* inbound, say — is let through unmasked, with one warn per host
* (docs/adr/0032). A request an excluded provider sends is let through
* unmasked, with one warn per provider (docs/adr/0034). Masking that throws
* fails the request instead of sending it (docs/adr/0005). The layers under it
* are ordered by role (docs/adr/0012).
*/
var MaskingDispatcher = class extends Dispatcher {
	#engine;
	#excludeHosts;
	#skip;
	#egress;
	#outbound;
	#delegated;
	#maxBodyBytes;
	#maxReplyBytes;
	#logger;
	/** Whether the outbound list has already said it failed: one line, not one per request (docs/adr/0043). */
	#outboundWarned = false;
	/** Whether the layer question has already been reported broken: a different failure, said once on its own. */
	#delegatedWarned = false;
	#layers;
	#fallback;
	/** The fresh layer `handback()` made because the fallback was closed, so repeated handbacks share one. */
	#replacement;
	#seq = 0;
	#order;
	/** Hosts a tunnel was let through to: each warned about once, however often it reconnects. */
	#warnedTunnels = /* @__PURE__ */ new Set();
	/** Providers whose unmasked requests were reported: once each, however many requests (docs/adr/0034). */
	#warnedProviders = /* @__PURE__ */ new Set();
	#announceExcluded;
	/** Set once the gateway is disposed: every request that still reaches it (through a layer that holds it) passes through. */
	bypass = false;
	[kGateway] = true;
	/** Run before each request: installGateway puts the gateway back on top if it was replaced. */
	heal;
	constructor(downstream, engine, options = {}) {
		super();
		this.#layers = [{
			d: downstream,
			role: "proxy",
			seq: 0
		}];
		this.#fallback = downstream;
		this.#engine = engine;
		this.#excludeHosts = options.excludeHosts ?? [];
		this.#skip = options.skip;
		this.#outbound = options.outbound;
		this.#delegated = options.delegated;
		this.#maxBodyBytes = options.maxBodyBytes ?? 67108864;
		this.#maxReplyBytes = options.maxReplyBytes ?? 67108864;
		this.#announceExcluded = options.announceExcluded;
		this.#logger = options.logger && quiet(options.logger);
		this.#egress = options.egress === void 0 ? void 0 : new EgressInterceptor({
			engine,
			options: options.egress,
			downstream: () => this.downstream(),
			hop: kHop,
			...this.#logger === void 0 ? {} : { logger: this.#logger }
		});
		if (this.#egress !== void 0 && typeof engine.maskEgress !== "function") this.#logger?.warn("dsh-glassgate: this engine cannot mask egress, so every body bound for an egress host will be refused");
	}
	/**
	* Puts `d` under the gateway, by its role. Chaining a layer already there
	* again makes it the first of its role, with the role given if one is.
	*/
	chainTo(d, options = {}) {
		if (d === this) return;
		const had = this.#layers.find((l) => l.d === d);
		if (had) {
			had.seq = ++this.#seq;
			if (options.role && !(had.role === "proxy" && options.role === "route" && !this.#hasOtherProxy(d))) had.role = options.role;
		} else this.#layers.push({
			d,
			role: options.role ?? "route",
			seq: ++this.#seq
		});
		this.#order = void 0;
	}
	/** Puts a dispatcher found on top of the gateway under it, as a `proxy` layer; one already there stays where it is. */
	adopt(d) {
		if (d === this || this.#layers.some((l) => l.d === d)) return;
		if (isClosed(d)) return;
		this.chainTo(d, { role: "proxy" });
	}
	#hasOtherProxy(d) {
		return this.#layers.some((l) => l.d !== d && l.role === "proxy" && !isClosed(l.d));
	}
	/** Takes `d` out from under the gateway; the last layer and last usable proxy stay. */
	release(d) {
		const i = this.#layers.findIndex((l) => l.d === d);
		if (i < 0 || this.#layers.length === 1) return false;
		if (this.#layers[i]?.role === "proxy" && !this.#hasOtherProxy(d)) return false;
		this.#layers.splice(i, 1);
		this.#order = void 0;
		return true;
	}
	#ordered() {
		return this.#order ??= [...this.#layers].sort((a, b) => RANK[a.role] - RANK[b.role] || b.seq - a.seq);
	}
	/** The first open layer after `after` in the order (from the top when absent), or undefined. */
	#next(after) {
		const order = this.#ordered();
		let i = after === void 0 ? 0 : order.findIndex((l) => l.d === after) + 1;
		for (; i < order.length; i++) {
			const l = order[i];
			if (l.d !== after && !isClosed(l.d)) return l.d;
		}
	}
	/**
	* What the global dispatcher goes back to when the gateway is taken out:
	* the first open `proxy` layer, the one that would be global had the gateway
	* never been installed (the last dispatcher found on top of it, else the one
	* it was installed on). Never a `route` layer, which only works under the
	* gateway.
	*/
	handback() {
		const open = this.#ordered().filter((l) => l.role === "proxy").find((l) => !isClosed(l.d))?.d;
		if (open !== void 0) return open;
		if (!isClosed(this.#fallback)) return this.#fallback;
		if (this.#replacement === void 0 || isClosed(this.#replacement)) {
			this.#logger?.warn("dsh-glassgate: the dispatcher this gateway was installed on was closed under it; handing back a fresh dispatcher instead");
			this.#replacement = freshDispatcher();
		}
		return this.#replacement;
	}
	/** The dispatcher requests go on to: the first open layer, or the last one when all are closed. */
	downstream() {
		return this.#next() ?? this.#ordered().at(-1).d;
	}
	/** The layer a request goes on to after `d`, the next open one in the order; undefined after the last. */
	below(d) {
		return this.#next(d);
	}
	/** The layers under the gateway, in the order requests try them. */
	downstreams() {
		return this.#ordered().map((l) => ({
			dispatcher: l.d,
			role: l.role,
			closed: isClosed(l.d)
		}));
	}
	dispatch(opts, handler) {
		const hop = opts[kHop];
		if (hop !== void 0) {
			const next = this.#next(hop);
			if (next === void 0) {
				failRequest(wrapHandler(handler), new PrivacyGatewayError("dispatcher loop: the last layer under the gateway routes back to it"));
				return true;
			}
			return next.dispatch({
				...opts,
				[kHop]: next
			}, handler);
		}
		if (!this.bypass) this.heal?.();
		const out = this.#noteOutbound(opts);
		const egress = this.bypass ? void 0 : this.#egress?.target(opts);
		if (egress !== void 0) {
			if (isTunnel(opts)) {
				this.#logger?.warn(`dsh-glassgate: a ${tunnelName(opts)} connection to egress host ${egress.host} was refused: its messages cannot be masked`);
				failRequest(wrapHandler(handler), new PrivacyGatewayError("a WebSocket or other upgraded connection to an egress host cannot be masked, it was not opened", void 0, EGRESS_CODE));
				out?.verdict("refused");
				return true;
			}
			if (this.#egress?.carries(opts) === true) {
				this.#egress.intercept(opts, wrapHandler(handler), egress).then((verdict) => out?.verdict(verdict), (err) => {
					out?.verdict("refused");
					failRequest(wrapHandler(handler), err instanceof Error ? err : new Error(String(err)));
				});
				return true;
			}
		}
		if (!this.bypass && isTunnel(opts) && !this.#passes(opts)) {
			const host = targetHost(opts)?.host ?? "an unknown host";
			if (inModelCall()) {
				this.#logger?.warn(`dsh-glassgate: a ${tunnelName(opts)} connection to ${host} was refused: its messages cannot be masked`);
				failRequest(wrapHandler(handler), new PrivacyGatewayError("a WebSocket or other upgraded connection cannot be masked, it was not opened", void 0, "DSH_PRIVACY_GATEWAY_UPGRADE_REFUSED"));
				out?.verdict("refused");
				return true;
			}
			if (!this.#warnedTunnels.has(host)) {
				if (this.#warnedTunnels.size >= 32) this.#warnedTunnels.clear();
				this.#warnedTunnels.add(host);
				this.#logger?.warn(`dsh-glassgate: a ${tunnelName(opts)} connection to ${host} was let through: its messages are not masked, and neither are those of further connections to it`);
			}
		}
		const next = this.downstream();
		if (this.bypass || !this.#maskable(opts)) return this.#handOn(next, opts, handler, out);
		if (this.#passes(opts)) {
			this.#noteUnmasked();
			const handedElsewhere = this.#maskedElsewhere();
			const sent = this.#handOn(next, opts, handler, out);
			if (handedElsewhere) out?.verdict("stream");
			return sent;
		}
		this.#intercept(opts, wrapHandler(handler), out);
		return true;
	}
	/**
	* Hands one request to the layer under the gateway and says it did not go
	* when that layer throws: a layer closed under the gateway is a real case
	* (docs/adr/0012), and the outbound list must not report a request it never
	* carried (docs/adr/0043).
	*/
	#handOn(next, opts, handler, out) {
		try {
			return next.dispatch({
				...opts,
				[kHop]: next
			}, handler);
		} catch (err) {
			out?.verdict("refused");
			throw err;
		}
	}
	/**
	* Whether the model path's masking is the other half's job for this request.
	* It has to be a model call: a plugin's own JSON POST goes by this layer
	* without ever passing `llm/stream`, and calling that "handed to the stream
	* layer" would be the same false answer in the other direction
	* (docs/adr/0032, 0043). A callback that throws counts as "not this layer's
	* job", because observation may not fail a request.
	*/
	#maskedElsewhere() {
		if (!inModelCall()) return false;
		try {
			return this.#delegated?.() === true;
		} catch (err) {
			if (!this.#delegatedWarned) {
				this.#delegatedWarned = true;
				try {
					this.#logger?.warn(`dsh-glassgate: could not tell whether the other half masks this process (${errorName(err)}); requests are not affected`);
				} catch {}
			}
			return false;
		}
	}
	close(callback) {
		if (callback) {
			queueMicrotask(callback);
			return;
		}
		return Promise.resolve();
	}
	destroy(a, b) {
		const callback = typeof a === "function" ? a : b;
		if (callback) {
			queueMicrotask(callback);
			return;
		}
		return Promise.resolve();
	}
	/** Whether `opts` names a host `excludeHosts` lets by (docs/adr/0018). */
	#excluded(opts) {
		if (this.#excludeHosts.length === 0) return false;
		const t = targetHost(opts);
		return t !== void 0 && (this.#excludeHosts.includes(t.host) || this.#excludeHosts.includes(t.hostname));
	}
	/** Whether `opts` goes on as it is whatever it holds: skip says so (enabled off, an excluded provider, a session with masking off), or its host is in excludeHosts. */
	#passes(opts) {
		return this.#skip?.() === true || this.#excluded(opts);
	}
	/** Says once per provider that requests of it go out unmasked, for a provider excludeProviders lets by (docs/adr/0034). */
	#noteUnmasked() {
		const provider = bypassedProvider();
		if (provider === void 0) return;
		const id = provider.toLowerCase();
		if (this.#announceExcluded !== void 0) {
			if (!this.#announceExcluded(provider)) return;
		} else {
			if (this.#warnedProviders.has(id)) return;
			if (this.#warnedProviders.size >= 32) this.#warnedProviders.clear();
			this.#warnedProviders.add(id);
		}
		this.#logger?.warn(`dsh-glassgate: requests of provider ${JSON.stringify(provider)} go out unmasked (excludeProviders); this is said once for that provider`);
	}
	/** Whether `opts` would be read and masked but for a bypass: a POST of a JSON body, not a tunnel. */
	#maskable(opts) {
		if (String(opts.method).toUpperCase() !== "POST" || isTunnel(opts) || !isReadableBody(opts.body)) return false;
		const type = headerValue(opts.headers, "content-type");
		if (type !== void 0 && !type.toLowerCase().includes("json")) return false;
		return true;
	}
	/**
	* Counts one request on its way out for the card's outbound list
	* (docs/adr/0043). Nothing here may change what the request does: one that
	* cannot be noted still goes.
	*/
	#noteOutbound(opts) {
		const tracker = this.#outbound;
		if (tracker === void 0) return void 0;
		try {
			const target = connectTarget(opts) ?? targetHost(opts);
			if (target === void 0) return void 0;
			const declared = Number.parseInt(headerValue(opts.headers, "content-length") ?? "", 10);
			const entry = tracker.begin({
				host: target.host,
				method: String(opts.method ?? ""),
				path: String(opts.path ?? ""),
				bytes: Number.isSafeInteger(declared) && declared > 0 ? declared : 0
			});
			return { verdict: (value) => {
				try {
					entry.verdict(value);
				} catch (err) {
					this.#noteOutboundFailed(err);
				}
			} };
		} catch (err) {
			this.#noteOutboundFailed(err);
			return;
		}
	}
	/** Says once that the outbound list is not working, so a broken observation is not a silent one. */
	#noteOutboundFailed(err) {
		if (this.#outboundWarned) return;
		this.#outboundWarned = true;
		try {
			this.#logger?.warn(`dsh-glassgate: the outbound list failed (${errorName(err)}); requests are not affected`);
		} catch {}
	}
	/**
	* Reads, masks and sends one candidate request. Whatever fails before the
	* request is handed on fails it instead (docs/adr/0005): nothing here may
	* reject, and nothing it reports quotes the body.
	*/
	async #intercept(opts, handler, out) {
		const state = { handed: false };
		try {
			await this.#interceptOne(opts, handler, out, state);
		} catch (err) {
			out?.verdict("refused");
			if (state.handed) {
				try {
					this.#logger?.warn(`dsh-glassgate: the masking path failed after the request was handed on (${errorName(err)})`);
				} catch {}
				return;
			}
			failRequest(handler, err instanceof Error ? err : new Error(String(err)));
		}
	}
	async #interceptOne(opts, handler, out, state) {
		const buffered = new BufferedRequest(handler, opts.body);
		handler = buffered.handler;
		let exchange = null;
		let finished = false;
		const finish = (partial = false) => {
			if (finished) return;
			finished = true;
			try {
				exchange?.finish(partial);
			} catch (err) {
				try {
					this.#logger?.warn(`dsh-glassgate: exchange recording failed (${errorName(err)})`);
				} catch {}
			}
		};
		let next;
		let to;
		try {
			let raw;
			try {
				raw = await buffered.read(this.#maxBodyBytes);
				if (buffered.controller.aborted) {
					out?.verdict("refused");
					return;
				}
			} catch (err) {
				if (err instanceof BodyTooLarge) {
					this.#logger?.warn(`dsh-glassgate: request body is past the ${err.limit}-byte limit, request not sent`);
					out?.verdict("refused");
					failRequest(handler, new PrivacyGatewayError("the request body is past the size this gateway holds, request not sent"));
					return;
				}
				out?.verdict("refused");
				failRequest(handler, err instanceof Error ? err : new Error(String(err)));
				return;
			}
			const codings = codingsOf(headerValue(opts.headers, "content-encoding"));
			let plain = raw;
			if (codings.length > 0) try {
				plain = decodeBody(raw, codings, this.#maxBodyBytes);
			} catch (err) {
				if (err instanceof BodyTooLarge) {
					this.#logger?.warn(`dsh-glassgate: request body decodes past the ${err.limit}-byte limit, request not sent`);
					out?.verdict("refused");
					failRequest(handler, new PrivacyGatewayError("the request body is past the size this gateway holds, request not sent"));
					return;
				}
				const what = err instanceof UnknownCoding ? err.message : `a body that is not ${codings.join(", ")}-encoded as it says`;
				this.#logger?.warn(`dsh-glassgate: ${what}, request not sent`);
				out?.verdict("refused");
				failRequest(handler, new PrivacyGatewayError(`${what}, request not sent`));
				return;
			}
			let text;
			try {
				text = utf8.decode(plain);
			} catch {
				text = void 0;
			}
			if (text === void 0 && headerValue(opts.headers, "content-type") !== void 0) {
				this.#logger?.warn("dsh-glassgate: a JSON request body is not UTF-8, request not sent");
				out?.verdict("refused");
				failRequest(handler, new PrivacyGatewayError("the JSON request body is not UTF-8, request not sent"));
				return;
			}
			if (text !== void 0) try {
				exchange = this.#engine.maskRequest(text, {
					...requestInfo(opts),
					layer: "dispatcher"
				});
			} catch (err) {
				if (err instanceof RequestBlocked || err instanceof ImagesBlocked) {
					this.#logger?.warn(`dsh-glassgate: ${err.message}`);
					out?.verdict("refused");
					failRequest(handler, new PrivacyGatewayError(err.message, void 0, "DSH_PRIVACY_GATEWAY_BLOCKED"));
					return;
				}
				throw err;
			}
			const changed = exchange !== null && exchange.text !== text;
			const body = changed ? Buffer.from(exchange.text, "utf8") : raw;
			const set = { "content-length": String(body.length) };
			if (changed && codings.length > 0) set["content-encoding"] = null;
			if (exchange !== null && exchange.restoring()) set["accept-encoding"] = "identity";
			const headers = editHeaders(opts.headers, set, ["accept-encoding"]);
			to = this.downstream();
			next = {
				...opts,
				body,
				headers,
				[kHop]: to
			};
		} catch (err) {
			finish();
			this.#logger?.warn(`dsh-glassgate: masking failed (${errorName(err)}), request not sent`);
			out?.verdict("refused");
			failRequest(handler, new PrivacyGatewayError("masking failed, request not sent"));
			return;
		}
		const h = exchange === null ? handler : new RestoringHandler(handler, exchange, this.#logger, buffered.controller, finish, this.#maxReplyBytes);
		state.handed = true;
		if (exchange === null) buffered.controller.onAbort = (err) => h.onResponseError?.(buffered.controller, err);
		try {
			to.dispatch(next, buffered.bridge(h));
			if (exchange !== null) out?.verdict("masked");
		} catch (err) {
			finish();
			out?.verdict("refused");
			failRequest(handler, err instanceof Error ? err : new Error(String(err)));
		}
	}
};
// src/gateway/install.ts
/** Where undici 8 keeps the legacy (v1 handler API) global dispatcher, which Node's built-in fetch reads. */
const LEGACY_GLOBAL = Symbol.for("undici.globalDispatcher.1");
/**
* Chains the gateway in front of the current global dispatcher (docs/adr/0001).
* A dispatcher installed after it (dsh-http-proxy's, for one) is noticed by
* `check` and put downstream, so the user's proxy policy still applies.
*/
function installGateway(engine, options = {}) {
	const logger = options.logger === void 0 ? void 0 : quiet(options.logger);
	let downstream = unwrapDisposed(getGlobalDispatcher());
	if (isClosed(downstream)) {
		logger?.warn("dsh-glassgate: the global dispatcher was closed; installing on a fresh dispatcher instead");
		downstream = freshDispatcher();
	}
	const gateway = new MaskingDispatcher(downstream, engine, options);
	const slots = globalThis;
	let legacy;
	let disposed = false;
	const put = () => {
		setGlobalDispatcher(gateway);
		legacy = slots[LEGACY_GLOBAL];
	};
	put();
	const check = () => {
		if (disposed) return false;
		const current = getGlobalDispatcher();
		const legacyNow = slots[LEGACY_GLOBAL];
		if (current === gateway && legacyNow === legacy) return false;
		if (current !== gateway) gateway.adopt(unwrapDisposed(current));
		else if (legacyNow instanceof Dispatcher || typeof legacyNow?.dispatch === "function") gateway.adopt(unwrapDisposed(legacyNow));
		put();
		logger?.warn("dsh-glassgate: another dispatcher replaced the gateway; chained it downstream and reinstalled");
		return true;
	};
	gateway.heal = () => {
		if (getGlobalDispatcher() !== gateway) check();
	};
	const interval = options.checkIntervalMs ?? 1e3;
	const timer = interval > 0 ? setInterval(check, interval) : void 0;
	timer?.unref();
	return {
		dispatcher: gateway,
		check,
		dispose() {
			if (disposed) return;
			if (getGlobalDispatcher() === gateway) setGlobalDispatcher(gateway.handback());
			disposed = true;
			if (timer) clearInterval(timer);
			gateway.heal = void 0;
			gateway.bypass = true;
		}
	};
}
// src/gateway/outbound.ts
/** Destinations kept per list: enough for every plugin on one machine, few enough to answer in one reply. */
const MAX_HOSTS = 64;
/** Requests kept for the list under the totals: the latest ten, shown as they are, never paged. */
const MAX_RECENT = 10;
/** Paths kept per destination: the busiest, the coldest replaced when a new one arrives. */
const MAX_PATHS = 8;
/** Methods kept per destination; a method past this many is counted in `methodsOther` instead. */
const MAX_METHODS = 8;
/** Sessions given their own list; the most recently used — read or written — are the ones kept. */
const MAX_SESSIONS$1 = 16;
/**
* Destinations past `MAX_HOSTS` whose names are still kept apart, so the card
* can say how many were left out. Names past this one are still counted in
* `dropped.requests` and `dropped.bytes`, only no longer counted separately.
*/
const MAX_DROPPED = 1024;
/** The longest request target parsed; anything past it cannot change a 96-character path. */
const MAX_TARGET = 1024;
/** The longest path the list keeps, an ellipsis included. */
const MAX_PATH = 96;
/**
* The longest destination name kept, and the longest method. A DNS name stops at
* 253 characters and a method at a word; anything past these is not a name this
* list can group by, and keeping it whole would let a sender decide how much of
* the card's memory one row takes (docs/adr/0043).
*/
const MAX_HOST = 253;
const MAX_METHOD = 16;
/** What a name past those limits is counted as: still a request, never a name of its own. */
const OTHER_HOST = "!other";
const OTHER_METHOD = "OTHER";
/**
* A path segment the list keeps as it is: a lower-case word the request path
* uses (at most 24 characters, letters, `-` and `_`), or a version such as
* `v1`. Everything else names one thing — an id, a token, a signature — and is
* replaced, so the same call groups together (docs/adr/0043). The bound is
* part of the rule: a longer run is not a word, it is a key.
*/
const WORD = /^(?:[a-z][a-z_-]{0,23}|v\d{1,3}[a-z]{0,8})$/;
/**
* Whether one path segment names something rather than being a word the path
* uses. The test is a whitelist: an unknown shape is an identifier, so a token
* that lands in a path cannot be kept by being unlike the names thought of
* (docs/adr/0008).
*/
function isIdentifier(part) {
	return part !== "" && !WORD.test(part);
}
/**
* A path as the list keeps it: no query string, no fragment, identifiers as
* `:id`, and short. The query is where a caller puts a token or a signature,
* and this list is not a place to keep one (docs/adr/0008).
*/
function pathOf(target) {
	const whole = target.split(/[?#]/)[0] ?? "";
	let cut = whole;
	if (whole.length > MAX_TARGET) {
		const kept = whole.slice(0, MAX_TARGET);
		const end = kept.lastIndexOf("/");
		cut = end > 0 ? kept.slice(0, end) : "";
	}
	let raw;
	if (!cut.includes("/")) raw = cut;
	else try {
		raw = new URL(cut, "http://target.invalid").pathname;
	} catch {
		raw = cut;
	}
	const path = (raw.startsWith("/") ? raw : `/${raw}`).split("/").map((part) => isIdentifier(part) ? ":id" : part).join("/");
	return path.length <= MAX_PATH ? path : `${path.slice(0, 95)}…`;
}
/**
* The destinations this process has opened, and how each request was handled.
* One instance per process, handed to the dispatcher and read by the card.
*/
var OutboundTracker = class {
	#all = new Bucket();
	#sessions = /* @__PURE__ */ new Map();
	/** When this list was made, which is what an empty session list names: it has no first request yet. */
	#born = (/* @__PURE__ */ new Date()).toISOString();
	/**
	* Notes one request about to be dispatched and hands back the way to say how
	* it went. A request a session started is counted here and in that session's
	* own list, so both read the same wins.
	*/
	begin(request) {
		const session = currentSession();
		const host = request.host.toLowerCase();
		const method = request.method.toUpperCase();
		const noted = {
			at: (/* @__PURE__ */ new Date()).toISOString(),
			host: host.length <= MAX_HOST ? host : OTHER_HOST,
			method: method.length <= MAX_METHOD ? method : OTHER_METHOD,
			path: pathOf(request.path),
			bytes: Number.isSafeInteger(request.bytes) && request.bytes > 0 ? request.bytes : 0
		};
		const entries = [this.#all.begin(noted)];
		if (session !== void 0 && session !== "") entries.push(this.#forSession(session).begin(noted));
		return { verdict: (value) => {
			for (const entry of entries) entry.verdict(value);
		} };
	}
	/**
	* What the card reads: the process's own list, or one session's when
	* `session` is named. A session with nothing noted yet reads as an empty
	* list, not as the process's, and reading one keeps it for later reads.
	*/
	snapshot(session) {
		if (session === void 0 || session === "") return this.#all.snapshot();
		const bucket = this.#sessions.get(session);
		if (bucket === void 0) return {
			since: this.#born,
			requests: 0,
			hosts: [],
			recent: [],
			dropped: {
				hosts: 0,
				requests: 0,
				bytes: 0,
				capped: false
			}
		};
		this.#sessions.delete(session);
		this.#sessions.set(session, bucket);
		return bucket.snapshot();
	}
	/** One session's own list, made on first use and kept most-recently-used last so the evicted one is the least read. */
	#forSession(session) {
		const had = this.#sessions.get(session);
		if (had !== void 0) {
			this.#sessions.delete(session);
			this.#sessions.set(session, had);
			return had;
		}
		if (this.#sessions.size >= MAX_SESSIONS$1) {
			const oldest = this.#sessions.keys().next();
			if (!oldest.done) this.#sessions.delete(oldest.value);
		}
		const fresh = new Bucket();
		this.#sessions.set(session, fresh);
		return fresh;
	}
};
/** One list: the process's, or one session's. The same caps and the same shape. */
var Bucket = class {
	#hosts = /* @__PURE__ */ new Map();
	#dropped = /* @__PURE__ */ new Set();
	#recent = [];
	#born = (/* @__PURE__ */ new Date()).toISOString();
	#first;
	#requests = 0;
	#droppedRequests = 0;
	#droppedBytes = 0;
	/** Whether distinct destinations past `MAX_DROPPED` stopped being counted, so the number is a floor. */
	#droppedCapped = false;
	get since() {
		return this.#first ?? this.#born;
	}
	begin(noted) {
		const { at, host, method, path, bytes } = noted;
		this.#first ??= at;
		this.#requests++;
		const row = this.#rowFor(host, bytes, at);
		const recent = {
			at,
			host,
			method,
			path,
			verdict: "passed"
		};
		this.#recent.unshift(recent);
		if (this.#recent.length > MAX_RECENT) this.#recent.pop();
		if (row === void 0) {
			let settled = false;
			return { verdict: (value) => {
				if (settled) return;
				settled = true;
				recent.verdict = value;
			} };
		}
		this.#countMethod(row, method);
		this.#countPath(row, method, path);
		row.verdicts.passed++;
		let previous = "passed";
		let settled = false;
		return { verdict: (value) => {
			if (settled) return;
			settled = true;
			row.verdicts[previous] = Math.max(0, row.verdicts[previous] - 1);
			row.verdicts[value]++;
			recent.verdict = value;
			previous = value;
		} };
	}
	snapshot() {
		const hosts = [...this.#hosts.values()].map((row) => ({
			...row,
			methods: { ...row.methods },
			verdicts: { ...row.verdicts },
			paths: row.paths.map((p) => ({ ...p })).sort((a, b) => b.n - a.n)
		})).sort((a, b) => b.n - a.n);
		return {
			since: this.since,
			requests: this.#requests,
			hosts,
			recent: this.#recent.map((row) => ({ ...row })),
			dropped: {
				hosts: this.#dropped.size,
				requests: this.#droppedRequests,
				bytes: this.#droppedBytes,
				capped: this.#droppedCapped
			}
		};
	}
	/** The row `host` counts into, or undefined when the table is full: what it then sends still counts in `dropped`. */
	#rowFor(host, bytes, at) {
		const had = this.#hosts.get(host);
		if (had !== void 0) {
			had.n++;
			had.bytes += bytes;
			had.lastAt = at;
			return had;
		}
		if (this.#hosts.size >= MAX_HOSTS) {
			if (!this.#dropped.has(host)) {
				if (this.#dropped.size < MAX_DROPPED) this.#dropped.add(host);
				else this.#droppedCapped = true;
			}
			this.#droppedRequests++;
			this.#droppedBytes += bytes;
			return;
		}
		const fresh = {
			host,
			n: 1,
			bytes,
			firstAt: at,
			lastAt: at,
			methods: {},
			methodsOther: 0,
			verdicts: {
				masked: 0,
				egress: 0,
				stream: 0,
				passed: 0,
				refused: 0
			},
			paths: []
		};
		this.#hosts.set(host, fresh);
		return fresh;
	}
	#countMethod(row, method) {
		const had = row.methods[method];
		if (had !== void 0) {
			row.methods[method] = had + 1;
			return;
		}
		if (Object.keys(row.methods).length >= MAX_METHODS) {
			row.methodsOther++;
			return;
		}
		row.methods[method] = 1;
	}
	#countPath(row, method, path) {
		const seen = row.paths.find((p) => p.method === method && p.path === path);
		if (seen !== void 0) {
			seen.n++;
			return;
		}
		if (row.paths.length < MAX_PATHS) {
			row.paths.push({
				method,
				path,
				n: 1
			});
			return;
		}
		let coldest = 0;
		for (let i = 1; i < row.paths.length; i++) if (row.paths[i].n < row.paths[coldest].n) coldest = i;
		row.paths[coldest] = {
			method,
			path,
			n: 1
		};
	}
};
// src/gateway/paths.ts
/** The directory the plugin keeps its data in, under an instance's profile. */
const PLUGIN_DIR = "dsh-glassgate";
/**
* The plugin's on-disk state root, the first of: `DSH_PRIVACY_GATEWAY_HOME`
* when it is set, the running instance's own directory
* (`<profile>/plugin-data/dsh-glassgate`), or `~/.dsh/privacy-gateway`
* for a run that has no profile. It holds the HMAC key (`redact.key`), the
* masking records (`masking/`) and the session switches (`sessions.json`).
*
* The instance's own directory keeps two instances on one machine from writing
* each other's key, records and session list (docs/adr/0027). The env is read
* lazily so a test that sets it after import still gets the redirect.
*/
function stateDir(instance) {
	const configured = process.env.DSH_PRIVACY_GATEWAY_HOME?.trim();
	if (configured) return configured;
	const dir = instance?.dir?.trim();
	if (dir) return join(dir, "plugin-data", PLUGIN_DIR);
	return join(homedir(), ".dsh", "privacy-gateway");
}
// src/gateway/query.ts
/**
* The history query behind the card (docs/adr/0039): the latest records in
* memory answer the card's own list, but a count on the card covers every day
* on disk, and the record it came from may be far past the memory's reach. A
* query therefore reads the day files, a slice at a time, and answers from a
* frozen snapshot.
*
* Three rules shape the code:
*
* - A scan that runs out of its time slice keeps its place and can be resumed;
*   it never starts over, or an early record on a slow disk is unreachable.
* - A published snapshot never changes. A resumed scan produces a new one, so
*   a page cursor keeps meaning what it meant when it was handed out.
* - The model's own text is never a key, a label or a locator. Rows are found
*   by file and line, and a row is only shown after its line is read again and
*   its fingerprint matches, so a rewritten file cannot hand out another row.
*/
/** The default caps; every one of them is a proposal to measure (docs/adr/0039). */
const DEFAULT_SLICE_MS = 1e4;
const DEFAULT_MAX_CANDIDATES = 1e5;
const DEFAULT_MAX_KEYS = 1e5;
const DEFAULT_TTL_MS = 3e5;
const DEFAULT_MAX_LIVE = 4;
const READ_CHUNK = 1 << 20;
/** The fewest lines a slice reads before it looks at its budget. */
const MIN_LINES = 200;
/** The page size a query gets when it asks for none: the records list's default. */
const DEFAULT_LIMIT = 20;
/** The line's fingerprint: enough to tell one row from another, not the row. */
function printOf(line) {
	return createHash("sha256").update(line).digest("hex").slice(0, 16);
}
/**
* The ref the next row of this build gets: the build it came from and its place
* in it. A ref names one row for as long as the host holds the snapshots it
* belongs to, so a page kept from one query cannot be opened as the row of
* another that happens to sit at the same place (docs/adr/0039).
*/
function nextRef(build) {
	return `${build.id}:r${build.rows.length}`;
}
/** An option the caller gave, or the default when it is not a usable number; a count of nothing is one. */
function atLeastOne(value, fallback) {
	return typeof value === "number" && Number.isFinite(value) ? Math.max(1, Math.floor(value)) : fallback;
}
/** The events a query narrows by. */
const EVENTS$1 = /* @__PURE__ */ new Set([
	"all",
	"anomalies",
	"unmapped",
	"exfil",
	"failed"
]);
function isDay$1(value) {
	if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const [y, m, d] = value.split("-").map(Number);
	const at = new Date(Date.UTC(y, m - 1, d));
	return at.getUTCFullYear() === y && at.getUTCMonth() === m - 1 && at.getUTCDate() === d;
}
/** The label a row shows for where it came from. */
function fromOf(row) {
	return [row.workspace, row.title ?? row.session].filter((x) => typeof x === "string" && x !== "").join(" · ");
}
function summaryOf(row, ref) {
	return {
		ref,
		...row.key !== void 0 ? { key: row.key } : {},
		time: row.time,
		...row.turn !== void 0 && row.step !== void 0 ? {
			turn: row.turn,
			step: row.step
		} : {},
		...row.model !== void 0 ? { model: row.model } : {},
		host: row.host,
		from: fromOf(row),
		...row.layer !== void 0 ? { layer: row.layer } : {},
		n: row.n,
		restored: row.restored,
		unmapped: row.unmapped,
		exfil: row.exfil ?? 0,
		failed: row.failed === true,
		...row.images !== void 0 ? { images: row.images } : {},
		evidence: row.unknown !== void 0 && row.unknown.length > 0 ? "kept" : row.unmapped > 0 ? "unknown" : "none"
	};
}
/** Whether a row is one the query is looking for. */
function matches(row, event) {
	if (event === "all") return true;
	if (event === "anomalies") return row.unmapped > 0 || (row.exfil ?? 0) > 0 || row.failed === true;
	if (event === "unmapped") return row.unmapped > 0;
	if (event === "exfil") return (row.exfil ?? 0) > 0;
	return row.failed === true;
}
/**
* Reads one day file's lines with the byte each starts at, a chunk at a time,
* so a big day costs one buffer and not the whole file. The last line of a
* file a crash cut short is read as a line and then rejected by the decoder.
*/
async function* lines(file, from, active) {
	const handle = await open(file, "r");
	try {
		if (!active()) return;
		const buffer = Buffer.allocUnsafe(READ_CHUNK);
		let offset = from;
		let start = from;
		let rest = "";
		for (;;) {
			if (!active()) return;
			const { bytesRead } = await handle.read(buffer, 0, READ_CHUNK, offset);
			if (!active()) return;
			if (bytesRead === 0) break;
			offset += bytesRead;
			rest += buffer.toString("utf8", 0, bytesRead);
			let cut = rest.indexOf("\n");
			while (cut >= 0) {
				yield {
					offset: start,
					line: rest.slice(0, cut)
				};
				start += cut + 1;
				rest = rest.slice(cut + 1);
				cut = rest.indexOf("\n");
			}
		}
		if (rest !== "") yield {
			offset: start,
			line: rest
		};
	} finally {
		await handle.close();
	}
}
/**
* The history queries of one host (docs/adr/0039). A build is resumable and a
* snapshot is frozen; the two are separate objects on purpose, so a page
* cursor keeps its meaning while a scan goes on.
*/
var QueryEngine = class {
	#o;
	#builds = /* @__PURE__ */ new Map();
	#snapshots = /* @__PURE__ */ new Map();
	/**
	* Names this host's queries. A page kept from before a remount or a restart
	* must not name a row of the new host by accident, so no two hosts share a
	* query number (docs/adr/0039).
	*/
	#tag = randomUUID().replace(/-/g, "").slice(0, 6);
	#seq = 0;
	#snapSeq = 0;
	#disposed = false;
	#disposing;
	#pending = /* @__PURE__ */ new Set();
	constructor(options) {
		this.#o = {
			store: options.store,
			sliceMs: options.sliceMs ?? DEFAULT_SLICE_MS,
			maxCandidates: options.maxCandidates ?? DEFAULT_MAX_CANDIDATES,
			maxKeys: options.maxKeys ?? DEFAULT_MAX_KEYS,
			ttlMs: atLeastOne(options.ttlMs, DEFAULT_TTL_MS),
			maxLive: atLeastOne(options.maxLive, DEFAULT_MAX_LIVE),
			detectionOn: options.detectionOn,
			project: options.project,
			now: options.now ?? (() => /* @__PURE__ */ new Date()),
			timeZone: options.timeZone ?? "Asia/Shanghai"
		};
	}
	/** The mode the caller asked for, answered from a build or a snapshot. */
	run(mode) {
		return this.#track(async () => {
			const reply = await this.#run(mode);
			if (this.#disposed || (reply.status === "paused" || reply.status === "building") && !this.#builds.has(reply.queryId)) return this.#expired();
			return reply;
		});
	}
	async #run(mode) {
		if (this.#disposed) return this.#expired();
		this.#expire();
		if (mode.mode === "start") return this.#start(mode);
		if (mode.mode === "page") return this.#page(mode);
		const build = this.#builds.get(mode.queryId);
		if (!build) return this.#expired();
		build.expiresAt = this.#o.now().getTime() + this.#o.ttlMs;
		if (mode.mode === "poll") return this.#state(build);
		if (mode.mode === "cancel") {
			this.#drop(build.id);
			await build.flight;
			return {
				status: "error",
				code: "UNSUPPORTED_CAPABILITY",
				message: "cancelled"
			};
		}
		if (mode.mode === "partial") return this.#publish(build, true);
		return this.#resume(build);
	}
	/** Stops admission immediately and waits for outstanding scans and their file cleanup. */
	dispose() {
		if (this.#disposing) return this.#disposing;
		this.#disposed = true;
		for (const id of [...this.#builds.keys()]) this.#drop(id);
		this.#disposing = Promise.allSettled([...this.#pending]).then(() => {
			this.#snapshots.clear();
		});
		return this.#disposing;
	}
	/** Tracks work while it waits for the store or filesystem, so disposal can drain it. */
	#track(work) {
		const pending = work();
		this.#pending.add(pending);
		return pending.finally(() => {
			this.#pending.delete(pending);
		});
	}
	#expired() {
		return {
			status: "error",
			code: "CURSOR_EXPIRED",
			message: "this query is no longer held"
		};
	}
	#owns(build) {
		return !this.#disposed && !build.cancelled && this.#builds.get(build.id) === build;
	}
	/** Revokes ownership; an outstanding scan closes its own local handle in finally. */
	#drop(id) {
		const build = this.#builds.get(id);
		if (build === void 0) return;
		build.cancelled = true;
		this.#builds.delete(id);
	}
	#state(build) {
		if (!this.#owns(build)) return this.#expired();
		if (build.done) return this.#publish(build, false);
		if (build.stopped !== void 0 && build.page) return this.#repage(build.page, build.req.limit ?? DEFAULT_LIMIT, build.id);
		if (build.stopped !== void 0) return {
			status: "paused",
			queryId: build.id,
			scanned: build.index,
			total: build.files.length,
			canResume: false,
			reason: build.stopped
		};
		if (build.paused) return {
			status: "paused",
			queryId: build.id,
			scanned: build.index,
			total: build.files.length,
			canResume: true,
			reason: "slice"
		};
		return {
			status: "building",
			queryId: build.id,
			scanned: build.index,
			total: build.files.length,
			retryMs: 200
		};
	}
	async #start(req) {
		const limit = req.limit ?? DEFAULT_LIMIT;
		if (!isDay$1(req.from) || !isDay$1(req.to) || req.from > req.to || !Number.isSafeInteger(limit) || limit < 1 || limit > 200) return {
			status: "error",
			code: "INVALID_QUERY",
			message: "a day range and a limit of 1 to 200 are needed"
		};
		if (!EVENTS$1.has(req.event)) return {
			status: "error",
			code: "INVALID_QUERY",
			message: "an event to narrow by is needed"
		};
		if (req.session !== void 0 && (typeof req.session !== "string" || req.session === "")) return {
			status: "error",
			code: "INVALID_QUERY",
			message: "a session id is needed"
		};
		if (this.#o.store.loaded) await this.#o.store.loaded;
		if (this.#disposed) return this.#expired();
		this.#trim();
		const files = (await this.#o.store.dayFiles()).filter((d) => d >= req.from && d < req.to);
		if (this.#disposed) return this.#expired();
		const id = `q${this.#tag}-${++this.#seq}`;
		const build = {
			id,
			req: {
				...req,
				limit
			},
			files,
			index: 0,
			offset: 0,
			base: 0,
			rest: "",
			seen: /* @__PURE__ */ new Set(),
			rows: [],
			done: files.length === 0,
			paused: false,
			stamps: /* @__PURE__ */ new Map(),
			cancelled: false,
			expiresAt: this.#o.now().getTime() + this.#o.ttlMs
		};
		for (const row of this.#o.store.memoryRecords()) {
			const day = dayOf(new Date(row.time));
			if (day < req.from || day >= req.to) continue;
			if (row.key !== void 0) build.seen.add(row.key);
			if (req.session !== void 0 && row.session !== req.session) continue;
			if (!matches(row, req.event)) continue;
			const ref = nextRef(build);
			build.rows.push({
				day,
				offset: -1,
				print: "",
				ref,
				summary: summaryOf(row, ref),
				memory: row
			});
		}
		this.#builds.set(id, build);
		if (build.rows.length > this.#o.maxCandidates) {
			build.rows.length = this.#o.maxCandidates;
			build.stopped = "too-many-matches";
			return this.#state(build);
		}
		return this.#scan(build);
	}
	/** Concurrent resumes cannot race the same offsets or open a second file. */
	#scan(build) {
		if (build.flight) return build.flight;
		build.paused = false;
		const flight = this.#pump(build).finally(() => {
			if (build.flight === flight) build.flight = void 0;
			if (this.#owns(build)) build.expiresAt = this.#o.now().getTime() + this.#o.ttlMs;
		});
		build.flight = flight;
		return flight;
	}
	/**
	* One slice owns its file until finally. Offsets and the unread tail survive
	* a pause, but an idle query owns no descriptor. Reopening validates the file
	* identity so a replacement cannot join content from two files (docs/adr/0039).
	*/
	async #pump(build) {
		const until = this.#o.now().getTime() + this.#o.sliceMs;
		let handle;
		try {
			while (!build.done) {
				if (!this.#owns(build)) return this.#expired();
				const day = build.files[build.index];
				const path = this.#o.store.dayPath(day);
				if (path === void 0) {
					build.stopped = "unreadable";
					return this.#state(build);
				}
				if (!handle) try {
					handle = await open(path, "r");
					if (!this.#owns(build)) return this.#expired();
					const stat = await handle.stat();
					if (!this.#owns(build)) return this.#expired();
					const stamp = `${stat.dev}:${stat.ino}`;
					const previous = build.stamps.get(day);
					if (previous !== void 0 && previous !== stamp || stat.size < build.offset) {
						build.stopped = "unreadable";
						return this.#state(build);
					}
					build.stamps.set(day, stamp);
				} catch {
					build.stopped = "unreadable";
					return this.#state(build);
				}
				let cut = build.rest.indexOf("\n");
				let lines = 0;
				while (cut >= 0) {
					const line = build.rest.slice(0, cut);
					build.rest = build.rest.slice(cut + 1);
					const at = build.base;
					build.base += Buffer.byteLength(line) + 1;
					this.#take(build, day, line, at);
					if (build.stopped !== void 0) return this.#state(build);
					if (++lines >= MIN_LINES && this.#o.now().getTime() >= until) {
						build.paused = true;
						return this.#state(build);
					}
					cut = build.rest.indexOf("\n");
				}
				const buffer = Buffer.allocUnsafe(READ_CHUNK);
				let bytesRead;
				try {
					const read = await handle.read(buffer, 0, READ_CHUNK, build.offset);
					if (!this.#owns(build)) return this.#expired();
					bytesRead = read.bytesRead;
				} catch {
					build.stopped = "unreadable";
					return this.#state(build);
				}
				if (bytesRead === 0) {
					await handle.close();
					handle = void 0;
					if (!this.#owns(build)) return this.#expired();
					build.rest = "";
					build.index++;
					build.offset = 0;
					build.base = 0;
					if (build.index >= build.files.length) build.done = true;
					continue;
				}
				build.offset += bytesRead;
				build.rest += buffer.toString("utf8", 0, bytesRead);
				if (this.#o.now().getTime() >= until) {
					build.paused = true;
					return this.#state(build);
				}
			}
			return this.#publish(build, false);
		} finally {
			await handle?.close();
		}
	}
	/** One line: the winner of its key, and a candidate when it is what was asked for. */
	#take(build, day, line, offset) {
		const row = decodeRecord(line);
		if (!row) return;
		const at = `${day}#${offset}`;
		if (this.#o.store.loadedLocations().has(at)) return;
		if (row.key !== void 0) {
			if (build.seen.has(row.key)) return;
			if (build.seen.size >= this.#o.maxKeys) {
				build.stopped = "key-space";
				return;
			}
			build.seen.add(row.key);
		}
		if (build.req.session !== void 0 && row.session !== build.req.session) return;
		if (!matches(row, build.req.event)) return;
		const ref = nextRef(build);
		build.rows.push({
			day,
			offset,
			print: printOf(line),
			ref,
			summary: summaryOf(row, ref)
		});
		if (build.rows.length > this.#o.maxCandidates) {
			build.rows.pop();
			build.stopped = "too-many-matches";
		}
	}
	/** A slice is over: either the build goes on from here, or it is published. */
	async #resume(build) {
		if (build.done) return this.#publish(build, false);
		if (build.stopped !== void 0 && build.page) return this.#repage(build.page, build.req.limit ?? DEFAULT_LIMIT, build.id);
		if (build.stopped !== void 0) return {
			status: "paused",
			queryId: build.id,
			scanned: build.index,
			total: build.files.length,
			canResume: false,
			reason: build.stopped
		};
		return this.#scan(build);
	}
	/** The rows in the order the page shows them: by key, then the old rows with none. */
	#ordered(build) {
		const keyed = build.rows.filter((r) => r.summary.key !== void 0).sort((a, b) => b.summary.key - a.summary.key);
		const keyless = build.rows.filter((r) => r.summary.key === void 0).sort((a, b) => a.day < b.day ? 1 : a.day > b.day ? -1 : a.offset - b.offset);
		return [...keyed, ...keyless];
	}
	#publish(build, partial) {
		if (!this.#owns(build)) return this.#expired();
		if (partial && build.page) return this.#repage(build.page, build.req.limit ?? DEFAULT_LIMIT, build.id);
		const rows = this.#ordered(build);
		const places = /* @__PURE__ */ new Map();
		for (const row of rows) places.set(row.ref, {
			day: row.day,
			offset: row.offset,
			print: row.print,
			...row.memory ? { row: row.memory } : {}
		});
		const reasons = [];
		if (partial || build.stopped !== void 0) reasons.push(build.stopped ?? "partial");
		if ([...this.#o.store.droppedCounts()].filter(([day]) => day >= build.req.from && day < build.req.to).length > 0) reasons.push("write-gaps");
		const storage = build.files.length === 0 ? "memory-only" : this.#o.store.liveRecords().length > 0 ? "mixed" : "disk";
		const capturedAt = this.#o.now().toISOString();
		const id = `s${build.id}-${++this.#snapSeq}`;
		const page = {
			snapshotId: id,
			items: rows.map((r) => r.summary),
			matchedRequests: rows.length,
			unmappedOccurrences: rows.reduce((n, r) => n + (r.summary.unmapped ?? 0), 0),
			riskMatches: rows.reduce((n, r) => n + ((r.summary.exfil ?? 0) > 0 ? 1 : 0), 0),
			coverage: {
				storage,
				scan: reasons.length === 0 ? "ready" : "partial",
				reasons,
				detection: this.#o.detectionOn === void 0 ? "unknown" : this.#o.detectionOn() ? "on" : "off"
			},
			capturedAt,
			expiresAt: new Date(this.#o.now().getTime() + this.#o.ttlMs).toISOString(),
			timeZone: this.#o.timeZone
		};
		this.#snapshots.set(id, {
			id,
			limit: build.req.limit ?? DEFAULT_LIMIT,
			rows: page.items,
			places,
			matched: page.matchedRequests,
			unmapped: page.unmappedOccurrences,
			risk: page.riskMatches,
			coverage: page.coverage,
			capturedAt,
			expiresAt: page.expiresAt
		});
		if (partial) build.page = this.#cut(id, page, build.req.limit ?? DEFAULT_LIMIT);
		else this.#drop(build.id);
		this.#trim();
		return {
			status: page.coverage.scan === "ready" ? "ready" : "partial",
			page: this.#cut(id, page, build.req.limit ?? DEFAULT_LIMIT),
			...partial ? { queryId: build.id } : {}
		};
	}
	/**
	* A page this build already published, read again: the rows come from its
	* snapshot and the projection runs now, because a value learned since the
	* page was published must not ride out in a cached copy.
	*/
	#repage(page, limit, queryId) {
		return {
			status: "partial",
			page: this.#cut(page.snapshotId, page, limit),
			queryId
		};
	}
	/** The page a snapshot answers with, from where the last one stopped. */
	#cut(id, page, limit) {
		const rows = this.#snapshots.get(id)?.rows ?? page.items;
		const items = this.#shown(rows.slice(0, limit));
		return {
			...page,
			items,
			...rows.length > items.length ? { nextCursor: this.#cursor(id, items.length) } : {}
		};
	}
	/**
	* The rows of one page as the card may show them (docs/adr/0008): the model,
	* host and origin a row kept are projected again under the rules in force
	* now, so a value learned after the row was written is still hidden. A
	* projection that fails leaves a field it must have empty rather than raw.
	*/
	#shown(rows) {
		const project = this.#o.project;
		return rows.map((row) => ({
			...row,
			...row.model !== void 0 ? { model: project(row.model) ?? "" } : {},
			host: project(row.host) ?? "",
			from: project(row.from) ?? ""
		}));
	}
	#cursor(id, index) {
		return Buffer.from(JSON.stringify({
			s: id,
			i: index
		}), "utf8").toString("base64url");
	}
	/**
	* One page of a snapshot: a cursor says where it starts, or the reader names
	* the snapshot and the row they jumped to. Both are a slice of the rows the
	* snapshot froze, so any page costs one look-up and no scan (docs/adr/0039).
	*/
	#page(mode) {
		const byCursor = typeof mode.cursor === "string" && mode.cursor !== "";
		if (byCursor === (typeof mode.snapshotId === "string" && mode.snapshotId !== "" && typeof mode.index === "number")) return {
			status: "error",
			code: "INVALID_QUERY",
			message: "one page cursor, or one snapshot and row index, is needed"
		};
		if (mode.limit !== void 0 && (!Number.isSafeInteger(mode.limit) || mode.limit < 1 || mode.limit > 200)) return {
			status: "error",
			code: "INVALID_QUERY",
			message: `a page holds 1 to 200 rows`
		};
		let id;
		let index;
		if (byCursor) {
			const read = this.#readCursor(mode.cursor);
			if (read === void 0) return {
				status: "error",
				code: "CURSOR_EXPIRED",
				message: "this page is no longer held"
			};
			id = read.id;
			index = read.index;
		} else {
			id = mode.snapshotId;
			index = mode.index;
		}
		if (!Number.isSafeInteger(index) || index < 0) return {
			status: "error",
			code: "INVALID_QUERY",
			message: "a row index is a whole number from 0"
		};
		const snap = this.#snapshots.get(id);
		if (!snap || index > snap.rows.length) return {
			status: "error",
			code: "CURSOR_EXPIRED",
			message: "this page is no longer held"
		};
		snap.expiresAt = new Date(this.#o.now().getTime() + this.#o.ttlMs).toISOString();
		const limit = mode.limit ?? snap.limit;
		const items = this.#shown(snap.rows.slice(index, index + limit));
		const page = {
			snapshotId: snap.id,
			items,
			matchedRequests: snap.matched,
			unmappedOccurrences: snap.unmapped,
			riskMatches: snap.risk,
			coverage: snap.coverage,
			capturedAt: snap.capturedAt,
			expiresAt: snap.expiresAt,
			timeZone: this.#o.timeZone,
			...index + items.length < snap.rows.length ? { nextCursor: this.#cursor(snap.id, index + items.length) } : {}
		};
		return {
			status: snap.coverage.scan === "ready" ? "ready" : "partial",
			page
		};
	}
	/** The snapshot and row a cursor names, or undefined when it is not one this host reads. */
	#readCursor(cursor) {
		let read;
		try {
			read = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8"));
		} catch {
			return;
		}
		return typeof read.s === "string" && typeof read.i === "number" && Number.isSafeInteger(read.i) && read.i >= 0 ? {
			id: read.s,
			index: read.i
		} : void 0;
	}
	/**
	* The row a ref names, read again from its file and only if the line is the
	* one the snapshot was built from. A rewritten or truncated file answers
	* RECORD_UNAVAILABLE rather than another row (docs/adr/0039). The ref names
	* its own build (`nextRef`), so no other query's snapshot can answer for it.
	*/
	detail(ref) {
		return this.#track(async () => {
			const found = await this.#detail(ref);
			return this.#disposed ? {
				code: "RECORD_UNAVAILABLE",
				message: "this query is no longer held"
			} : found;
		});
	}
	async #detail(ref) {
		if (this.#disposed) return {
			code: "RECORD_UNAVAILABLE",
			message: "this query is no longer held"
		};
		for (const snap of this.#snapshots.values()) {
			const place = snap.places.get(ref);
			if (!place) continue;
			if (place.row) return {
				row: place.row,
				...place.row.key !== void 0 ? { key: place.row.key } : {}
			};
			const path = this.#o.store.dayPath(place.day);
			if (path === void 0) return {
				code: "RECORD_UNAVAILABLE",
				message: "this record is no longer on disk"
			};
			try {
				for await (const line of lines(path, place.offset, () => !this.#disposed)) {
					if (this.#disposed) return {
						code: "RECORD_UNAVAILABLE",
						message: "this query is no longer held"
					};
					if (line.offset !== place.offset) return {
						code: "RECORD_UNAVAILABLE",
						message: "this record has moved"
					};
					if (printOf(line.line) !== place.print) return {
						code: "SNAPSHOT_INVALIDATED",
						message: "this record has changed"
					};
					const row = decodeRecord(line.line);
					if (!row) return {
						code: "RECORD_UNAVAILABLE",
						message: "this record cannot be read"
					};
					return {
						row,
						...row.key !== void 0 ? { key: row.key } : {}
					};
				}
				return {
					code: "RECORD_UNAVAILABLE",
					message: this.#disposed ? "this query is no longer held" : "this record is no longer on disk"
				};
			} catch {
				return {
					code: "READ_FAILED",
					message: "this record could not be read"
				};
			}
		}
		return {
			code: "RECORD_UNAVAILABLE",
			message: "this record is no longer held"
		};
	}
	/** Drops what is past its time or over the cap: the oldest idle build first, then the snapshot read least recently. */
	#trim() {
		const cutoff = this.#o.now().getTime() - this.#o.ttlMs;
		for (const [id, snap] of this.#snapshots) if (Date.parse(snap.expiresAt) < cutoff || Date.parse(snap.expiresAt) <= this.#o.now().getTime()) this.#snapshots.delete(id);
		while (this.#builds.size + this.#snapshots.size > this.#o.maxLive) {
			const oldestBuild = this.#builds.keys().next();
			if (!oldestBuild.done) {
				this.#drop(oldestBuild.value);
				continue;
			}
			let leastRead;
			for (const snap of this.#snapshots.values()) if (leastRead === void 0 || snap.expiresAt < leastRead.expiresAt) leastRead = snap;
			if (leastRead === void 0) break;
			this.#snapshots.delete(leastRead.id);
		}
	}
	#expire() {
		const now = this.#o.now().getTime();
		for (const [id, snap] of this.#snapshots) if (Date.parse(snap.expiresAt) <= now) this.#snapshots.delete(id);
		for (const [id, build] of this.#builds) if (build.done || !build.flight && build.expiresAt <= now) this.#drop(id);
	}
};
// src/gateway/remote.ts
/**
* The protocol is an optional peer: the host provides it, and a host that does
* not must lose only the settings card (docs/adr/0011), never the gateway. A
* static `import` cannot be caught — one unresolvable optional package would
* fail this whole entry, and the host keeps that failure for the rest of the
* process — so it is loaded through `require`, whose failure `try` sees. Node 24
* can require a synchronous ESM graph, which this one is.
*
* A load is retried instead of remembered as a failure: installing or removing
* another plugin rewrites the profile's `node_modules` for a moment, and a
* resolution that fails inside that window must not cost the card for the rest
* of the process (the gateway keeps running either way, so nothing else would
* reveal it).
*/
let resolved;
/** The host's protocol, loaded once and kept; undefined while a load has not succeeded. */
function loadRemoteProtocol() {
	if (resolved !== void 0) return resolved;
	try {
		const loaded = createRequire(import.meta.url)("@deepseek-ai/dsh-typert-protocol");
		if (typeof loaded?.Remote === "function" && typeof loaded?.TypertRemoteService === "function") resolved = loaded;
	} catch {}
	return resolved;
}
/** One Remote method's name, in the order the card's endpoints are marked. */
const REMOTE_METHODS = [
	"overview",
	"records",
	"record",
	"vendorView",
	"providers",
	"reset",
	"sessionMasking"
];
const NAMESPACE = "privacyGateway";
/** A session id as the host makes them: up to MAX_SESSION_ID letters, digits, `_`, `.`, `:` or `-`. */
function isSessionId(id) {
	return typeof id === "string" && id.length > 0 && id.length <= 128 && /^[\w.:-]+$/.test(id);
}
function clampLimit(limit) {
	return typeof limit === "number" && Number.isFinite(limit) ? Math.min(200, Math.max(1, Math.floor(limit))) : 50;
}
/** The days a query may name, as the day files are named. */
function isDay(value) {
	return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}
/** The events a query narrows by. */
const EVENTS = /* @__PURE__ */ new Set([
	"all",
	"anomalies",
	"unmapped",
	"exfil",
	"failed"
]);
/**
* The mode a request names, or undefined when it names none this host knows.
* A mode is one shape or the other: a start carries the range, anything else
* carries the handle it goes on with, so neither can be read as the other. A
* page names one start: the cursor this host handed out, or the snapshot and
* the row a reader jumped to, never both.
*/
function parseMode(value) {
	const m = value?.mode;
	if (m === "start") {
		const req = value;
		if (!isDay(req.from) || !isDay(req.to) || req.from > req.to) return void 0;
		if (typeof req.event !== "string" || !EVENTS.has(req.event)) return void 0;
		if (req.session !== void 0 && (typeof req.session !== "string" || req.session === "" || !isSessionId(req.session))) return void 0;
		return {
			mode: "start",
			from: req.from,
			to: req.to,
			event: req.event,
			...typeof req.session === "string" ? { session: req.session } : {},
			...typeof req.limit === "number" ? { limit: req.limit } : {}
		};
	}
	if (m === "page") {
		const req = value;
		let limit;
		if (req.limit !== void 0) {
			if (typeof req.limit !== "number" || !Number.isSafeInteger(req.limit) || req.limit < 1 || req.limit > 200) return void 0;
			limit = req.limit;
		}
		const size = limit === void 0 ? {} : { limit };
		if (typeof req.cursor === "string" && req.cursor !== "") return req.snapshotId === void 0 && req.index === void 0 ? {
			mode: "page",
			cursor: req.cursor,
			...size
		} : void 0;
		if (typeof req.snapshotId === "string" && req.snapshotId !== "" && typeof req.index === "number" && Number.isSafeInteger(req.index) && req.index >= 0) return req.cursor === void 0 ? {
			mode: "page",
			snapshotId: req.snapshotId,
			index: req.index,
			...size
		} : void 0;
		return;
	}
	if (m === "poll" || m === "resume" || m === "partial" || m === "cancel") {
		const queryId = value.queryId;
		return typeof queryId === "string" && queryId !== "" ? {
			mode: m,
			queryId
		} : void 0;
	}
}
/**
* The Remote service, built against `protocol`: it must extend that package's
* own `Service` base (the Gateway reads the `typertRemote` binding off it), so
* the class is defined here and not at the top of the module, where a failed
* load would leave it extending a stand-in for good.
*/
function createPrivacyGatewayService(protocol) {
	const mark = remoteMarker(protocol);
	class PrivacyGatewayService extends protocol.TypertRemoteService {
		source;
		constructor(ctx, source) {
			super(ctx, NAMESPACE);
			this.source = source;
		}
		/** The state, the sums and the latest records; with `session`, only that session's. */
		async overview(request) {
			const session = typeof request?.session === "string" && request.session !== "" ? request.session : void 0;
			return this.source.overview(clampLimit(request?.limit), session);
		}
		/** The providers with an adapter, for the excludeProviders choice. */
		async providers() {
			return this.source.providers?.() ?? [];
		}
		/** Clears the history; the value table stays, so replies on their way are still restored. */
		async reset() {
			if (!this.source.reset) throw new Error("reset is not offered");
			return this.source.reset();
		}
		/** Turns masking on or off for one session; answers whether it is on now. */
		async sessionMasking(request) {
			const session = request?.session;
			if (!isSessionId(session) || typeof request?.on !== "boolean") throw new Error(`a session id (1–128 of A–Z, a–z, 0–9, _ . : -) and on: true|false are needed`);
			if (!this.source.setSessionMasking) throw new Error("per-session masking is not offered");
			return { on: this.source.setSessionMasking(session, request.on) };
		}
		/** One history query (docs/adr/0039); the answer says whether it is built, paused or done. */
		async records(request) {
			if (!this.source.records) throw new Error("history query is not offered");
			const mode = parseMode(request);
			if (!mode) throw new Error("a query mode and the fields it names are needed");
			return this.source.records(mode);
		}
		/** One stored row by its ref, or null when it is no longer held (docs/adr/0039). */
		async record(request) {
			if (!this.source.record) throw new Error("record detail is not offered");
			const ref = request?.ref;
			if (typeof ref !== "string" || ref === "") throw new Error("a record ref is needed");
			return this.source.record(ref);
		}
		/** One recorded request as the vendor got it, or null. */
		async vendorView(request) {
			const key = request?.key;
			if (typeof key !== "number" || !Number.isSafeInteger(key)) return null;
			return this.source.vendorView?.(key) ?? null;
		}
	}
	for (const method of REMOTE_METHODS) mark(PrivacyGatewayService, method);
	return PrivacyGatewayService;
}
/**
* Marks `overview` as a Remote method, as `@Remote('overview')` would: Node
* runs this source as it is (type stripping has no decorators), so the
* decorator is applied by hand. Its initializer records the marker on the
* prototype, which is what the Gateway's source mode reads.
*/
function remoteMarker(protocol) {
	return (cls, method) => {
		const inits = [];
		protocol.Remote(method)(cls.prototype[method], {
			kind: "method",
			name: method,
			static: false,
			private: false,
			metadata: void 0,
			access: {
				has: (o) => method in o,
				get: (o) => o[method]
			},
			addInitializer: (fn) => inits.push(fn)
		});
		const probe = Object.create(cls.prototype);
		for (const fn of inits) fn.call(probe);
	};
}
(() => {
	const protocol = loadRemoteProtocol();
	return protocol === void 0 ? void 0 : createPrivacyGatewayService(protocol);
})();
var SessionSwitches = class {
	#file;
	#logger;
	/** Insertion order is the order the sessions were turned off. */
	#off = /* @__PURE__ */ new Set();
	/** Choices whose write failed, by session and value: a later save must not drop them. */
	#unsaved = /* @__PURE__ */ new Map();
	constructor(options = {}) {
		this.#file = options.file;
		this.#logger = options.logger;
		if (this.#file) this.#load(this.#file);
	}
	/** Whether masking is off for `session`; a call without a session is never off. */
	isOff(session) {
		return session !== void 0 && session !== "" && this.#off.has(session);
	}
	/** Turns masking for `session` on or off; true when that changed anything. */
	set(session, on) {
		if (session === "") return false;
		if (on === !this.#off.has(session)) return false;
		apply$2(this.#off, session, on);
		this.#save(session, on);
		return true;
	}
	/** How many sessions have masking off. */
	get size() {
		return this.#off.size;
	}
	#load(file) {
		const ids = this.#read(file);
		if (ids) for (const id of ids) this.#off.add(id);
	}
	/** The sessions listed in `file`; undefined when it cannot be read or is not the list. */
	#read(file) {
		let raw;
		try {
			raw = readFileSync(file, "utf8");
		} catch (err) {
			if (err.code !== "ENOENT") this.#logger?.warn(`dsh-glassgate: could not read ${file}`, err);
			return err.code === "ENOENT" ? [] : void 0;
		}
		try {
			const parsed = JSON.parse(raw);
			return (Array.isArray(parsed?.off) ? parsed.off : []).slice(-1e3).filter((id) => typeof id === "string" && id !== "");
		} catch (err) {
			this.#logger?.warn(`dsh-glassgate: ${file} is not valid JSON; every session is masked`, err);
			return;
		}
	}
	/**
	* Writes the one change just made. Another dsh process may have saved its
	* own choices since this one read the file: the file is read again and only
	* this change applied to it, so a session another process turned back on
	* is not turned off again by this one's older copy. A choice this process
	* could not write earlier is applied too: it is still the user's, and the
	* next successful save carries it to the file. The merged list is this
	* process's from then on.
	*/
	#save(session, on) {
		const file = this.#file;
		if (!file) return;
		const tmp = `${file}.${process.pid}.tmp`;
		try {
			const onDisk = this.#read(file);
			if (onDisk) {
				const merged = new Set(onDisk);
				for (const [id, state] of this.#unsaved) if (id !== session) apply$2(merged, id, state);
				apply$2(merged, session, on);
				this.#off.clear();
				for (const id of merged) this.#off.add(id);
			}
			mkdirSync(dirname(file), {
				recursive: true,
				mode: 448
			});
			writeFileSync(tmp, `${JSON.stringify({ off: [...this.#off] })}\n`, { mode: 384 });
			renameSync(tmp, file);
			this.#unsaved.clear();
		} catch (err) {
			rmSync(tmp, { force: true });
			this.#unsaved.set(session, on);
			this.#logger?.warn(`dsh-glassgate: could not save ${file}; the choice holds for this run and goes in with the next save`, err);
		}
	}
};
/** `off` with `session` turned on (taken out) or off (put last), the oldest dropped past the cap. */
function apply$2(off, session, on) {
	if (on) {
		off.delete(session);
		return;
	}
	off.add(session);
	for (const old of off) {
		if (off.size <= 1e3) break;
		off.delete(old);
	}
}
/** A session's id, when the subject of a `session/event` names one. */
function idOf(session) {
	const id = session?.id;
	return typeof id === "string" && id !== "" ? id : void 0;
}
/** The turn and step a `step/start` names; undefined for any other entry, or one that names neither. */
function stepOf(event) {
	const e = event;
	if (e?.type !== "step/start") return void 0;
	const data = e.data;
	const turn = data?.turn;
	const step = data?.step;
	if (typeof turn !== "number" || !Number.isSafeInteger(turn) || turn < 1) return void 0;
	if (typeof step !== "number" || !Number.isSafeInteger(step) || step < 1) return void 0;
	return {
		turn,
		step
	};
}
/**
* The turn and step each session is at, read from the host's session log. A
* step stays until the next one starts, so a call the agent makes between
* steps (a compaction, a title) is recorded as the step nearest it.
*/
var StepBook = class {
	/** One entry a session, in the order they were last spoken for. */
	#by = /* @__PURE__ */ new Map();
	/** Reads one `session/event` into the book; every entry but a `step/start` leaves it as it is. */
	observe(session, event) {
		const id = idOf(session);
		const at = stepOf(event);
		if (id === void 0 || at === void 0) return;
		this.#by.delete(id);
		this.#by.set(id, at);
		if (this.#by.size > 500) {
			const oldest = this.#by.keys().next();
			if (!oldest.done) this.#by.delete(oldest.value);
		}
	}
	/** Where `session` was at its last `step/start`; undefined for one the book never read one for. */
	at(session) {
		return this.#by.get(session);
	}
	clear() {
		this.#by.clear();
	}
};
// src/gateway/stream.ts
/**
* The llm/stream half of the gateway. It masks a structured request before
* the provider adapter serializes it and, only when restoreLog was on for the
* request, restores placeholders in the reply before the host consumes it.
*/
/**
* A structured request this half does not know how to read. The gateway is
* fail closed (docs/adr/0005): a shape it cannot walk might carry a value in a
* place it would leave as it is, so the call is not sent at all.
*/
var UnhandledShape = class extends Error {
	constructor(what) {
		super(`llm/stream request has ${what}, which this gateway cannot mask`);
		this.name = "UnhandledShape";
	}
};
const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function infoOf(route, session) {
	return {
		host: route,
		path: "llm/stream",
		layer: "stream",
		...session ? { session } : {}
	};
}
function hostMessage(message) {
	return message.role === "system" || message.role === "developer";
}
/**
* Masks every supported string without mutating the request. Unchanged
* messages, blocks, arrays and tools keep their identities; a warning alone
* does not force a copy. Masking errors, and a shape this half cannot read,
* are recorded and fail the request.
*/
function maskStructuredRequest(engine, options, route, session, what) {
	const started = performance.now();
	const info = infoOf(route, session);
	const model = typeof options.model === "string" ? options.model : void 0;
	const images = countImages(options);
	let n = 0;
	let warned = 0;
	const hits = [];
	const accumulate = (r) => {
		if (r === null) return void 0;
		n += r.n;
		warned += r.warned;
		hits.push(...r.hits);
		return r.text;
	};
	const maskText = (raw, at, env = false, tool = false) => accumulate(engine.maskStructuredText(raw, {
		at,
		env,
		tool
	}));
	const maskArgs = (raw, at) => accumulate(engine.maskStructuredJSON(raw, { at }));
	let nextMessages;
	let nextSystem;
	let nextTools;
	let nextToolHistory;
	let nextStop;
	let stopMasked = false;
	try {
		const walkBlocks = (blocks, path, env) => {
			let touched = false;
			const out = blocks.map((block, i) => {
				if (!isObject(block)) throw new UnhandledShape(`a block that is not an object (${path}.${i})`);
				const at = `${path}.${i}`;
				if (block.type === "tool-result") {
					const content = block.content;
					if (typeof content === "string") {
						if (content === "") return block;
						const next = maskText(content, placeOf(options, `${at}.content`), env);
						if (next === void 0 || next === content) return block;
						touched = true;
						return {
							...block,
							content: next
						};
					}
					if (Array.isArray(content)) {
						const next = walkBlocks(content, `${at}.content`, env);
						if (next === content) return block;
						touched = true;
						return {
							...block,
							content: next
						};
					}
					throw new UnhandledShape("a tool result whose content is neither text nor a block array");
				}
				if (block.type !== "text" && block.type !== "reasoning" && block.type !== "tool-call") return block;
				const raw = block.type === "tool-call" ? block.arguments : block.text;
				if (raw === void 0) return block;
				if (typeof raw !== "string") throw new UnhandledShape(`a ${block.type} block whose payload is not text`);
				if (raw === "") return block;
				const next = block.type === "tool-call" ? maskArgs(raw, placeOf(options, `${at}.arguments`)) : maskText(raw, placeOf(options, `${at}.text`), env);
				if (next === void 0 || next === raw) return block;
				touched = true;
				return block.type === "tool-call" ? {
					...block,
					arguments: next
				} : {
					...block,
					text: next
				};
			});
			return touched ? out : blocks;
		};
		/**
		* Masks the strings of a tool's parameter schema, as the dispatcher masks
		* that body while protectTools is off. Keys stay: maskKeys reads the wire
		* JSON, which this half never sees (docs/adr/0040).
		*/
		const maskSchema = (node, path) => {
			if (typeof node === "string") {
				if (node === "") return {
					value: node,
					changed: false
				};
				const next = maskText(node, placeOf(options, path), false, true);
				return next === void 0 || next === node ? {
					value: node,
					changed: false
				} : {
					value: next,
					changed: true
				};
			}
			if (Array.isArray(node)) {
				let changed = false;
				const out = node.map((item, i) => {
					const masked = maskSchema(item, `${path}.${i}`);
					if (masked.changed) changed = true;
					return masked.value;
				});
				return {
					value: changed ? out : node,
					changed
				};
			}
			if (isObject(node)) {
				let changed = false;
				const out = {};
				for (const [key, value] of Object.entries(node)) {
					const masked = maskSchema(value, `${path}.${key}`);
					if (masked.changed) changed = true;
					out[key] = masked.value;
				}
				return {
					value: changed ? out : node,
					changed
				};
			}
			return {
				value: node,
				changed: false
			};
		};
		/** One tool definition: its description, and the schema of its parameters while protectTools is off. */
		const maskTool = (tool, path) => {
			if (!isObject(tool)) throw new UnhandledShape(`a tool that is not an object (${path})`);
			let next;
			if (typeof tool.description === "string" && tool.description !== "") {
				const masked = maskText(tool.description, placeOf(options, `${path}.description`), false, true);
				if (masked !== void 0 && masked !== tool.description) next = {
					...tool,
					description: masked
				};
			}
			if (isObject(tool.parameters)) {
				const masked = maskSchema(tool.parameters, `${path}.parameters`);
				if (masked.changed) next = {
					...next ?? tool,
					parameters: masked.value
				};
			}
			return next ?? tool;
		};
		const messages = options.messages;
		if (messages !== void 0 && !Array.isArray(messages)) throw new UnhandledShape("messages that are not an array");
		if (Array.isArray(messages)) {
			let touched = false;
			const out = messages.map((message, i) => {
				if (!isObject(message)) throw new UnhandledShape(`a message that is not an object (messages.${i})`);
				const content = message.content;
				const env = hostMessage(message);
				if (typeof content === "string") {
					if (content === "") return message;
					const next = maskText(content, placeOf(options, `messages.${i}.content`), env);
					if (next === void 0 || next === content) return message;
					touched = true;
					return {
						...message,
						content: next
					};
				}
				if (Array.isArray(content)) {
					const next = walkBlocks(content, `messages.${i}.content`, env);
					if (next === content) return message;
					touched = true;
					return {
						...message,
						content: next
					};
				}
				if (content === void 0) return message;
				throw new UnhandledShape(`a message whose content is neither text nor a block array (messages.${i})`);
			});
			if (touched) nextMessages = out;
		}
		const system = options.system;
		if (system !== void 0) {
			if (typeof system === "string") {
				if (system !== "") {
					const next = maskText(system, placeOf(options, "system"), true);
					if (next !== void 0 && next !== system) nextSystem = next;
				}
			} else if (Array.isArray(system)) {
				const next = walkBlocks(system, "system", true);
				if (next !== system) nextSystem = next;
			} else throw new UnhandledShape("a system prompt that is neither text nor a block array");
		}
		if (options.tools !== void 0 && !Array.isArray(options.tools)) throw new UnhandledShape("tools that are not an array");
		if (Array.isArray(options.tools)) {
			let touched = false;
			const out = options.tools.map((tool, i) => {
				const next = maskTool(tool, `tools.${i}`);
				if (next !== tool) touched = true;
				return next;
			});
			if (touched) nextTools = out;
		}
		const history = options.toolHistory;
		if (history !== void 0) {
			if (!isObject(history)) throw new UnhandledShape("a toolHistory that is not an object");
			const declared = history.tools;
			const updates = history.updates;
			if (!Array.isArray(declared)) throw new UnhandledShape("a toolHistory whose tools are not an array");
			if (!Array.isArray(updates)) throw new UnhandledShape("a toolHistory whose updates are not an array");
			let touched = false;
			const outTools = declared.map((tool, i) => {
				const next = maskTool(tool, `toolHistory.tools.${i}`);
				if (next !== tool) touched = true;
				return next;
			});
			const outUpdates = updates.map((update, i) => {
				if (!isObject(update)) throw new UnhandledShape(`a toolHistory update that is not an object (updates.${i})`);
				const additions = update.additions;
				if (!Array.isArray(additions)) throw new UnhandledShape(`a toolHistory update whose additions are not an array (updates.${i})`);
				let changed = false;
				const outAdditions = additions.map((tool, k) => {
					const next = maskTool(tool, `toolHistory.updates.${i}.additions.${k}`);
					if (next !== tool) changed = true;
					return next;
				});
				if (!changed) return update;
				touched = true;
				return {
					...update,
					additions: outAdditions
				};
			});
			if (touched) nextToolHistory = {
				...history,
				tools: outTools,
				updates: outUpdates
			};
		}
		if (options.stop !== void 0 && !Array.isArray(options.stop)) throw new UnhandledShape("stop that is not an array");
		if (Array.isArray(options.stop)) {
			let touched = false;
			const out = options.stop.map((entry, i) => {
				if (typeof entry !== "string" || entry === "") return entry;
				const next = maskText(entry, placeOf(options, `stop.${i}`));
				if (next === void 0 || next === entry) return entry;
				touched = true;
				return next;
			});
			if (touched) {
				nextStop = out;
				stopMasked = true;
			}
		}
	} catch (err) {
		engine.recordStructuredRequest({
			info,
			what,
			model,
			session,
			n,
			warned,
			hits,
			images,
			started,
			failed: true
		});
		throw err;
	}
	const changed = nextMessages !== void 0 || nextSystem !== void 0 || nextTools !== void 0 || nextToolHistory !== void 0 || nextStop !== void 0;
	const request = changed ? {
		...options,
		...nextMessages !== void 0 ? { messages: nextMessages } : {},
		...nextSystem !== void 0 ? { system: nextSystem } : {},
		...nextTools !== void 0 ? { tools: nextTools } : {},
		...nextToolHistory !== void 0 ? { toolHistory: nextToolHistory } : {},
		...nextStop !== void 0 ? { stop: nextStop } : {}
	} : options;
	const exchange = engine.recordStructuredRequest({
		info,
		what,
		model,
		session,
		n,
		warned,
		hits,
		images,
		started
	});
	return {
		request,
		changed,
		restorer: exchange.restorer,
		tally: exchange.tally,
		restoring: exchange.restoring,
		stopMasked,
		finish: exchange.finish
	};
}
const MASKED_REQUESTS = /* @__PURE__ */ new WeakSet();
/** Marks a masked copy so its re-entry through the waterfall is not masked again. */
function markMaskedRequest(request) {
	MASKED_REQUESTS.add(request);
	return request;
}
function isMaskedRequest(request) {
	return typeof request === "object" && request !== null && MASKED_REQUESTS.has(request);
}
/**
* Restores text and reasoning incrementally, then restores each assembled
* block authoritatively. A live delta is counted in a tally of its own and
* merged into the request's only where no block ever closes that index, so
* one placeholder in a reply counts once (docs/adr/0040). Tool arguments are
* judged and restored at block-end, before the tool executor reads them; a
* call that only ever arrives as deltas is closed here, for the host would
* otherwise assemble it from the placeholders. Held text is released before a
* terminal chunk or normal EOF. Cancellation and errors discard it, finish
* the request immediately, and never yield from cleanup; restoreLog off is a
* strict pass-through.
*/
function restoreWireStream(source, exchange) {
	return (async function* () {
		let complete = false;
		if (!exchange.restoring) {
			try {
				for await (const chunk of source) yield chunk;
				complete = true;
			} finally {
				exchange.finish(!complete);
			}
			return;
		}
		const { restorer, tally } = exchange;
		const kinds = /* @__PURE__ */ new Map();
		const held = /* @__PURE__ */ new Map();
		/** What each index's live text put back, kept apart until a block says whether it counts. */
		const live = /* @__PURE__ */ new Map();
		/** Tool calls whose deltas no block has closed yet. */
		const open = /* @__PURE__ */ new Map();
		const liveTally = (index) => {
			let t = live.get(index);
			if (t === void 0) {
				t = newTally();
				live.set(index, t);
			}
			return t;
		};
		const take = (index) => {
			const kind = kinds.get(index);
			const text = held.get(index);
			kinds.delete(index);
			held.delete(index);
			if (kind === void 0 || text === void 0) return void 0;
			return {
				kind,
				text
			};
		};
		const drain = function* () {
			for (const [index] of [...held]) {
				const tail = take(index);
				if (tail === void 0 || tail.text === "") continue;
				const text = restorer.restoreText(tail.text, false, liveTally(index), false);
				yield {
					type: tail.kind,
					index,
					text
				};
			}
		};
		/**
		* Closes the tool calls that only ever arrived as deltas. The host's
		* assembler takes a block over the deltas it accumulated, so this is what
		* the executor reads; a call it cannot name is not sent on at all.
		*/
		const closeOpen = function* () {
			for (const [index, call] of [...open].sort((a, b) => a[0] - b[0])) {
				open.delete(index);
				if (call.args === "") continue;
				const name = typeof call.name === "string" ? call.name : "";
				if (restorer.restoreText(call.args, true, newTally(), true) === call.args && !hasPlaceholder(call.args)) continue;
				if (name === "") throw new UnhandledShape("a tool call that only arrived as deltas and cannot be named");
				const args = restorer.restoreTool(call.args, tally);
				yield {
					type: "block-end",
					index,
					block: {
						type: "tool-call",
						id: typeof call.id === "string" ? call.id : "",
						name,
						arguments: args
					}
				};
			}
		};
		/** Keeps what the live text put back where no block ever counted it. */
		const settle = () => {
			for (const t of live.values()) mergeTally(tally, t);
			live.clear();
		};
		try {
			for await (const chunk of source) switch (chunk.type) {
				case "text-delta":
				case "reasoning-delta": {
					const c = chunk;
					if (!kinds.has(c.index)) {
						kinds.set(c.index, c.type);
						held.set(c.index, "");
					}
					const buf = (held.get(c.index) ?? "") + c.text;
					const n = restorer.partialTail(buf);
					const ready = n > 0 ? buf.slice(0, buf.length - n) : buf;
					held.set(c.index, buf.slice(buf.length - n));
					if (ready === "") continue;
					const text = restorer.restoreText(ready, false, liveTally(c.index), false);
					yield text === ready && ready === c.text ? chunk : {
						...chunk,
						text
					};
					continue;
				}
				case "tool-call-delta": {
					const c = chunk;
					const call = open.get(c.index) ?? {
						id: c.id,
						name: c.name,
						args: ""
					};
					if (c.id !== void 0) call.id = c.id;
					if (c.name !== void 0) call.name = c.name;
					call.args += typeof c.argumentsDelta === "string" ? c.argumentsDelta : "";
					open.set(c.index, call);
					yield chunk;
					continue;
				}
				case "block-end": {
					const c = chunk;
					const tail = take(c.index);
					if (tail !== void 0 && tail.text !== "") {
						const text = restorer.restoreText(tail.text, false, liveTally(c.index), false);
						yield {
							type: tail.kind,
							index: c.index,
							text
						};
					}
					live.delete(c.index);
					open.delete(c.index);
					const block = c.block;
					if (isObject(block) && (block.type === "text" || block.type === "reasoning") && typeof block.text === "string") {
						const whole = restorer.restoreText(block.text, false, tally, false);
						yield whole === block.text ? chunk : {
							...c,
							block: {
								...block,
								text: whole
							}
						};
						continue;
					}
					if (isObject(block) && block.type === "tool-call" && typeof block.arguments === "string") {
						const args = restorer.restoreTool(block.arguments, tally);
						yield args === block.arguments ? chunk : {
							...c,
							block: {
								...block,
								arguments: args
							}
						};
						continue;
					}
					yield chunk;
					continue;
				}
				case "usage":
				case "finish":
					for (const pending of drain()) yield pending;
					for (const closed of closeOpen()) yield closed;
					yield chunk;
					continue;
				default: yield chunk;
			}
			for (const pending of drain()) yield pending;
			for (const closed of closeOpen()) yield closed;
			complete = true;
		} finally {
			kinds.clear();
			held.clear();
			open.clear();
			settle();
			exchange.finish(!complete);
		}
	})();
}
function whatOfCall(options) {
	return typeof options.purpose === "string" && options.purpose !== "" ? options.purpose : "chat";
}
function providerOf(options) {
	return typeof options.provider === "string" ? options.provider : "";
}
function failed(err) {
	return (async function* () {
		if (err instanceof RequestBlocked) throw err;
		if (err instanceof ImagesBlocked) throw err;
		if (err instanceof UnhandledShape) throw err;
		throw new Error("masking failed, request not sent");
	})();
}
/** Middleware and adapter failures keep their own identity and diagnostic. */
function thrown(err) {
	return (async function* () {
		throw err;
	})();
}
/** The structured listener; all bypasses are explicit and re-entry is marked. */
function makeStreamListener(o) {
	const announce = o.announce ?? excludedAnnouncer();
	let warnedStop = false;
	return (options, next) => {
		if (isMaskedRequest(options)) return next();
		const session = typeof options.sessionId === "string" && options.sessionId !== "" ? options.sessionId : void 0;
		const provider = providerOf(options);
		if (!o.enabled() || o.sessionOff(session)) return next();
		if (isExcluded(provider, o.excluded())) {
			if (announce(provider)) o.logger.warn(`dsh-glassgate: requests of provider ${JSON.stringify(provider)} go out unmasked (excludeProviders); this is said once for that provider`);
			return next();
		}
		const llm = o.llm();
		if (llm === void 0) {
			o.logger.warn("dsh-glassgate: llm service unavailable, request not sent");
			return failed(/* @__PURE__ */ new Error("llm service unavailable"));
		}
		let outcome;
		try {
			outcome = maskStructuredRequest(o.engine, options, provider, session, whatOfCall(options));
		} catch (err) {
			const name = err instanceof Error ? err.name : typeof err;
			o.logger.warn(`dsh-glassgate: masking failed (${name}), request not sent`);
			return failed(err);
		}
		if (outcome.stopMasked && !warnedStop) {
			warnedStop = true;
			o.logger.warn("dsh-glassgate: a stop sequence held a masked value and went to the vendor as its placeholder; generation no longer halts on that sequence. This is said once for this process");
		}
		let source;
		try {
			if (outcome.changed) {
				o.logger.info("dsh-glassgate: masked a call on llm/stream");
				source = llm.stream(markMaskedRequest(outcome.request));
			} else source = next();
		} catch (err) {
			outcome.finish();
			return thrown(err);
		}
		return restoreWireStream(source, outcome);
	};
}
// src/gateway/views.ts
const VIEW_LIMITS = {
	maxViews: 100,
	maxBody: 4 << 20,
	maxTotal: 64 << 20
};
var ViewStore = class {
	#limits;
	/** key → body and its UTF-8 bytes, the oldest first. */
	#views = /* @__PURE__ */ new Map();
	#total = 0;
	constructor(limits = VIEW_LIMITS) {
		this.#limits = limits;
	}
	/** Keeps `body` for the record `key`; false when it is larger than one body may be. */
	put(key, body) {
		const bytes = Buffer.byteLength(body);
		if (bytes > this.#limits.maxBody) return false;
		const had = this.#views.get(key);
		if (had) {
			this.#views.delete(key);
			this.#total -= had.bytes;
		}
		this.#views.set(key, {
			body,
			bytes
		});
		this.#total += bytes;
		for (const [k, v] of this.#views) {
			if (this.#views.size <= this.#limits.maxViews && this.#total <= this.#limits.maxTotal) break;
			this.#views.delete(k);
			this.#total -= v.bytes;
		}
		return true;
	}
	get(key) {
		return this.#views.get(key)?.body;
	}
	/** The keys kept, the oldest first. */
	keys() {
		return [...this.#views.keys()];
	}
	/** Drops every body. */
	clear() {
		this.#views.clear();
		this.#total = 0;
	}
	get size() {
		return this.#views.size;
	}
	/** The UTF-8 bytes of every body kept. */
	get bytes() {
		return this.#total;
	}
};
// src/gateway/index.ts
/** The user's locale preference, through dsh-settings; English when it cannot be read. */
function localeOf(ctx) {
	return bestEffort("the locale preference", () => {
		return (ctx.get?.("settings"))?.describe?.({ redactSecrets: true }).find((e) => e.ns === "locale")?.value?.preference;
	}, void 0);
}
const COMMAND_TEXT = {
	zh: {
		description: "玻璃网关：状态、开关与脱敏预览",
		hint: "status | on | off | test <文本>"
	},
	en: {
		description: "Privacy gateway: status, on/off and a masking preview",
		hint: "status | on | off | test <text>"
	}
};
/**
* The plugin's own version, from the `package.json` beside `lib/` (the package
* ships both, docs/adr/0006). Undefined where it cannot be read: a build that
* put the entry elsewhere still works, and the tab then shows no version.
*/
function readVersion() {
	for (const rel of ["../package.json", "../../package.json"]) try {
		const pkg = JSON.parse(readFileSync(new URL(rel, import.meta.url), "utf8"));
		if (typeof pkg.version === "string" && pkg.version !== "") return pkg.version;
	} catch {}
}
/** Read once: a running process's version does not change. */
const currentVersion = readVersion();
/** The zone the card names its days in, as the host's own name for it. */
const zone = (() => {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai";
	} catch {
		return "Asia/Shanghai";
	}
})();
/** The longest title or workspace name a record keeps, in characters (docs/adr/0020). */
const NAME_CHARS = 200;
/** How often, and how far apart, the settings card retries a protocol load that failed at startup. */
const CARD_RETRIES = 20;
const CARD_RETRY_MS = 250;
/** The first `max` characters of `text`, by code point, so no surrogate pair is split. */
function clipChars(text, max) {
	if (text.length <= max) return text;
	const chars = [...text];
	return chars.length <= max ? text : chars.slice(0, max).join("");
}
function apply$1(ctx, config = {}) {
	reportBestEffortTo(ctx.logger);
	let cfg = resolveConfig(config);
	if (!cfg.enabled) ctx.logger.info("dsh-glassgate: disabled by config");
	const home = stateDir(ctx.profileContext);
	ctx.logger.info(`dsh-glassgate: state in ${home}`);
	const keyPath = join(home, "redact.key");
	const { key, persisted } = loadKey(keyPath);
	if (!persisted) ctx.logger.warn(`dsh-glassgate: could not keep the placeholder key at ${keyPath}; placeholders change on restart`);
	const recordDir = join(home, "masking");
	const records = new RecordStore({
		...cfg.record ? { dir: recordDir } : {},
		keepDays: cfg.keepDays,
		keepBytes: cfg.keepMegabytes * 1024 * 1024,
		keepRecords: cfg.keepRecords,
		logger: ctx.logger
	});
	const views = new ViewStore();
	const stepBook = new StepBook();
	const queries = new QueryEngine({
		store: records,
		detectionOn: () => current().restoreLog,
		project: (text) => engine.auditText(text)
	});
	const sessions = new SessionSwitches({
		file: join(home, "sessions.json"),
		logger: ctx.logger
	});
	const optional = (name) => {
		try {
			return ctx.get?.(name);
		} catch {
			return;
		}
	};
	const masked = (text) => bestEffort("a session label", () => {
		const out = clipChars(engine.preview(text).text, NAME_CHARS);
		return out === "" ? void 0 : out;
	}, void 0);
	const names = (session) => {
		const live = optional("sessions");
		const titles = optional("sessionTitle");
		const workspaces = optional("workspaceRegistry");
		const out = {};
		try {
			const session_ = live?.get?.(session);
			const title = session_ === void 0 ? void 0 : titles?.get?.(session_)?.title;
			const shown = typeof title === "string" && title !== "" ? masked(title) : void 0;
			if (shown !== void 0) out.title = shown;
		} catch {}
		try {
			for (const w of workspaces?.list?.() ?? []) {
				if (!w.sessionIds?.some((id) => String(id) === session)) continue;
				const shown = typeof w.title === "string" && w.title !== "" ? masked(w.title) : void 0;
				if (shown !== void 0) out.workspace = shown;
				break;
			}
		} catch {}
		return out;
	};
	const excludedProviders = () => liveStrings(config.excludeProviders);
	const engine = new PrivacyEngine(key, cfg, {
		records,
		logger: ctx.logger,
		views,
		names,
		steps: (session) => stepBook.at(session)
	});
	const outbound = new OutboundTracker();
	let mark = liveMark(cfg);
	const current = () => {
		const next = resolveConfig(config);
		const m = liveMark(next);
		if (m !== mark) {
			mark = m;
			if (next.enabled !== cfg.enabled) ctx.logger.info(`dsh-glassgate: ${next.enabled ? "enabled" : "disabled"} by config`);
			cfg = next;
			engine.reconfigure(next);
			records.configure({
				...next.record ? { dir: recordDir } : {},
				keepDays: next.keepDays
			});
		}
		return cfg;
	};
	let llm;
	let gateway;
	/** The layer last announced in the log, so a mode edit says it once. */
	let announced;
	/** Whether the stream half's one-time warning has been said. */
	let streamWarned = false;
	/**
	* The one answer to "which half masks a model request now, if any": `skip`,
	* the outbound list, the egress master switch and what the card shows are all
	* read from it, so they cannot disagree (docs/adr/0040, 0043).
	*/
	const owner = maskingOwner({ now: () => {
		const c = current();
		return {
			enabled: engine.active && c.enabled,
			intercept: c.intercept
		};
	} });
	/**
	* Installs the dispatcher once and keeps it installed. Under `llm/stream`
	* `skip()` lets every model request by, so only the egress path is left in
	* it: a memory service must be masked in either layer (docs/adr/0042).
	*/
	const ensureGateway = () => {
		if (gateway) return gateway;
		const skip = makeSkip({
			owner,
			sessionOff: (session) => sessions.isOff(session)
		});
		/**
		* Whether the model path's masking is llm/stream's job right now: the
		* stream half owns it, and neither the provider nor the session is one that
		* turns it off. The outbound list reads this so a request the dispatcher
		* lets by is not counted as one that left unmasked (docs/adr/0040, 0043).
		*/
		const delegated = () => owner() === "stream" && bypassedProvider() === void 0 && !sessions.isOff(currentSession());
		gateway = installGateway(engine, {
			excludeHosts: cfg.excludeHosts,
			skip,
			outbound,
			delegated,
			announceExcluded,
			egress: { snapshot: () => {
				const c = current();
				return {
					active: owner() !== "off",
					hosts: c.egressHosts,
					maxBytes: c.egressMaxBytes,
					nonJson: c.egressNonJson
				};
			} },
			logger: ctx.logger
		});
		return gateway;
	};
	const ensureMode = (mode) => {
		ensureGateway();
		if (announced === mode) return;
		const from = announced;
		announced = mode;
		const moved = from === void 0 ? "" : `intercept changed from ${from} to ${mode}; `;
		if (mode === "stream") {
			views.clear();
			if (!streamWarned) {
				streamWarned = true;
				ctx.logger.warn("dsh-glassgate: intercept=stream: supported structured text in DSH llm/stream calls is masked before adapter serialization, independently of later transport or body format; content added after interception is outside this layer, and a masked request walks the waterfall again (the provider still gets one request); the final-body features maskKeys and vendorView do not apply, but text masking remains active; set intercept back to dispatcher to mask the final JSON body");
			}
			ctx.logger.info(`dsh-glassgate: ${moved}masking on llm/stream; the dispatcher stays installed for egress hosts only; records from here on carry layer=stream`);
			return;
		}
		ctx.logger.info(`dsh-glassgate: ${moved}masking on the global dispatcher; records from here on carry layer=dispatcher`);
	};
	const face = {
		get active() {
			return owner() !== "off";
		},
		set active(on) {
			engine.active = on;
			ctx.logger.info(`dsh-glassgate: masking turned ${on ? "on" : "off"} by /privacy`);
		},
		get configured() {
			return current().enabled;
		},
		get secrets() {
			return sideEnabled(current().categories, "secrets");
		},
		get personal() {
			return sideEnabled(current().categories, "personal");
		},
		get restoreLog() {
			return current().restoreLog;
		},
		get intercept() {
			return current().intercept;
		},
		get values() {
			return engine.values;
		},
		stats: () => records.stats(),
		preview: (text) => {
			current();
			return engine.preview(text);
		}
	};
	ctx.inject?.(["commands"], (child) => {
		child.effect(() => {
			const text = COMMAND_TEXT[langOf(localeOf(ctx))];
			return child.commands.register({
				name: "privacy",
				description: text.description,
				input: { hint: text.hint },
				recordInput: false,
				handler: (invocation) => runPrivacyCommand(face, invocation.rawInput, langOf(localeOf(ctx)))
			});
		});
	});
	if (ctx.inject) ctx.inject(["llm"], (child) => {
		const candidate = child.llm;
		if (typeof candidate?.stream !== "function") return;
		const service = candidate;
		child.effect(() => {
			llm = service;
			return () => {
				if (llm === service) llm = void 0;
			};
		});
	});
	else {
		const candidate = optional("llm");
		if (typeof candidate?.stream === "function") llm = candidate;
	}
	if (ctx.plugin) {
		const sessionLabel = (session, recent = records.recent(1, session)) => {
			const text = recent.length > 0 ? recent[0]?.session : session;
			return text === void 0 ? void 0 : engine.auditText(text);
		};
		const source = {
			overview: (limit, session) => {
				const c = current();
				const recent = records.recent(limit, session);
				const shownSession = session ? sessionLabel(session, recent) : void 0;
				return {
					active: owner() !== "off",
					intercept: c.intercept,
					secrets: sideEnabled(c.categories, "secrets"),
					personal: sideEnabled(c.categories, "personal"),
					record: c.record,
					values: engine.values,
					...shownSession !== void 0 ? { session: shownSession } : {},
					stats: records.stats(session),
					recent: recent.map((row) => engine.detail(row)),
					vendorView: viewsEnabled(c),
					restoreLog: c.restoreLog,
					views: viewsEnabled(c) ? views.keys() : [],
					showPanel: liveBool(config.showPanel, c.showPanel),
					excludeProviders: excludedProviders(),
					...session ? { sessionMasking: !sessions.isOff(session) } : {},
					...currentVersion !== void 0 ? { version: currentVersion } : {},
					capabilities: {
						historyQuery: true,
						recordDetail: true,
						evidence: true
					},
					timeZone: zone,
					outbound: outbound.snapshot(session)
				};
			},
			records: (mode) => queries.run(mode),
			record: async (ref) => {
				const found = await queries.detail(ref);
				if ("code" in found) return null;
				const record = engine.detail(found.row);
				const session = record.session;
				const navigation = session === void 0 ? "no-session" : isSessionId(session) ? void 0 : "sensitive-id";
				return {
					record,
					...navigation !== void 0 ? { navigation } : {}
				};
			},
			setSessionMasking: (session, on) => {
				current();
				if (sessions.set(session, on)) {
					const shown = sessionLabel(session);
					const where = shown === void 0 ? " for a session" : ` for session ${JSON.stringify(shown)}`;
					ctx.logger.info(`dsh-glassgate: masking turned ${on ? "on" : "off"}${where} from its Privacy tab`);
				}
				return !sessions.isOff(session);
			},
			providers: () => {
				const llm = optional("llm");
				try {
					return (llm?.listProviders?.() ?? []).flatMap((p) => {
						const id = typeof p?.id === "string" ? p.id : "";
						if (id === "") return [];
						return [{
							id,
							name: typeof p.name === "string" && p.name !== "" ? p.name : id
						}];
					});
				} catch {
					return [];
				}
			},
			reset: async () => {
				const r = await records.reset(recordDir);
				views.clear();
				ctx.logger.info(`dsh-glassgate: history reset from the settings card, ${r.files} day files deleted`);
				return r;
			},
			vendorView: (key) => {
				if (!viewsEnabled(current())) {
					views.clear();
					return null;
				}
				const body = views.get(key);
				return body === void 0 ? null : {
					key,
					body
				};
			}
		};
		const mount = ctx.plugin;
		let gaveUp = false;
		let retries = CARD_RETRIES;
		const mountCard = () => {
			const protocol = loadRemoteProtocol();
			if (protocol === void 0) {
				if (retries > 0) {
					retries--;
					setTimeout(mountCard, CARD_RETRY_MS);
					return;
				}
				if (gaveUp) return;
				gaveUp = true;
				ctx.logger.warn("dsh-glassgate: the settings card is off: @deepseek-ai/dsh-typert-protocol, an optional peer this host provides, does not resolve from this profile. The gateway, /privacy and the records still work.");
				return;
			}
			try {
				mount(createPrivacyGatewayService(protocol), source);
			} catch (err) {
				ctx.logger.warn("dsh-glassgate: the settings card has no data", err);
				return;
			}
			if (typeof ctx.get !== "function") return;
			queueMicrotask(() => {
				let mounted;
				try {
					mounted = ctx.get?.("privacyGateway");
				} catch {
					mounted = void 0;
				}
				if (mounted !== void 0) return;
				ctx.logger.warn("dsh-glassgate: the settings card service did not mount; its counts and settings will read as unavailable. Check that @deepseek-ai/cordis and @deepseek-ai/dsh-typert-protocol resolve to the versions the host runs (a link: install uses this package's own node_modules)");
			});
		};
		mountCard();
	}
	ctx.on?.("session/event", (session, event) => stepBook.observe(session, event));
	const announceExcluded = excludedAnnouncer();
	const structured = makeStreamListener({
		engine,
		llm: () => llm,
		excluded: excludedProviders,
		sessionOff: (session) => sessions.isOff(session),
		enabled: () => owner() !== "off",
		announce: announceExcluded,
		logger: ctx.logger
	});
	ctx.on?.("llm/stream", (call, next) => {
		if (isMaskedRequest(call)) return next();
		const c = current();
		ensureMode(c.intercept);
		if (c.intercept === "dispatcher") return routeStream(call?.provider, excludedProviders(), next, call?.sessionId);
		return routeStream(call?.provider, excludedProviders(), () => structured(call, next), call?.sessionId);
	});
	ctx.effect(() => {
		ensureMode(current().intercept);
		return () => {
			gateway?.dispose();
			gateway = void 0;
			announced = void 0;
			return Promise.all([queries.dispose(), records.close()]).then(() => {});
		};
	});
}
// src/index.ts
/**
* Host half of dsh-glassbox.
*
* The plugin's centre of gravity is the browser half (composer draft + local
* storage). The host half exists for one reason: the composer cannot see the
* seams the draft never touched — tool results and model traffic. This half
* watches the session event stream, counts sensitive items per seam, and
* serves the counts over one loopback read route. It never rewrites anything.
*
* Everything is soft-injected: a deployment without `webServer` still loads
* (the observation simply has no reader), and the plugin unloads clean.
*/
/**
* The plugin's Cordis name.
*
* Cordis labels a fiber with the entry module's exported `name` and falls back
* to `'root'` without one (`registry.ts`, `get name()`). A tool that watches
* plugin lifecycle by name — dshq's probe is one — cannot find a fiber called
* `root`, so the plugin looks like it never loaded. Every DSH plugin needs this.
*/
const name = "dsh-glassgate";
/**
* Cordis resolves a service off `ctx` only when the plugin declared it. The web
* server serves the counts and `sessions` provides the log to replay; a
* deployment without either still loads, because every use below is guarded.
*/
const inject = ["webServer", "sessions"];
/**
* Where the seam log persists across host restarts.
*
* `DSH_GLASSBOX_SEAMS` wins, then `DSH_HOME`, then `~/.dsh`. Tests run with
* `VITEST` set and stay memory-only so they never touch the real home.
*/
function seamLogFile() {
	if (process.env.VITEST !== void 0) return void 0;
	const explicit = process.env.DSH_GLASSBOX_SEAMS?.trim();
	if (explicit !== void 0 && explicit !== "") return explicit;
	const home = process.env.DSH_HOME?.trim();
	const base = home !== void 0 && home !== "" ? home : join(homedir(), ".dsh");
	return join(base, "dsh-glassbox-seams.json");
}
/** Host-side observation is opt-out by leaving the settings default alone. */
const HOST_OPTIONS = {
	categories: DEFAULT_SETTINGS.categories,
	highEntropy: "hint"
};
function apply(ctx, config = {}) {
	apply$1(ctx, config);
	ctx.effect?.(() => {
		const seams = createSeamLog(seamLogFile() === void 0 ? {} : { file: seamLogFile() });
		const disposers = [];
		const turns = /* @__PURE__ */ new Map();
		/** Folds one event into the log. Shared by the live feed and the replay. */
		const ingest = (sessionId, event) => {
			if (event.type === "session/title") {
				const data = event.data;
				if (typeof data?.title === "string" && data.title !== "") seams.setTitle(sessionId, data.title);
				return;
			}
			if (event.type === "turn/start") {
				turns.set(sessionId, (turns.get(sessionId) ?? 0) + 1);
				return;
			}
			const observed = observeEvent(event.type, event.data, HOST_OPTIONS);
			if (observed === null) return;
			const observation = {
				at: event.time ?? Date.now(),
				seam: observed.seam,
				kind: observed.kind,
				...turns.get(sessionId) !== void 0 ? { turn: turns.get(sessionId) } : {},
				...observed.tool !== void 0 ? { tool: observed.tool } : {},
				...observed.error === true ? { error: true } : {},
				counts: observed.counts,
				total: observed.total,
				...observed.fingerprint !== void 0 ? { fingerprint: observed.fingerprint } : {}
			};
			seams.record(sessionId, observation);
		};
		/** Replays a session's existing log, so history predating this load shows. */
		const replay = (session) => {
			const events = session.snapshotEvents?.() ?? session.events ?? [];
			for (const event of events.slice(-2e3)) try {
				ingest(session.header.id, event);
			} catch (error) {
				ctx.logger?.warn(`dsh-glassbox: seam replay failed: ${String(error)}`);
			}
		};
		/**
		* Replays one session on demand.
		*
		* Both load-time hooks are too early: `ctx.sessions.list()` is empty while
		* the plugin's effect runs, and `ctx.inject` fires immediately when the
		* service already exists — with the same empty registry. By the time a
		* client asks about a session, that session is registered, so the replay
		* hangs off the read instead.
		*/
		const ensure = (sessionId) => {
			try {
				const session = (ctx.sessions ?? ctx.get?.("sessions"))?.list().find((candidate) => candidate.header.id === sessionId);
				if (session !== void 0) replay(session);
			} catch (error) {
				ctx.logger?.warn(`dsh-glassbox: session replay failed: ${String(error)}`);
			}
		};
		/** Replays every registered session that the log has nothing for yet. */
		const ensureAll = () => {
			try {
				const registry = ctx.sessions ?? ctx.get?.("sessions");
				for (const session of registry?.list() ?? []) {
					const id = session?.header?.id;
					if (id === void 0 || seams.list(id).length > 0) continue;
					replay(session);
				}
			} catch (error) {
				ctx.logger?.warn(`dsh-glassbox: session replay failed: ${String(error)}`);
			}
		};
		if (ctx.on !== void 0) disposers.push(ctx.on("session/event", (session, event) => {
			try {
				ingest(session.header.id, event);
			} catch (error) {
				ctx.logger?.warn(`dsh-glassbox: seam observation failed: ${String(error)}`);
			}
		}));
		if (ctx.webServer !== void 0) {
			const webServer = ctx.webServer;
			const source = {
				list: seams.list,
				ensure,
				ensureAll,
				summary: seams.summary,
				title: seams.title
			};
			disposers.push(registerSeamsRoute({ webServer }, source));
			disposers.push(registerSeamSessionsRoute({ webServer }, source));
			disposers.push(registerInfoRoute({ webServer }, { info: diagnosticsInfo }));
			disposers.push(registerUpdateRoutes({ webServer }, {
				check: (force) => checkForUpdate({ force }),
				progress: () => getUpdateProgress(),
				apply: async () => {
					return applyUpdate(await checkForUpdate({ force: true }));
				}
			}));
		}
		return () => {
			for (const dispose of disposers) dispose();
		};
	}, "dsh-glassbox: host half");
}
export { Config, apply, inject, name, scanDraft };

//# sourceMappingURL=index.js.map