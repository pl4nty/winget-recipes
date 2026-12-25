export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'readest',
		repo: 'readest',
	},
	urls: [
		'https://github.com/readest/readest/releases/download/v{version}/Readest_{version}_x64-setup.exe',
		'https://github.com/readest/readest/releases/download/v{version}/Readest_{version}_arm64-setup.exe',
	],
});
