export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Wheatlay',
		repo: 'Buffer',
	},
	urls: [
		'https://github.com/Wheatlay/Buffer/releases/download/v{version}/Buffer_{version}_x64-setup.exe',
	],
});
