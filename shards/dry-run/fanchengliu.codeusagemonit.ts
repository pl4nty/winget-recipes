export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fanchengliu',
		repo: 'codeusagemonit',
	},
	urls: [
		'https://github.com/fanchengliu/codeusagemonit/releases/download/v{version}/codeusagemonit-setup-{version}.exe',
	],
});
