export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hdosys',
		repo: 'herdr-sandbox',
	},
	urls: [
		'https://github.com/hdosys/herdr-sandbox/releases/download/{github.rawTag}/herdr-sandbox_v{version}_windows_amd64_setup.exe',
	],
});
