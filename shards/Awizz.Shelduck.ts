export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awizzz',
		repo: 'shelduck',
	},
	urls: [
		'https://github.com/awizzz/shelduck/releases/download/v{version}/Shelduck_{version}_x64-setup.exe',
		'https://github.com/awizzz/shelduck/releases/download/v{version}/Shelduck_{version}_arm64-setup.exe',
		'https://github.com/awizzz/shelduck/releases/download/v{version}/Shelduck_{version}_x64_en-US.msi',
	],
});
