export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pickit-dev',
		repo: 'pickit-desktop-releases',
	},
	urls: [
		'https://github.com/pickit-dev/pickit-desktop-releases/releases/download/v{version}/Pickit-Setup-{version}.exe',
	],
});
