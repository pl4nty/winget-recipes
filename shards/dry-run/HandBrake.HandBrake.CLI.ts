export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HandBrake',
		repo: 'HandBrake',
	},
	urls: [
		'https://github.com/HandBrake/HandBrake/releases/download/{version}/HandBrakeCLI-{version}-win-x86_64.zip',
		'https://github.com/HandBrake/HandBrake/releases/download/{version}/HandBrakeCLI-{version}-win-aarch64.zip',
	],
});
