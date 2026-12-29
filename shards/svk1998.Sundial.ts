export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'svk1998',
		repo: 'sundial',
	},
	urls: [
		'https://github.com/svk1998/sundial/releases/download/v{version}/sundial-v{version}-setup.exe',
	],
});
