export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZRainbow1275',
		repo: 'bentodesk',
	},
	urls: [
		'https://github.com/ZRainbow1275/bentodesk/releases/download/v{version}/BentoDesk-{version}-windows-x64-setup.exe',
	],
});
