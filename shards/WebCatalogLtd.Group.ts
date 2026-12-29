function webCatalogLtd(page: string) {
	return defineShard({
		strategy: 'electron-builder',
		electronBuilder: {
			url: `https://cdn-2.webcatalog.io/${page}/latest.yml`,
		},
	});
}

export default {
	'WebCatalogLtd.Switchbar': webCatalogLtd('switchbar'),
	'WebCatalogLtd.WebCatalog': webCatalogLtd('webcatalog'),
};
