export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'muimsd',
		repo: 'tilefeed',
	},
	urls: [
		'https://github.com/muimsd/tilefeed/releases/download/v{version}/tilefeed-x86_64-pc-windows-msvc.zip',
	],
});
