export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SAP',
		repo: 'SapMachine',
		method: 'api-sort',
		tagRegex: /^sapmachine-(?=26(?:\.|$))/,
		perPage: 100,
	},
	urls: [
		'https://github.com/SAP/SapMachine/releases/download/sapmachine-{version}/sapmachine-jdk-{version}_windows-x64_bin.msi',
	],
	version: {
		source: 'display',
	},
});
