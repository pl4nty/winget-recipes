export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XhmikosR',
		repo: 'notepad2-mod',
	},
	urls: [
		'https://github.com/XhmikosR/notepad2-mod/releases/download/{github.rawTag}/Notepad2-mod.{version}.exe',
	],
});
