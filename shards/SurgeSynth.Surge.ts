export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'surge-synthesizer',
		repo: 'releases',
		method: 'api-latest',
	},
	urls: [
		'https://github.com/surge-synthesizer/releases/releases/download/{version}/Surge-{version}-Setup-x86.exe',
		'https://github.com/surge-synthesizer/releases/releases/download/{version}/Surge-{version}-Setup.exe',
	],
});
