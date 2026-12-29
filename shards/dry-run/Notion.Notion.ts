export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://desktop-release.notion-static.com/latest.yml',
	},
	urls: [
		'https://desktop-release.notion-static.com/Notion%20Setup%20{version}.exe',
		'https://desktop-release.notion-static.com/Notion%20Setup%20{version}%20arm64.exe',
		'https://desktop-release.notion-static.com/Notion-{version}.msix',
		'https://desktop-release.notion-static.com/Notion-arm64-{version}.msix',
	],
});
