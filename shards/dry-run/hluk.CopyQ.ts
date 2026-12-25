export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hluk',
		repo: 'CopyQ',
	},
	urls: ['https://github.com/hluk/CopyQ/releases/download/v{version}/copyq-{version}-setup.exe'],
});
