export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webstarted',
		repo: 'webstarted-toolbox-builds',
	},
	urls: [
		'https://github.com/webstarted/webstarted-toolbox-builds/releases/download/v{version}/WebstartedToolbox-windows-setup.exe',
	],
});
