export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Feridoun',
		repo: 'quick-res-change',
	},
	urls: [
		'https://github.com/Feridoun/quick-res-change/releases/download/v{version}/res_toggle.exe',
	],
});
