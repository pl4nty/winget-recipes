export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ondrejsikax',
		repo: 'woof',
	},
	urls: ['https://github.com/ondrejsikax/woof/releases/download/v{version}/woof.exe'],
});
