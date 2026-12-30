export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'industrial-dave',
		repo: 'PCAP-Sentry',
		method: 'api-latest',
		assetRegex: /^PCAP_Sentry_Setup\.exe$/,
	},
});
