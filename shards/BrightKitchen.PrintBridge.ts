export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Karimrekiki',
		repo: 'kds-print-bridge',
		method: 'api-latest',
		assetRegex: /^BKPrintBridgeWinget-[\d.]+\.msi$/,
	},
});
