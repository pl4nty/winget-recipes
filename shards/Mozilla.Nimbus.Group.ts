function nimbus(file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://archive.mozilla.org/pub/app-services/releases/',
			regex: /\/pub\/app-services\/releases\/(\d+(?:\.\d+)+)\/"/i,
		},
		urls: [`https://archive.mozilla.org/pub/app-services/releases/{version}/nimbus-${file}.zip`],
	});
}

export default {
	'Mozilla.Nimbus.CLI': nimbus('cli-x86_64-pc-windows-gnu'),
	'Mozilla.Nimbus.FML': nimbus('fml'),
};
