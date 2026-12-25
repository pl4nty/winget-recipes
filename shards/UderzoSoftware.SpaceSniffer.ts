export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.uderzo.it/main_products/space_sniffer/download_alt.html',
		regex: /title="SpaceSniffer v(\d+(?:\.\d+)+) x64"/i,
	},
	urls: [
		'https://www.uderzo.it/main_products/space_sniffer/files/spacesniffer_{version|.|_}_x64.zip',
	],
});
