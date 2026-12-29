export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://static.mendeley.com/bin/desktop/latest.yml',
	},
	urls: ['https://static.mendeley.com/bin/desktop/mendeley-reference-manager-{version}.exe'],
});
