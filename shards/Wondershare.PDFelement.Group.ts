function pdFelement(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://download.wondershare.com/cbs_down/pdfelement6${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.wondershare.com/cbs_down/pdfelement6${file}.exe`,
			header: 'etag',
		},
		replace: true,
		releaseNotes: {
			releaseNotesUrl: 'https://pdf.wondershare.com/whats-new.html',
		},
	});
}

// The what's new page only lists 12.0.0. The update API lists every version, some without an installer.
function pdFelementPro(major: number) {
	return defineShard({
		strategy: async () => {
			const xml = await fetch(
				`https://cbs.wondershare.com/go.php?m=upgrade_info&pid=5239&version=${major}.0.0`,
			).then((response) => response.text());
			const versions = [
				...new Set(
					[...xml.matchAll(new RegExp(String.raw`<Version>(${major}(?:\.\d+)+)<`, 'g'))].map(
						([, v]) => v!,
					),
				),
			];
			for (const version of versions.sort((a, b) => Anthelion.compareVersions(b, a))) {
				const urls = ['_64bit', ''].map(
					(arch) =>
						`https://download.wondershare.com/cbs_down/pdfelement-pro${arch}_${version}_full5239.exe`,
				);
				const { ok } = await fetch(urls[0]!, { method: 'HEAD' });
				if (ok) return { version, data: { urls } };
			}
			throw new Error(`No PDFelement ${major} installer found`);
		},
		urls: ({ data: { urls } }) => [
			{ url: urls[0]!, overrides: { Architecture: 'x64' } },
			{ url: urls[1]!, overrides: { Architecture: 'x86' } },
		],
		releaseNotes: {
			releaseNotesUrl: 'https://pdf.wondershare.com/whats-new.html',
		},
	});
}

export default {
	'Wondershare.PDFelement.6': pdFelement('_full2989'),
	'Wondershare.PDFelement.6.Pro': pdFelement('-pro_full2990'),
	'Wondershare.PDFelement.7': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://download.wondershare.com/pdfelement7_en.exe'],
		state: {
			source: 'response-header',
			url: 'https://download.wondershare.com/pdfelement7_en.exe',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://pdf.wondershare.com/whats-new.html',
		},
		replace: true,
	}),
	'Wondershare.PDFelement.8': pdFelementPro(8),
	'Wondershare.PDFelement.9': pdFelementPro(9),
	'Wondershare.PDFelement.10': pdFelementPro(10),
	'Wondershare.PDFelement.11': pdFelementPro(11),
	'Wondershare.PDFelement.12': pdFelementPro(12),
};
