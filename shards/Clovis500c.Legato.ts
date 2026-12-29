export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'legato-app',
		repo: 'legato',
	},
	urls: [
		'https://github.com/legato-app/legato/releases/download/v{version}/Legato_{version}_x64-setup.exe',
	],
});
