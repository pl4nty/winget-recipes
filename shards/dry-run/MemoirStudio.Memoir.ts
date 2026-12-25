export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Memoir-Studio',
		repo: 'Memoir',
	},
	urls: [
		'https://github.com/Memoir-Studio/Memoir/releases/download/v{version}/memoir_{version}_x64-setup.exe',
	],
});
