export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siddharthsingh89',
		repo: 'hlog-cli',
	},
	urls: [
		'https://github.com/siddharthsingh89/hlog-cli/releases/download/v{version}/hlog-x86_64-pc-windows-msvc.zip',
	],
});
