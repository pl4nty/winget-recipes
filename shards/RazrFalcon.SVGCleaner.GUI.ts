export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RazrFalcon',
		repo: 'svgcleaner-gui',
	},
	urls: [
		'https://github.com/RazrFalcon/svgcleaner-gui/releases/download/v{version}/svgcleaner_win32_{version}.exe',
	],
});
