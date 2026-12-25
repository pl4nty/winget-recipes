export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Efeyamann',
		repo: 'Streamlity',
	},
	urls: [
		'https://github.com/Efeyamann/Streamlity/releases/download/{github.rawTag}/Streamlity-{version}-windows-x64-setup.exe',
	],
});
