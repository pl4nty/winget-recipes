export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop.figma.com/win/RELEASE.json',
		path: 'version',
	},
	urls: [
		'https://desktop.figma.com/win/build/Figma-{version}.exe',
		'https://desktop.figma.com/win-arm/build/Figma-{version}.exe',
		'https://desktop.figma.com/win/build/Figma-{version}.msi',
	],
});
