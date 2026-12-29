export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://store.wiris.com/en/products/mathtype/download/windows',
		regex: /windows\/MathType-win-en-(\d+(?:\.\d+)+)\.470\.exe/i,
	},
	urls: [
		'https://downloads.wiris.com/mathtype/windows/MathType-win-en-{version}.470.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-de-{version}.470.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-fr-{version}.470.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-jp-{version}.470.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-zh-{version}.470.exe',
	],
});
