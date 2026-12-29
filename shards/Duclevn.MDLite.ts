export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Duclevn',
		repo: 'EuklidEditor',
	},
	urls: [
		'https://github.com/Duclevn/EuklidEditor/releases/download/v{version}/MDLite-{version}-windows-x64-setup.exe',
	],
});
