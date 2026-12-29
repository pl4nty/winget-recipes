export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dotcurt',
		repo: 'deskcurt',
	},
	urls: [
		'https://github.com/dotcurt/deskcurt/releases/download/v{version}/deskcurt-{version}.exe',
	],
});
