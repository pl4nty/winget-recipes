export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://files.imbox.io/client/releases/stable.yml',
	},
	urls: [
		'https://files.imbox.io/client/releases/ImBox%20Setup%20{version}.exe',
		'https://files.imbox.io/client/releases/ImBox%20{version}.msi',
	],
});
