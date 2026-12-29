export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'diffusionstudio',
		repo: 'editor',
	},
	urls: [
		'https://github.com/diffusionstudio/editor/releases/download/v{version}/Diffusion-Studio-x64-Setup.exe',
	],
});
