export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hdosys',
		repo: 'herdr-ext',
	},
	urls: [
		'https://github.com/hdosys/herdr-ext/releases/download/{github.rawTag}/herdr-ext_v{version}_windows_amd64_setup.exe',
	],
});
