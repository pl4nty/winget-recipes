export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SickSartori',
		repo: 'svg-preview',
	},
	urls: [
		'https://github.com/SickSartori/svg-preview/releases/download/v{version}/svg_preview_x64.exe',
	],
});
