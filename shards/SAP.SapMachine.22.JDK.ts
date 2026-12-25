export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sap.github.io/SapMachine/assets/data/sapmachine-releases-all.json',
		regex: /sapmachine-jdk-(22(?:\.\d+)+)_windows-x64_bin\.msi/i,
	},
	urls: [
		'https://github.com/SAP/SapMachine/releases/download/sapmachine-{version}/sapmachine-jdk-{version}_windows-x64_bin.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/SAP/SapMachine/releases/tag/sapmachine-{version}',
	},
});
