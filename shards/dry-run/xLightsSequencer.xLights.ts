export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xLightsSequencer',
		repo: 'xLights',
	},
	urls: [
		'https://github.com/xLightsSequencer/xLights/releases/download/{version}/xLights64_{version|.|_}.exe',
	],
});
