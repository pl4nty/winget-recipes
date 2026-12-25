export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arghena',
		repo: 'katharsis',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/arghena/katharsis/releases/download/v{version}/katharsis-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/arghena/katharsis/releases/download/v{version}/katharsis-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
