export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wez',
		repo: 'atomicparsley',
	},
	urls: [
		'https://github.com/wez/atomicparsley/releases/download/{version}/AtomicParsleyWindowsX86.zip',
		'https://github.com/wez/atomicparsley/releases/download/{version}/AtomicParsleyWindows.zip',
	],
});
