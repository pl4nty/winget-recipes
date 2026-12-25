export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aiden1020',
		repo: 'localsubs',
	},
	urls: [
		'https://github.com/aiden1020/localsubs/releases/download/v{version}/localsubs_windows_amd64.zip',
	],
});
