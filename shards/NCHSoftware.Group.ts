function nchSoftware(page: string, folder: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.nch.com.au/${page}/versions.html`,
			regex: /<h2>Version (\d+\.\d+)<\/h2>\s*Windows Release/i,
		},
		urls: [`https://www.nch.com.au/${folder}/${file}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.nch.com.au/${page}/versions.html`,
		},
	});
}

export default {
	'NCHSoftware.MixPad': nchSoftware('mixpad', 'mixpad', 'mpsetup'),
	'NCHSoftware.WavePad': nchSoftware('wavepad', 'components', 'wpsetup'),
};
