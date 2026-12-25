export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrMarble',
		repo: 'yoink',
	},
	urls: ['https://github.com/MrMarble/yoink/releases/download/v{version}/yoink_windows_amd64.zip'],
});
