export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'telcoray',
		repo: 'DigitalDetox',
	},
	urls: [
		'https://github.com/telcoray/DigitalDetox/releases/download/v{version}/DigitalDetox-v{version}-setup-x64.exe',
	],
});
