export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FireWall-code',
		repo: 'Resonance-for-Sound-Connect',
	},
	urls: [
		'https://github.com/FireWall-code/Resonance-for-Sound-Connect/releases/download/v{version}/Resonance-win-x64.zip',
	],
});
