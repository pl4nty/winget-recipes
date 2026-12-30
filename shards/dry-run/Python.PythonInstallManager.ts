export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.python.org/box/supernav-python-downloads/',
		regex: /python-manager-(\d+(?:\.\d+)+)\.msix/i,
	},
	urls: [
		'https://www.python.org/ftp/python/pymanager/python-manager-{version}.msi',
		'https://www.python.org/ftp/python/pymanager/python-manager-{version}.msix',
	],
});
