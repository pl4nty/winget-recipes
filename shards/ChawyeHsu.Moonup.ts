export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chawyehsu',
		repo: 'moonup',
	},
	urls: [
		'https://github.com/chawyehsu/moonup/releases/download/{github.rawTag}/moonup-x86_64-pc-windows-msvc.zip',
	],
});
