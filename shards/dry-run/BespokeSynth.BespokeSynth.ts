export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BespokeSynth',
		repo: 'BespokeSynth',
	},
	urls: [
		'https://github.com/BespokeSynth/BespokeSynth/releases/download/v{version}/BespokeSynth-Windows-{version|.|_}.msi',
	],
});
