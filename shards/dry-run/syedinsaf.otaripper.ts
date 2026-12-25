export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'syedinsaf',
		repo: 'otaripper',
	},
	urls: [
		'https://github.com/syedinsaf/otaripper/releases/download/v{version}/otaripper-{version}-windows-msvc-x86_64.zip',
	],
});
