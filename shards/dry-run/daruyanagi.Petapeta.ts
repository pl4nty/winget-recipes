export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daruyanagi',
		repo: 'Petapeta',
	},
	urls: [
		'https://github.com/daruyanagi/Petapeta/releases/download/v{version}/Petapeta-v{version}-win-x64.zip',
		'https://github.com/daruyanagi/Petapeta/releases/download/v{version}/Petapeta-v{version}-win-arm64.zip',
	],
});
