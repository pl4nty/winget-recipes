export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'f4exb',
		repo: 'sdrangel',
	},
	urls: [
		'https://github.com/f4exb/sdrangel/releases/download/v{version}/sdrangel-{version}-win64.exe',
	],
});
