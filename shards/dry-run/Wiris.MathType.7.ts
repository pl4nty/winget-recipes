export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://store.wiris.com/en/products/mathtype/download/windows',
		regex: /windows\/MathType-win-en-(?<build>(?<version>7\.\d+\.\d+)\.\d+)\.exe/i,
	},
	urls: [
		'https://downloads.wiris.com/mathtype/windows/MathType-win-en-{captures.build}.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-de-{captures.build}.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-fr-{captures.build}.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-jp-{captures.build}.exe',
		'https://downloads.wiris.com/mathtype/windows/MathType-win-zh-{captures.build}.exe',
	],
});
