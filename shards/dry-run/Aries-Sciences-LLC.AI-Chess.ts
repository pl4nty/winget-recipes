export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Aries-Sciences-LLC',
		repo: 'AI-Chess',
		method: 'api-latest',
		assetRegex: /^AI\.Chess\.Game\.Installer\.exe$/i,
	},
});
