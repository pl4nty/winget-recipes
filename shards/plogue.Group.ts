function plogue(name: string, folder: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.plogue.com/downloads.html',
			regex: new RegExp(String.raw`WIN_${name}_v(\d+\.\d+)\.exe`, 'i'),
		},
		version: 'vv{version}',
		urls: [`https://s3.amazonaws.com/${folder}/WIN_${name}_v{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.plogue.com/products/${notes}.html`,
		},
	});
}

export default {
	'plogue.alterego': plogue('AlterEgo', 'palterego', 'alter-ego'),
	'plogue.chipspeech': plogue('chipspeech', 'chipspeech', 'chipspeech'),
	'plogue.sforzando': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.plogue.com/downloads.html',
			regex: /WIN_sforzando_v(?<major>\d+)\.(?<a>\d)(?<b>\d)(?<c>\d)\.exe/i,
		},
		version: '{captures.major}.{captures.a}.{captures.b}.{captures.c}',
		urls: [
			'https://s3.amazonaws.com/sforzando/WIN_sforzando_v{captures.major}.{captures.a}{captures.b}{captures.c}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.plogue.com/products/sforzando.html',
		},
	}),
};
