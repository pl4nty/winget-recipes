export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InferenceHub',
		repo: 'inferencehub-desktop',
	},
	urls: [
		'https://github.com/InferenceHub/inferencehub-desktop/releases/download/{github.rawTag}/InferenceHub_{version}_x64-setup.exe',
	],
});
