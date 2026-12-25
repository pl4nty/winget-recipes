export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlbrechtL',
		repo: 'welle.io',
	},
	urls: [
		'https://github.com/AlbrechtL/welle.io/releases/download/{github.rawTag}/welle.io-{version}-Windows_setup-x86_x64.exe',
	],
});
