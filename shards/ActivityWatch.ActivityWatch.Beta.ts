export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ActivityWatch',
		repo: 'activitywatch',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/ActivityWatch/activitywatch/releases/download/v{version}/activitywatch-v{version}-windows-x86_64-setup.exe',
	],
});
