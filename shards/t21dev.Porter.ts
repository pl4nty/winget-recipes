export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 't21dev',
		repo: 'porter-app',
	},
	urls: [
		'https://github.com/t21dev/porter-app/releases/download/v{version}/Porter_{version}_x64-setup.exe',
	],
});
