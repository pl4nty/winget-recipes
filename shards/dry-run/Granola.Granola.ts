export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://api.granola.ai/v1/check-for-update/latest.yml',
	},
	urls: ['https://dr2v7l5emb758.cloudfront.net/{version}/Granola-{version}-win-x64.exe'],
});
