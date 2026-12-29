export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bquistorff',
		repo: 'gsview',
	},
	urls: [
		'https://github.com/bquistorff/gsview/releases/download/v{version}/gsv{version|.|}w64_auto.exe',
	],
});
