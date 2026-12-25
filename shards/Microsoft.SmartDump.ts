export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'SmartDump',
	},
	urls: [
		'https://github.com/microsoft/SmartDump/releases/download/v{version}/SmartDump_v{version}.zip',
	],
});
