export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kivio-app',
		repo: 'kivio',
	},
	urls: [
		'https://github.com/kivio-app/kivio/releases/download/v{version}/Kivio.Desktop_{version}_x64-setup.exe',
	],
});
