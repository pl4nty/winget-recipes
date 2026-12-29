export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'SAP',
		repo: 'SapMachine',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^sapmachine-(?=25\.)/,
	},
	urls: [
		'https://github.com/SAP/SapMachine/releases/download/{github.rawTag}/sapmachine-jre-{version}_windows-x64_bin.msi',
	],
});
