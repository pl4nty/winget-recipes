function tapatch(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://tapatch.com/tools.json',
			regex: new RegExp(
				String.raw`"id":\s*"${name}",[\s\S]*?"version":\s*"(?<version>[^"]+)"[\s\S]*?"downloadExe":\s*"(?<exe>[^"]+)"`,
				'i',
			),
		},
		urls: ['https://tapatch.com{captures.exe}'],
		releaseNotes: {
			releaseNotesUrl: `https://tapatch.com/tools/${name}/`,
		},
	});
}

export default {
	'TAPATCH.Autrix': tapatch('autrix'),
	'TAPATCH.TAHub': tapatch('tahub'),
};
