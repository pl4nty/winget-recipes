export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'radareorg',
		repo: 'radare2',
	},
	urls: [
		'https://github.com/radareorg/radare2/releases/download/{version}/radare2-{version}-w32.zip',
		'https://github.com/radareorg/radare2/releases/download/{version}/radare2-{version}-w64.zip',
		'https://github.com/radareorg/radare2/releases/download/{version}/radare2-{version}-w64-arm64.zip',
	],
});
