export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Inginnng',
		repo: 'EditHere',
	},
	urls: [
		'https://github.com/Inginnng/EditHere/releases/download/v{version}/EditHere-win-x64-setup.exe',
	],
});
