export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vercel',
		repo: 'hyper',
	},
	urls: ['https://github.com/vercel/hyper/releases/download/v{version}/Hyper-Setup-{version}.exe'],
});
