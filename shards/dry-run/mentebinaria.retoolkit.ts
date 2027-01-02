export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mentebinaria',
		repo: 'retoolkit',
	},
	urls: [
		'https://github.com/mentebinaria/retoolkit/releases/download/{version}/retoolkit_{version}_setup.exe',
	],
});
