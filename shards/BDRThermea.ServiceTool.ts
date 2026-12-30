// The vendor's list of installers.
export default defineShard({
	strategy: 'page-match',
	version: { source: 'display' },
	pageMatch: {
		url: 'https://pcstwinget.blob.core.windows.net/pc-servicetool-images?restype=container&comp=list',
		regex: /<Url>(?<url>[^<]*\/BDRThermeaAppWix_[\d_]+\.msi)<\/Url>/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
