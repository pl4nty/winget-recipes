export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wsdot.wa.gov/eesc/bridge/software/index.cfm?fuseaction=release_history&software_id=69',
		regex: /Current Version:\s*(?<version>(?<minor>\d+\.\d+)\.\d+)/i,
	},
	urls: [
		'https://www.wsdot.wa.gov/eesc/bridge/software/downloads/BridgeLink_{captures.minor}/BridgeLink_{version}.msi',
	],
});
