export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tented-app',
		repo: 'tented-releases',
	},
	urls: [
		'https://github.com/tented-app/tented-releases/releases/download/v{version}/Tented_{version}_x64-setup.exe',
	],
});
