export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://s3.amazonaws.com/downloads.dinamonetworks.io?prefix=bin/client/windows/x64/&delimiter=/',
		regex: /<Prefix>bin\/client\/windows\/x64\/(\d+\.\d+\.\d+)\/<\/Prefix>/i,
	},
	urls: [
		'https://downloads.dinamonetworks.io/bin/client/windows/x64/{version}/dinamo-{version}-x64-setup-en_us.msi',
		'https://downloads.dinamonetworks.io/bin/client/windows/x64/{version}/dinamo-{version}-x64-setup.msi',
	],
});
