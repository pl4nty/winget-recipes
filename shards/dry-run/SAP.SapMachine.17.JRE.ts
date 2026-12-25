export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SAP',
		repo: 'SapMachine',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^sapmachine-(?=17\.)/,
	},
	urls: [
		'https://github.com/SAP/SapMachine/releases/download/{github.rawTag}/sapmachine-jre-{version}_windows-x64_bin.msi',
	],
});
