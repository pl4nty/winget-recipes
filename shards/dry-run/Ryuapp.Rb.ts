export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ryuapp',
		repo: 'rb',
	},
	urls: ['https://github.com/ryuapp/rb/releases/download/v{version}/rb-x86_64-pc-windows-msvc.zip'],
});
