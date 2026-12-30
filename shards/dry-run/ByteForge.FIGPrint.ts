export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PaulStSmith',
		repo: 'figlet-comment-generator',
		method: 'api-sort',
		tagRegex: /^figprint-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/PaulStSmith/figlet-comment-generator/releases/download/{github.rawTag}/FIGPrint-{version}-win-x64.zip',
		'https://github.com/PaulStSmith/figlet-comment-generator/releases/download/{github.rawTag}/FIGPrint-{version}-win-arm64.zip',
	],
});
