export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spacebub',
		repo: 'qzdl',
	},
	urls: [
		'https://github.com/spacebub/qzdl/releases/download/{version}/ZDL4-v{version}-win-x64-setup.exe',
	],
});
