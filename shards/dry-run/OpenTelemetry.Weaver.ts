export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-telemetry',
		repo: 'weaver',
	},
	urls: [
		'https://github.com/open-telemetry/weaver/releases/download/v{version}/weaver-x86_64-pc-windows-msvc.zip',
	],
});
