export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://mkvtoolnix.download/releases.xml',
		path: 'mkvtoolnix-releases.0.latest-source.0._attributes.version',
	},
	urls: [
		'https://mkvtoolnix.download/windows/releases/{version}/mkvtoolnix-32-bit-{version}-setup.exe',
		'https://mkvtoolnix.download/windows/releases/{version}/mkvtoolnix-64-bit-{version}-setup.exe',
		'https://mkvtoolnix.download/windows/releases/{version}/mkvtoolnix-32-bit-{version}.zip',
		'https://mkvtoolnix.download/windows/releases/{version}/mkvtoolnix-64-bit-{version}.zip',
	],
});
