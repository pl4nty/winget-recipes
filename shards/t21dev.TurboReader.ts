export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 't21dev',
		repo: 'turbo-reader',
	},
	urls: [
		'https://github.com/t21dev/turbo-reader/releases/download/v{version}/Turbo.Reader_{version}_x64-setup.exe',
	],
});
