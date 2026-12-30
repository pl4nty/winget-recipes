export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jagogency',
		repo: 'Jagogency-KasirPOS-Releases',
		method: 'api-latest',
		assetRegex: /^Kasir-POS-Setup-[\d.]+\.exe$/,
	},
});
