export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blueberrycongee',
		repo: 'Lumina-Note',
	},
	urls: [
		'https://github.com/blueberrycongee/Lumina-Note/releases/download/v{version}/Lumina-Note-Setup-{version}.exe',
	],
});
