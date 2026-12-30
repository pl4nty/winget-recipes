export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ByteForgeBiz',
		repo: 'figlet-suite',
		method: 'api-sort',
		tagRegex: /^figprint-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/ByteForgeBiz/figlet-suite/releases/download/{github.rawTag}/FIGPrint-{version}-win-x64.zip',
		'https://github.com/ByteForgeBiz/figlet-suite/releases/download/{github.rawTag}/FIGPrint-{version}-win-arm64.zip',
	],
});
