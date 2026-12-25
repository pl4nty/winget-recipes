export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stephanvs',
		repo: 'hypr',
	},
	urls: ['https://github.com/Stephanvs/hypr/releases/download/v{version}/hypr-windows-x64.zip'],
});
