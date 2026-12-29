export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.datovka.cz/cs/',
		regex: /-\d+-datovka-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://datovka.nic.cz/{version}/datovka-{version}-windows-x86.msi',
		'https://datovka.nic.cz/{version}/datovka-{version}-windows-x64.msi',
		'https://datovka.nic.cz/{version}/datovka-{version}-windows-x86.exe',
		'https://datovka.nic.cz/{version}/datovka-{version}-windows-x64.exe',
	],
});
