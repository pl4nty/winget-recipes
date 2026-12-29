function gdal(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://download.gisinternals.com/release.php',
			regex:
				/release-(?<msc>\d+)-x64-gdal-(?<a>\d+)-(?<b>\d+)-(?<c>\d+)-mapserver-(?<ms>\d+-\d+-\d+)(?![\s\S]*release-\d+-x64-gdal-)/i,
		},
		version: '{captures.a}.{captures.b}.{captures.c}',
		urls: [
			`https://download.gisinternals.com/sdk/downloads/release-{captures.msc}-x64-gdal-{captures.a}-{captures.b}-{captures.c}-mapserver-{captures.ms}/gdal-{captures.a}.{captures.b}.{captures.c}-{captures.msc}-x64-${file}.msi`,
			`https://download.gisinternals.com/sdk/downloads/release-{captures.msc}-gdal-{captures.a}-{captures.b}-{captures.c}-mapserver-{captures.ms}/gdal-{captures.a}.{captures.b}.{captures.c}-{captures.msc}-${file}.msi`,
		],
	});
}

export default {
	'GISInternals.GDAL': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://download.gisinternals.com/release.php',
			regex:
				/release-(?<msc>\d+)-x64-gdal-(?<a>\d+)-(?<b>\d+)-(?<c>\d+)-mapserver-(?<ms>\d+-\d+-\d+)(?![\s\S]*release-\d+-x64-gdal-)/i,
		},
		version: '{captures.a}.{captures.b}.{captures.c}',
		urls: [
			'https://download.gisinternals.com/sdk/downloads/release-{captures.msc}-x64-gdal-{captures.a}-{captures.b}-{captures.c}-mapserver-{captures.ms}/gdal-{captures.a}.{captures.b}.{captures.c}-{captures.msc}-x64-core.msi',
			'https://download.gisinternals.com/sdk/downloads/release-{captures.msc}-gdal-{captures.a}-{captures.b}-{captures.c}-mapserver-{captures.ms}/gdal-{captures.a}.{captures.b}.{captures.c}-{captures.msc}-core.msi',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://github.com/OSGeo/gdal/blob/v{captures.a}.{captures.b}.{captures.c}/NEWS.md',
		},
	}),
	'GISInternals.GDAL.FileGDB': gdal('filegdb'),
	'GISInternals.GDAL.MrSID': gdal('mrsid'),
	'GISInternals.GDAL.Oracle': gdal('oracle'),
};
