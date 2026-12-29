export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rukpat',
		repo: 'DecryptPDFs',
	},
	urls: [
		'https://github.com/rukpat/DecryptPDFs/releases/download/v{version}/DecryptPDFs-Setup-{version}.exe',
	],
});
