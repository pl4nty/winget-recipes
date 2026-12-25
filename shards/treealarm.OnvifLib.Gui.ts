export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'treealarm',
		repo: 'OnvifLib',
		tagRegex: /^gui-/,
	},
	urls: [
		'https://github.com/treealarm/OnvifLib/releases/download/{github.rawTag}/OnvifLib.Gui-win-x64.msi',
	],
});
