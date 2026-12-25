export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlankSpruce',
		repo: 'gersemi',
	},
	urls: [
		'https://github.com/BlankSpruce/gersemi/releases/download/{version}/gersemi-windows.exe',
		'https://github.com/BlankSpruce/gersemi/releases/download/{version}/gersemi-windows-arm.exe',
	],
});
