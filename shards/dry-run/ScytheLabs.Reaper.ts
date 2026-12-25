export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scythe-labs',
		repo: 'reaper',
	},
	urls: [
		'https://github.com/scythe-labs/reaper/releases/download/v{version}/Reaper-{version}-windows-x64-setup.exe',
	],
});
