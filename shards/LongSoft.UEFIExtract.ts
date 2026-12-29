export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LongSoft',
		repo: 'UEFITool',
		tagRegex: /^A/,
		method: 'api-list',
		kind: 'all',
	},
	version: '{version}-alpha',
	urls: [
		'https://github.com/LongSoft/UEFITool/releases/download/{github.rawTag}/UEFIExtract_NE_{github.rawTag}_win32.zip',
		'https://github.com/LongSoft/UEFITool/releases/download/{github.rawTag}/UEFIExtract_NE_{github.rawTag}_win64.zip',
	],
});
