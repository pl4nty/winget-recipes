export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timvw',
		repo: 'wt',
	},
	urls: ['https://github.com/timvw/wt/releases/download/v{version}/wt_{version}_windows_amd64.zip'],
});
