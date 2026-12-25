export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anyme123',
		repo: 'Any-code',
	},
	urls: [
		'https://github.com/anyme123/Any-code/releases/download/v{version}/any-code_{version}_x64-setup.exe',
		'https://github.com/anyme123/Any-code/releases/download/v{version}/Any.Code_{version}_x64_en-US.msi',
	],
});
