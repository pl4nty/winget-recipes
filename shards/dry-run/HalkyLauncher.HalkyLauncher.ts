export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleksandr1811',
		repo: 'HalkyLauncher',
	},
	urls: [
		'https://github.com/oleksandr1811/HalkyLauncher/releases/download/{version}/HalkyLauncher-Windows-MSVC-Setup-{version}.exe',
	],
});
