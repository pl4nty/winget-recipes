export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://librewolf.net/installation/windows/',
		regex: /(\d+\.\d+\.\d+-\d+)\/librewolf-\d+\.\d+\.\d+-\d+-windows-x86_64-setup\.exe/i,
	},
	urls: [
		'https://dl.librewolf.net/librewolf/{version}/librewolf-{version}-windows-x86_64-setup.exe',
		'https://dl.librewolf.net/librewolf/{version}/librewolf-{version}-windows-arm64-setup.exe',
	],
});
