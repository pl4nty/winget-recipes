export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.ej-technologies.com/install4j/updates11.xml',
		regex: /targetMediaFileId="6787"[^>]*newVersion="([\d.]+)"/i,
	},
	urls: [
		'https://download.ej-technologies.com/install4j/install4j_windows-x64_{version|.|_}.exe',
		'https://download.ej-technologies.com/install4j/install4j_windows-arm64_{version|.|_}.exe',
	],
});
