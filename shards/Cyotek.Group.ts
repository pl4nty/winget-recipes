function cyotek(page: string, name: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: `https://www.cyotek.com/cyotek-${page}/downloads`,
			regex: new RegExp(String.raw`setup-${name}-(\d+\.\d+\.\d+-build-\d+)\.exe"`, 'i'),
		},
		version: '{version|-build-|.}',
		urls: [`https://www.cyotek.com/downloads/get/setup-${name}-{version}.exe`],
	});
}

export default {
	'Cyotek.CopyTools': cyotek('copytools', 'cyoct'),
	'Cyotek.SitemapCreator': cyotek('sitemap-creator', 'cyosmc'),
};
