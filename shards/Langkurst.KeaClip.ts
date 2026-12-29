export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Langkurst',
		repo: 'KeaClip',
	},
	urls: [
		'https://github.com/Langkurst/KeaClip/releases/download/v{version}/KeaClip-{version}-Setup.exe',
	],
});
