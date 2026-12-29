function haneWIN(page: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.hanewin.net/${page}-e.htm`,
			regex: new RegExp(String.raw`https:\/\/r\.hanewin\.net\/${page}(\d+)\.exe`, 'i'),
		},
		version: {
			source: 'product',
		},
		urls: [`https://r.hanewin.net/${page}{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.hanewin.net/doc/${page}/${notes}.txt`,
		},
	});
}

function haneWINStatic(file: string, notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://r.hanewin.net/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://r.hanewin.net/${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.hanewin.net/doc/${notes}/update.txt`,
		},
		replace: true,
	});
}

export default {
	'haneWIN.DHCPServer': haneWINStatic('dhcp3128', 'dhcp'),
	'haneWIN.DNSServer': haneWIN('dns', 'update'),
	'haneWIN.LLDPAgent': haneWIN('lldp', 'readme'),
	'haneWIN.NFSServer': haneWINStatic('nfs1268', 'nfs'),
	'haneWIN.TFTPServer': haneWIN('tftp', 'readme'),
};
