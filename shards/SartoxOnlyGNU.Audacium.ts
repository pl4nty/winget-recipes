export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Audacium',
		repo: 'audacium',
	},
	versionRemove: '-rel',
	urls: [
		'https://github.com/Audacium/audacium/releases/download/{github.rawTag}/audacium-win-{version}-x64.exe',
	],
});
