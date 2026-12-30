export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'amberfield2931',
		repo: 'MARZ-VPN-Apps',
		method: 'api-latest',
		assetRegex: /^MARZ-VPN-Setup-[\d.]+\.exe$/i,
	},
});
