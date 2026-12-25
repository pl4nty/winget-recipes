export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VirusTotal',
		repo: 'yara',
	},
	urls: [
		'https://github.com/VirusTotal/yara/releases/download/v{version}/yara-{version}-2443-win32.zip',
		'https://github.com/VirusTotal/yara/releases/download/v{version}/yara-{version}-2443-win64.zip',
	],
});
