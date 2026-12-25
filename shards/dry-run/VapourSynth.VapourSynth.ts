export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vapoursynth',
		repo: 'vapoursynth',
	},
	urls: [
		'https://github.com/vapoursynth/vapoursynth/releases/download/{version}/VapourSynth-x64-{version}.exe',
	],
});
