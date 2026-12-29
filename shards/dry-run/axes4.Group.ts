function axes(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.axes4.com/en/download',
			regex: new RegExp(
				String.raw`href="(?<url>https:\/\/www\.axes4\.com\/_Resources\/Persistent\/[0-9a-f/]+\/${name}\.Setup\.(?<version>\d+(?:[._]\d+)+)\.exe)"[^>]*>Download ${name}<\/a>`,
				'i',
			),
		},
		version: '{version|_|.}.0',
		urls: [
			{
				url: '{captures.url}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'axes4.axesPDF': axes('axesPDF'),
	'axes4.axesSlide': axes('axesSlide'),
	'axes4.axesWord': axes('axesWord'),
};
