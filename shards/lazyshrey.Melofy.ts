export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lazyshrey',
		repo: 'melofy',
	},
	urls: [
		'https://github.com/lazyshrey/melofy/releases/download/{github.rawTag}/Melofy_x64-setup.exe',
	],
});
