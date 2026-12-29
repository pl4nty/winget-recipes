export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EFForg',
		repo: 'apkeep',
	},
	urls: [
		'https://github.com/EFForg/apkeep/releases/download/{version}/apkeep-x86_64-pc-windows-msvc.exe',
	],
});
